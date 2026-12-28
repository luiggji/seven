import { useEffect, useRef, useState } from 'react'

// O Estagiário de IA "desmontado": um chip em camadas que se separa no clique e no scroll,
// com uma legenda para cada camada (no espírito da câmera que se desmonta do Dafa Hub).
export const CAMADAS = [
  { t: 'Revisão e assinatura', d: 'A última palavra é sempre sua.' },
  { t: 'Seus modelos', d: 'Ele aprende com as suas peças e com o seu jeito de escrever.' },
  { t: 'As suas áreas', d: 'Família, cível, trabalhista: você escolhe.' },
  { t: 'Na sua conta do Claude', d: 'Instalado e pronto, com uma aula de uso.' },
]

const CORNERS: [number, number][] = [[1.35, 1.35], [1.35, -1.35], [-1.35, 1.35], [-1.35, -1.35]]

export function ChipTeardown({ open, onToggle, className = '' }: { open: boolean; onToggle: () => void; className?: string }) {
  const host = useRef<HTMLDivElement>(null)
  const labels = useRef<(HTMLDivElement | null)[]>([])
  const openRef = useRef(open), tog = useRef(onToggle)
  const [ready, setReady] = useState(false)
  useEffect(() => { openRef.current = open }, [open])
  useEffect(() => { tog.current = onToggle }, [onToggle])
  useEffect(() => {
    let dead = false, stop = () => {}
    ;(async () => {
      const THREE = await import('three')
      const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js')
      const el0 = host.current
      if (dead || !el0) return
      const el: HTMLDivElement = el0
      const rm = matchMedia('(prefers-reduced-motion: reduce)').matches
      let renderer: InstanceType<typeof THREE.WebGLRenderer>
      try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }) } catch { return }
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75))
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      el.appendChild(renderer.domElement)
      renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'
      const scene = new THREE.Scene()
      const pm = new THREE.PMREMGenerator(renderer)
      scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture
      const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100)
      const key = new THREE.DirectionalLight('#ffffff', 1.6); key.position.set(4, 8, 6); scene.add(key)
      scene.add(new THREE.AmbientLight('#8C7CFF', 0.35))

      const rounded = (w: number, d: number, h: number, r: number) => {
        const s = new THREE.Shape(), x = -w / 2, y = -d / 2
        s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + d - r)
        s.quadraticCurveTo(x + w, y + d, x + w - r, y + d); s.lineTo(x + r, y + d); s.quadraticCurveTo(x, y + d, x, y + d - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y)
        const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 3, curveSegments: 10 })
        g.rotateX(-Math.PI / 2); g.translate(0, -h / 2, 0)
        return g
      }
      const canvasTex = (draw: (c: CanvasRenderingContext2D) => void) => {
        const cv = document.createElement('canvas'); cv.width = cv.height = 512
        draw(cv.getContext('2d')!)
        const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4
        return t
      }
      // UV do topo das placas: o ExtrudeGeometry usa x,y da forma; mapeia para 0..1
      const fitUV = (g: InstanceType<typeof THREE.BufferGeometry>, w: number, d: number) => {
        const uv = g.attributes.uv as InstanceType<typeof THREE.BufferAttribute>, pos = g.attributes.position as InstanceType<typeof THREE.BufferAttribute>
        for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / w + 0.5, -pos.getZ(i) / d + 0.5)
        uv.needsUpdate = true
      }
      const layers: InstanceType<typeof THREE.Group>[] = []
      // 0 · placa-base com pinos
      const base = new THREE.Group()
      const bg = rounded(3.2, 3.2, 0.14, 0.18)
      base.add(new THREE.Mesh(bg, new THREE.MeshStandardMaterial({ color: '#141A33', roughness: 0.6, metalness: 0.3 })))
      const pin = new THREE.BoxGeometry(0.09, 0.05, 0.26)
      const pins = new THREE.InstancedMesh(pin, new THREE.MeshStandardMaterial({ color: '#D9B25A', metalness: 1, roughness: 0.25 }), 48)
      const m4 = new THREE.Matrix4(); let n = 0
      for (let side = 0; side < 4; side++) for (let k = 0; k < 12; k++) {
        const u = -1.32 + k * 0.24
        const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), (side * Math.PI) / 2)
        const p = new THREE.Vector3(u, 0, 1.72).applyQuaternion(q)
        m4.compose(p, q, new THREE.Vector3(1, 1, 1)); pins.setMatrixAt(n++, m4)
      }
      base.add(pins); layers.push(base)
      // 1 · substrato com trilhas
      const sub = new THREE.Group()
      const sg = rounded(2.5, 2.5, 0.1, 0.14); fitUV(sg, 2.5, 2.5)
      const traces = canvasTex(c => {
        c.fillStyle = '#241A4D'; c.fillRect(0, 0, 512, 512); c.strokeStyle = 'rgba(185,163,255,.55)'; c.lineWidth = 3
        for (let i = 0; i < 26; i++) { const y = 30 + i * 18; c.beginPath(); c.moveTo(0, y); c.lineTo(120 + (i % 5) * 20, y); c.lineTo(160 + (i % 5) * 20, y + 30); c.lineTo(512, y + 30); c.stroke() }
      })
      sub.add(new THREE.Mesh(sg, [new THREE.MeshStandardMaterial({ map: traces, roughness: 0.5, metalness: 0.2 }), new THREE.MeshStandardMaterial({ color: '#2C2063', roughness: 0.5 })]))
      layers.push(sub)
      // 2 · o núcleo, com o símbolo da Seven aceso
      const core = new THREE.Group()
      const cg = rounded(1.5, 1.5, 0.16, 0.12); fitUV(cg, 1.5, 1.5)
      const logoTex = canvasTex(c => { c.fillStyle = '#0B0A16'; c.fillRect(0, 0, 512, 512) })
      const img = new Image(); img.src = 'assets/seven-symbol.png'
      img.onload = () => { const c = (logoTex.image as HTMLCanvasElement).getContext('2d')!; c.globalAlpha = 0.95; c.drawImage(img, 136, 136, 240, 236); logoTex.needsUpdate = true }
      const coreMat = new THREE.MeshStandardMaterial({ color: '#0B0A16', emissive: '#ffffff', emissiveMap: logoTex, emissiveIntensity: 1.3, roughness: 0.35, metalness: 0.4, map: logoTex })
      core.add(new THREE.Mesh(cg, [coreMat, new THREE.MeshStandardMaterial({ color: '#1C1540', roughness: 0.4, metalness: 0.5 })]))
      layers.push(core)
      // 3 · tampa de vidro
      const lid = new THREE.Group()
      lid.add(new THREE.Mesh(rounded(2.7, 2.7, 0.08, 0.16), new THREE.MeshPhysicalMaterial({ color: '#E8E2FF', transmission: 1, thickness: 0.4, roughness: 0.06, ior: 1.45, clearcoat: 1, transparent: true, opacity: 0.9 })))
      layers.push(lid)
      const stack = new THREE.Group(); layers.forEach(l => stack.add(l)); scene.add(stack)
      const baseY = [0, 0.13, 0.26, 0.4]
      // sombra de contato
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: canvasTex(c => { const g = c.createRadialGradient(256, 256, 10, 256, 256, 250); g.addColorStop(0, 'rgba(10,6,30,.55)'); g.addColorStop(1, 'rgba(10,6,30,0)'); c.fillStyle = g; c.fillRect(0, 0, 512, 512) }) }))
      sh.rotation.x = -Math.PI / 2; sh.position.y = -0.2; scene.add(sh)

      const size = () => { const w = el.clientWidth, h = el.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix() }
      size(); const ro = new ResizeObserver(size); ro.observe(el)
      const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(9, 9)
      let hit = false, hov = 0, ex = rm ? 1 : 0, mx = 0, my = 0, tx = 0, ty = 0, scrollEx = 0
      const toNdc = (e: PointerEvent) => { const r = el.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); tx = ndc.x; ty = ndc.y }
      const move = (e: PointerEvent) => { toNdc(e); ray.setFromCamera(ndc, camera); const h = ray.intersectObject(stack, true).length > 0; if (h !== hit) { hit = h; el.style.cursor = h ? 'pointer' : '' } }
      const down = (e: PointerEvent) => { toNdc(e); ray.setFromCamera(ndc, camera); if (ray.intersectObject(stack, true).length) tog.current() }
      const leave = () => { hit = false; tx = 0; ty = 0; el.style.cursor = '' }
      el.addEventListener('pointermove', move); el.addEventListener('pointerdown', down); el.addEventListener('pointerleave', leave)
      const onScroll = () => { const r = el.getBoundingClientRect(); scrollEx = Math.max(0, Math.min(1, (innerHeight * 0.55 - r.top) / (innerHeight * 0.5))) }
      onScroll(); addEventListener('scroll', onScroll, { passive: true })
      let vis = true, raf = 0, last = performance.now()
      const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(tick) }); io.observe(el)
      const v = new THREE.Vector3()
      function tick(now: number) {
        raf = 0
        const dt = Math.min(0.1, (now - last) / 1000); last = now
        const target = rm ? 1 : Math.max(openRef.current ? 1 : 0, scrollEx)
        ex += (target - ex) * (1 - Math.exp(-dt * 4))
        hov += ((hit ? 1 : 0) - hov) * (1 - Math.exp(-dt * 6))
        mx += (tx - mx) * 0.06; my += (ty - my) * 0.06
        const gap = 0.95 * ex + 0.08 * hov
        layers.forEach((l, i) => { l.position.y = baseY[i] + i * gap; l.rotation.y = i * 0.04 * ex })
        stack.rotation.y = -0.6 + mx * 0.25 + Math.sin(now / 2400) * 0.04
        stack.rotation.x = my * -0.06
        const top = 0.3 + ex * 1.4
        camera.position.set(6.2, 5.2 + ex * 1.1, 7.4 + ex * 1.6); camera.lookAt(0, top, 0)
        // legendas: a peça desliza para a esquerda e cada legenda nasce na quina mais à direita da sua camada
        const w = el.clientWidth, h = el.clientHeight, wide = w >= 520
        camera.setViewOffset(w, h, wide ? w * 0.18 * ex : 0, 0, w, h)
        renderer.render(scene, camera)
        layers.forEach((l, i) => {
          const lab = labels.current[3 - i]; if (!lab) return
          let bx = -1e9, by = 0
          for (const [cx, cz] of CORNERS) { v.set(cx, l.position.y + 0.05, cz).applyMatrix4(stack.matrixWorld).project(camera); const sx = ((v.x + 1) / 2) * w; if (sx > bx) { bx = sx; by = ((1 - v.y) / 2) * h } }
          lab.style.transform = `translate(${Math.min(bx + 14, w - 196)}px, ${by - 9}px)`
          lab.style.opacity = wide ? String(Math.max(0, (ex - 0.35) / 0.65)) : '0'
        })
        if (vis) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick); setReady(true)
      stop = () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); removeEventListener('scroll', onScroll); el.removeEventListener('pointermove', move); el.removeEventListener('pointerdown', down); el.removeEventListener('pointerleave', leave); renderer.dispose(); pm.dispose(); renderer.domElement.remove() }
    })()
    return () => { dead = true; stop() }
  }, [])
  return (
    <div ref={host} className={`relative ${className}`}>
      {!ready && <img src="assets/seven-symbol.png" alt="" aria-hidden="true" className="absolute left-1/2 top-1/2 w-24 -translate-x-1/2 -translate-y-1/2 opacity-30" />}
      {CAMADAS.map((c, j) => (
        <div key={c.t} ref={r => { labels.current[j] = r }} className="pointer-events-none absolute left-0 top-0 hidden w-[180px] md:block" style={{ opacity: 0 }}>
          <div className="flex items-start gap-2">
            <span className="mt-[7px] h-px w-6 shrink-0 bg-[#B9A3FF]/70" />
            <div><p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#B9A3FF]">{c.t}</p><p className="mt-1 text-[12.5px] leading-snug text-white/60">{c.d}</p></div>
          </div>
        </div>
      ))}
    </div>
  )
}
