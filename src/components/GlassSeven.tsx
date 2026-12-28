import { useEffect, useRef, useState } from 'react'
import type { MeshPhysicalMaterial } from 'three'

// O símbolo da Seven em vidro 3D (three.js). As três faces vêm do traçado do próprio logo.
// Carrega só no navegador; sem WebGL, fica a imagem pré-renderizada.
const FACES: { pts: [number, number][]; tint: string; z: number }[] = [
  { pts: [[3, 69], [51, 15], [198, 3], [136, 48]], tint: '#8F82D6', z: 0 },        // barra de cima
  { pts: [[56, 124], [136, 50], [131, 124], [53, 198]], tint: '#B48BEA', z: -10 }, // traço diagonal
  { pts: [[136, 48], [198, 4], [177, 79], [131, 124]], tint: '#D9C2FA', z: 10 },  // dobra clara
]
const BG = { light: { a: '#F6F3FF', b: '#E3DDFA', c: '#D6CFF5' }, dark: { a: '#241E4A', b: '#0E0D1A', c: '#07070D' } }

export function GlassSeven({ className = '', side = 'right', open = false, onToggle }: { className?: string; side?: 'right' | 'center'; open?: boolean; onToggle?: () => void }) {
  // aberto = a Seven "desmontada": as três faces se afastam e as frentes saem de dentro (cartões no Home)
  const openRef = useRef(open), toggleRef = useRef(onToggle), wake = useRef<() => void>(() => {})
  useEffect(() => { openRef.current = open; wake.current() }, [open])
  useEffect(() => { toggleRef.current = onToggle }, [onToggle])
  const host = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const el = host.current
    if (!el) return
    let stop = () => {}
    let dead = false
    ;(async () => {
      const probe = document.createElement('canvas').getContext('webgl2')
      if (!probe) return
      const THREE = await import('three')
      const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js')
      if (dead) return
      const rm = matchMedia('(prefers-reduced-motion: reduce)').matches
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' })
      renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 768 ? 1.5 : 2))
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.05
      renderer.outputColorSpace = THREE.SRGBColorSpace
      renderer.domElement.className = 'absolute inset-0 size-full'
      el.appendChild(renderer.domElement)

      const scene = new THREE.Scene()
      const pm = new THREE.PMREMGenerator(renderer)
      scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)
      camera.position.set(0, 0, 9)

      // fundo: um gradiente radial pintado num plano grande (a luz que o vidro refrata)
      const gcv = document.createElement('canvas'); gcv.width = gcv.height = 512
      const gtx = new THREE.CanvasTexture(gcv); gtx.colorSpace = THREE.SRGBColorSpace
      const paint = () => {
        const dark = document.documentElement.getAttribute('data-mode') === 'dark'
        const c = BG[dark ? 'dark' : 'light'], g = gcv.getContext('2d')!
        const r = g.createRadialGradient(256, 230, 10, 256, 256, 360)
        r.addColorStop(0, c.a); r.addColorStop(0.55, c.b); r.addColorStop(1, c.c)
        g.fillStyle = r; g.fillRect(0, 0, 512, 512); gtx.needsUpdate = true
        scene.background = new THREE.Color(c.c)
        // no escuro o vidro só refrata o escuro: um brilho próprio devolve a cor
        mats.forEach((m, i) => { m.emissive.set(FACES[i].tint); m.emissiveIntensity = dark ? 0.13 : 0; m.transmission = dark ? 0.85 : 1 })
      }
      const mats: MeshPhysicalMaterial[] = []
      paint()
      const back = new THREE.Mesh(new THREE.PlaneGeometry(40, 24), new THREE.MeshBasicMaterial({ map: gtx, toneMapped: false }))
      back.position.z = -6; scene.add(back)

      // o símbolo
      const group = new THREE.Group()
      const S = 1 / 66
      FACES.forEach(f => {
        const sh = new THREE.Shape(f.pts.map(([x, y]) => new THREE.Vector2((x - 100) * S, -(y - 100) * S)))
        const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.045, bevelSegments: 8, curveSegments: 4 })
        geo.translate(0, 0, -0.11 + f.z * 0.012)
        const mat = new THREE.MeshPhysicalMaterial({
          color: f.tint, transmission: 1, thickness: 0.9, roughness: 0.08, ior: 1.48, metalness: 0,
          iridescence: 0.55, iridescenceIOR: 1.35, clearcoat: 1, clearcoatRoughness: 0.06,
          attenuationColor: new THREE.Color(f.tint), attenuationDistance: 1.6, envMapIntensity: 1.25, specularIntensity: 1,
        })
        mats.push(mat); group.add(new THREE.Mesh(geo, mat))
      })
      scene.add(group)
      paint()
      const key = new THREE.DirectionalLight('#ffffff', 2.2); key.position.set(3, 4, 5); scene.add(key)
      const rim = new THREE.DirectionalLight('#B9A8FF', 2); rim.position.set(-4, -2, 3); scene.add(rim)
      scene.add(new THREE.AmbientLight('#ffffff', 0.4))

      // sombra de contato
      const scv = document.createElement('canvas'); scv.width = scv.height = 128
      const sg = scv.getContext('2d')!, sr = sg.createRadialGradient(64, 64, 4, 64, 64, 62)
      sr.addColorStop(0, 'rgba(40,20,90,.55)'); sr.addColorStop(1, 'rgba(40,20,90,0)'); sg.fillStyle = sr; sg.fillRect(0, 0, 128, 128)
      const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.7), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(scv), transparent: true, depthWrite: false }))
      shadow.position.set(0, -1.95, -0.6); scene.add(shadow)

      let w = 0, h = 0, ox = 0
      const size = () => {
        w = el.clientWidth; h = el.clientHeight
        renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix()
        const wide = w >= 1024 && side === 'right'
        ox = wide ? 2.2 * (w / h) * 0.6 : 0
        const sc = wide ? 1 : Math.min(1, (w / h) * 0.9)
        group.position.x = ox; shadow.position.x = ox; back.position.x = ox * 0.8; group.scale.setScalar(sc * (wide ? 0.86 : 1.1)); shadow.scale.setScalar(sc * (wide ? 0.85 : 1))
        group.position.y = wide ? -0.05 : 1.25
        shadow.position.y = group.position.y - 2.05 * sc * (wide ? 0.86 : 1)
      }
      size()
      const ro = new ResizeObserver(size); ro.observe(el)
      const mo = new MutationObserver(paint); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode'] })

      let mx = 0, my = 0, tx = 0, ty = 0
      // interação: passar o mouse afasta as faces; clicar desmonta o 7 e a câmera chega perto
      const cents = FACES.map(f => new THREE.Vector3((f.pts.reduce((a, p) => a + p[0], 0) / 4 - 100) * S, -(f.pts.reduce((a, p) => a + p[1], 0) / 4 - 100) * S, 0))
      const dirs = cents.map((c, i) => c.clone().normalize().add(new THREE.Vector3(0, 0, [0.9, -0.7, 1.3][i])))
      const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(9, 9)
      let hit = false, hov = 0, ex = rm ? 0 : 0.75, exT = 0, last = 0
      const toNdc = (e: PointerEvent) => { const r = el.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1) }
      const pick = () => { ray.setFromCamera(ndc, camera); return ray.intersectObjects(group.children, false).length > 0 }
      const interactive = (t: EventTarget | null) => !!(t as Element | null)?.closest?.('a,button,input,textarea,select,label,[role=dialog]')
      const move = (e: PointerEvent) => {
        tx = (e.clientX / innerWidth - 0.5) * 2; ty = (e.clientY / innerHeight - 0.5) * 2; toNdc(e)
        const h = !interactive(e.target) && pick()
        if (h !== hit) { hit = h; document.body.style.cursor = h ? 'pointer' : '' }
      }
      const down = (e: PointerEvent) => {
        toNdc(e)
        if (interactive(e.target) || !pick()) return
        toggleRef.current?.()
      }
      addEventListener('pointermove', move, { passive: true })
      addEventListener('pointerdown', down, { passive: true })

      let vis = true, raf = 0
      wake.current = () => { if (!raf && vis) raf = requestAnimationFrame(tick) }
      const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(tick) }); io.observe(el)
      const t0 = performance.now()
      function tick(ts: number) {
        raf = 0
        const t = (ts - t0) / 1000, intro = Math.min(1, t / 1.8), e = 1 - Math.pow(1 - intro, 4)
        const dt = Math.min(0.1, t - last); last = t
        exT = openRef.current ? 1 : 0
        ex += (exT - ex) * (rm ? 1 : 1 - Math.exp(-dt * (exT ? 5 : 2.6)))
        hov += ((hit ? 1 : 0) - hov) * (1 - Math.exp(-dt * 7))
        mx += (tx - mx) * 0.05; my += (ty - my) * 0.05
        const f = rm ? 0 : 1
        group.rotation.y = (1 - e) * -1.4 + Math.sin(t * 0.45) * 0.32 * f + mx * 0.35 + ex * 0.5
        group.rotation.x = 0.12 + Math.sin(t * 0.32) * 0.07 * f + my * 0.18
        group.rotation.z = -0.04
        const base = group.scale.x
        group.position.y += ((innerWidth >= 1024 && side === 'right' ? -0.05 : 1.25) + Math.sin(t * 0.9) * 0.08 * f - group.position.y) * 0.1
        shadow.material.opacity = 0.75 - Math.sin(t * 0.9) * 0.12 * f
        void base
        const sep = ex * 0.62 + hov * 0.16
        group.children.forEach((m, i) => {
          m.position.copy(dirs[i]).multiplyScalar(sep); m.position.z += Math.sin(t * 0.7 + i) * 0.06 * f * e
          m.rotation.set(dirs[i].y * ex * 0.9, dirs[i].x * ex * 1.2, ex * 0.5 * (i - 1))
        })
        camera.position.z = 9 + ex * 0.8
        renderer.render(scene, camera)
        if (vis && (!rm || t < 2 || Math.abs(exT - ex) > 0.01)) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
      setReady(true)
      stop = () => {
        cancelAnimationFrame(raf); ro.disconnect(); mo.disconnect(); io.disconnect(); removeEventListener('pointermove', move); removeEventListener('pointerdown', down); document.body.style.cursor = ''
        renderer.dispose(); pm.dispose(); renderer.domElement.remove()
      }
    })().catch(() => {})
    return () => { dead = true; stop() }
  }, [side])
  return (
    <div ref={host} className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {/* antes do WebGL (e sem ele): o símbolo plano, com brilho */}
      <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? 'opacity-0' : 'opacity-100'}`} style={{ background: 'radial-gradient(60% 70% at 70% 45%, var(--hero-a), var(--hero-b) 55%, var(--hero-c))' }}>
        <img src="assets/seven-symbol.png" alt="" className="absolute left-1/2 top-[30%] w-[46vw] max-w-[300px] -translate-x-1/2 -translate-y-1/2 opacity-90 lg:left-[72%] lg:top-1/2 lg:max-w-[420px]" />
      </div>
    </div>
  )
}
