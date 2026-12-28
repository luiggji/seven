import { useEffect, useRef, useState } from 'react'
import type { Group, LineBasicMaterial, Mesh, MeshPhysicalMaterial } from 'three'

// O palco do hero: o 7 da Seven em vidro, feito de quatro lâminas (as quatro frentes).
// Ao entrar, o 7 aparece só em traço de luz; as lâminas chegam uma a uma, travam no lugar e a câmera fecha o plano.
// Clicar no 7 desmonta e monta de novo. Sem WebGL, fica o símbolo plano.
const FACES: { pts: [number, number][]; tint: string; z: number }[] = [
  { pts: [[3, 69], [51, 15], [198, 3], [136, 48]], tint: '#8F82D6', z: 0 },
  { pts: [[56, 124], [136, 50], [131, 124], [53, 198]], tint: '#B48BEA', z: -10 },
  { pts: [[136, 48], [198, 4], [177, 79], [131, 124]], tint: '#D9C2FA', z: 10 },
]
const N = 4, D = 0.15, GAP = 0.045
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const outExpo = (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x))
const inOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
const START = 0.35, STEP = 0.4, DUR = 1.05, DONE = START + STEP * (N - 1) + DUR + 0.9

export function SevenStage({ className = '', live, nonce, onStep, onPick }: { className?: string; live: boolean; nonce: number; onStep?: (n: number) => void; onPick?: () => void }) {
  const host = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const liveRef = useRef(live), nonceRef = useRef(nonce), stepRef = useRef(onStep), pickRef = useRef(onPick), wake = useRef<() => void>(() => {})
  useEffect(() => { liveRef.current = live; wake.current() }, [live])
  useEffect(() => { nonceRef.current = nonce; wake.current() }, [nonce])
  useEffect(() => { stepRef.current = onStep; pickRef.current = onPick }, [onStep, onPick])

  useEffect(() => {
    const el0 = host.current
    if (!el0) return
    const el: HTMLDivElement = el0
    let stop = () => {}, dead = false
    ;(async () => {
      if (!document.createElement('canvas').getContext('webgl2')) return
      const THREE = await import('three')
      const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js')
      if (dead) return
      const rm = matchMedia('(prefers-reduced-motion: reduce)').matches
      const small = innerWidth < 768
      const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
      renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2))
      renderer.toneMapping = THREE.NeutralToneMapping
      renderer.toneMappingExposure = 1.15
      renderer.outputColorSpace = THREE.SRGBColorSpace
      renderer.domElement.className = 'absolute inset-0 size-full'
      el.appendChild(renderer.domElement)

      const scene = new THREE.Scene()
      scene.background = new THREE.Color('#07070D')
      const pm = new THREE.PMREMGenerator(renderer)
      scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture
      scene.fog = new THREE.Fog('#07070D', 12, 30)
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)

      const tex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => {
        const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')!)
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t
      }
      const basic = (map: InstanceType<typeof THREE.Texture>, add = false) => new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, fog: false })

      // fundo: a luz violeta atrás do 7 e um azul vindo de baixo (é o que o vidro refrata)
      const backT = tex(1024, 512, g => {
        g.fillStyle = '#07070D'; g.fillRect(0, 0, 1024, 512)
        let r = g.createRadialGradient(512, 290, 10, 512, 290, 420)
        r.addColorStop(0, 'rgba(160,130,255,1)'); r.addColorStop(0.18, 'rgba(118,84,255,.9)'); r.addColorStop(0.45, 'rgba(60,44,180,.5)'); r.addColorStop(1, 'rgba(7,7,13,0)')
        g.fillStyle = r; g.fillRect(0, 0, 1024, 512)
        r = g.createRadialGradient(700, 470, 10, 700, 470, 380)
        r.addColorStop(0, 'rgba(40,70,255,.55)'); r.addColorStop(1, 'rgba(7,7,13,0)')
        g.fillStyle = r; g.fillRect(0, 0, 1024, 512)
      })
      // opaco de propósito: o vidro só refrata o que é opaco, e é esta luz que ele precisa refratar
      const back = new THREE.Mesh(new THREE.PlaneGeometry(34, 17), new THREE.MeshBasicMaterial({ map: backT, toneMapped: false, fog: false })); back.position.set(0, 1.2, -9); scene.add(back)

      // chão: grade em perspectiva que some na distância, e a linha do horizonte acesa
      const floorY = -2.05
      const gridT = tex(1024, 1024, g => {
        g.strokeStyle = 'rgba(150,130,255,.55)'; g.lineWidth = 1.4
        for (let i = 0; i <= 1024; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 1024); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(1024, i); g.stroke() }
        g.globalCompositeOperation = 'destination-in'
        const r = g.createRadialGradient(512, 512, 40, 512, 512, 512); r.addColorStop(0, 'rgba(0,0,0,1)'); r.addColorStop(0.55, 'rgba(0,0,0,.45)'); r.addColorStop(1, 'rgba(0,0,0,0)')
        g.fillStyle = r; g.fillRect(0, 0, 1024, 1024)
      })
      gridT.anisotropy = 8
      const grid = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), basic(gridT)); grid.rotation.x = -Math.PI / 2; grid.position.y = floorY; (grid.material as InstanceType<typeof THREE.MeshBasicMaterial>).opacity = 0.42; scene.add(grid)
      const horizT = tex(8, 256, g => { const l = g.createLinearGradient(0, 256, 0, 0); l.addColorStop(0, 'rgba(60,80,255,.75)'); l.addColorStop(0.35, 'rgba(90,70,255,.25)'); l.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = l; g.fillRect(0, 0, 8, 256) })
      const horiz = new THREE.Mesh(new THREE.PlaneGeometry(40, 5), basic(horizT, true)); horiz.position.set(0, floorY + 2.4, -8.5); scene.add(horiz)

      // o feixe de luz de cima, como num set de filmagem
      const beamT = tex(256, 512, g => {
        const l = g.createLinearGradient(0, 0, 0, 512); l.addColorStop(0, 'rgba(210,200,255,.0)'); l.addColorStop(0.25, 'rgba(210,200,255,.22)'); l.addColorStop(1, 'rgba(210,200,255,0)')
        g.fillStyle = l; g.beginPath(); g.moveTo(110, 0); g.lineTo(146, 0); g.lineTo(256, 512); g.lineTo(0, 512); g.closePath(); g.fill()
      })
      const beam = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 11), basic(beamT, true)); beam.position.set(0.3, 2.6, -3.2); beam.rotation.z = 0.12; scene.add(beam)

      // poeira no ar
      const dotT = tex(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64) })
      const NP = small ? 160 : 380, pos = new Float32Array(NP * 3), spd = new Float32Array(NP)
      for (let i = 0; i < NP; i++) { pos[i * 3] = (Math.random() - 0.5) * 16; pos[i * 3 + 1] = floorY + Math.random() * 8; pos[i * 3 + 2] = -7 + Math.random() * 10; spd[i] = 0.04 + Math.random() * 0.1 }
      const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3))
      const dust = new THREE.Points(pg, new THREE.PointsMaterial({ size: 0.045, map: dotT, color: '#C9B8FF', transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true }))
      scene.add(dust)

      // o 7: quatro lâminas, cada uma com as três faces do símbolo
      const S = 1 / 66
      const shapes = FACES.map(f => new THREE.Shape(f.pts.map(([x, y]) => new THREE.Vector2((x - 100) * S, -(y - 100) * S))))
      const root = new THREE.Group(); scene.add(root)
      const seven = new THREE.Group(); root.add(seven)
      const layers: Group[] = [], mats: MeshPhysicalMaterial[][] = []
      const zOf = (i: number) => (i - (N - 1) / 2) * (D + GAP)
      for (let i = 0; i < N; i++) {
        const L = new THREE.Group(), ms: MeshPhysicalMaterial[] = []
        FACES.forEach((f, k) => {
          const geo = new THREE.ExtrudeGeometry(shapes[k], { depth: D, bevelEnabled: true, bevelThickness: 0.022, bevelSize: 0.02, bevelSegments: 3, curveSegments: 2 })
          geo.translate(0, 0, -D / 2 + f.z * 0.004)
          const tint = new THREE.Color(f.tint).lerp(new THREE.Color(['#9FB0FF', '#B9A3FF', '#C9B8FF', '#E6DCFF'][i]), 0.28)
          const m = new THREE.MeshPhysicalMaterial({
            color: tint, transmission: 1, thickness: 0.6, roughness: 0.06, ior: 1.5, metalness: 0, dispersion: 0.4,
            iridescence: 0.85, iridescenceIOR: 1.32, iridescenceThicknessRange: [180, 620], clearcoat: 1, clearcoatRoughness: 0.04,
            attenuationColor: tint, attenuationDistance: 0.7, envMapIntensity: 1.7, specularIntensity: 1, emissive: tint, emissiveIntensity: 0.22,
          })
          ms.push(m); L.add(new THREE.Mesh(geo, m))
        })
        layers.push(L); mats.push(ms); seven.add(L)
      }
      // o reflexo no chão: as mesmas lâminas, espelhadas e bem apagadas (barato: sem vidro de verdade)
      const refMat = new THREE.MeshBasicMaterial({ color: '#8C74FF', transparent: true, opacity: 0.09, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false })
      const mirror = new THREE.Group(); mirror.scale.y = -1; root.add(mirror)
      const ghost = new THREE.Group(); mirror.add(ghost)
      const ghosts = layers.map(L => { const g = new THREE.Group(); L.children.forEach(m => g.add(new THREE.Mesh((m as Mesh).geometry, refMat))); ghost.add(g); return g })
      // o traço de luz: o contorno do 7 inteiro, desenhado antes das lâminas
      const edgeMat = new THREE.LineBasicMaterial({ color: '#C9B8FF', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, fog: false })
      const edges: InstanceType<typeof THREE.LineSegments>[] = []
      const full = N * D + (N - 1) * GAP
      shapes.forEach(sh => {
        const g = new THREE.ExtrudeGeometry(sh, { depth: full, bevelEnabled: false })
        g.translate(0, 0, -full / 2)
        const e = new THREE.LineSegments(new THREE.EdgesGeometry(g, 20), edgeMat); edges.push(e); seven.add(e); g.dispose()
      })
      // sombra de contato no chão
      const shT = tex(128, 128, g => { const r = g.createRadialGradient(64, 64, 2, 64, 64, 62); r.addColorStop(0, 'rgba(120,90,255,.55)'); r.addColorStop(1, 'rgba(120,90,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128) })
      const pool = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), basic(shT, true)); pool.rotation.x = -Math.PI / 2; pool.position.y = floorY + 0.01; root.add(pool)

      // luzes: chave, recorte lilás, um azul do lado e uma luz que segue o mouse; a varredura passa no fim da montagem
      const key = new THREE.DirectionalLight('#ffffff', 1.6); key.position.set(3, 5, 6); scene.add(key)
      const rim = new THREE.DirectionalLight('#B9A3FF', 2.2); rim.position.set(-5, 2, -3); scene.add(rim)
      const blue = new THREE.DirectionalLight('#4C6BFF', 1.4); blue.position.set(5, -1, 2); scene.add(blue)
            const sweep = new THREE.PointLight('#ffffff', 0, 9, 2); sweep.position.set(-5, 1, 2.6); scene.add(sweep)
      scene.add(new THREE.AmbientLight('#ffffff', 0.25))

      // enquadramento: no computador o 7 fica à direita; no celular, em cima
      let w = 0, h = 0, wide = false, fit = 1
      const size = () => {
        w = el.clientWidth; h = el.clientHeight; wide = w >= 1024
        renderer.setSize(w, h, false); camera.aspect = w / h
        const visW = 2 * 9.4 * Math.tan((15 * Math.PI) / 180) * camera.aspect
        fit = wide ? 0.84 : Math.min(0.8, (visW * 0.66) / 3.1)
        root.scale.setScalar(fit)
        camera.setViewOffset(w, h, wide ? -w * 0.2 : 0, wide ? 0 : h * 0.25, w, h)
        camera.updateProjectionMatrix()
      }
      size()
      const ro = new ResizeObserver(size); ro.observe(el)

      // ponteiro: inclina o 7, a luz segue a mão; clicar no 7 pede uma nova montagem
      let tx = 0, ty = 0, mx = 0, my = 0, hit = false, hov = 0
      const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(9, 9)
      const meshes = layers.flatMap(l => l.children as Mesh[])
      const toNdc = (e: PointerEvent) => { const r = el.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1) }
      const pick = () => { ray.setFromCamera(ndc, camera); return ray.intersectObjects(meshes, false).length > 0 }
      const ui = (t: EventTarget | null) => !!(t as Element | null)?.closest?.('a,button,input,textarea,select,label,[role=dialog]')
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect(); if (e.clientY > r.bottom) return
        tx = ((e.clientX - r.left) / r.width - 0.5) * 2; ty = ((e.clientY - r.top) / r.height - 0.5) * 2; toNdc(e)
        const hh = !ui(e.target) && pick(); if (hh !== hit) { hit = hh; document.body.style.cursor = hh ? 'pointer' : '' }
      }
      const down = (e: PointerEvent) => { toNdc(e); if (!ui(e.target) && pick()) pickRef.current?.() }
      addEventListener('pointermove', move, { passive: true }); addEventListener('pointerdown', down, { passive: true })

      // estado da montagem: 'sketch' (só o traço), 'build' (lâminas chegando), 'out' (desmontando para montar de novo), 'idle'
      let mode: 'sketch' | 'build' | 'out' | 'idle' = 'sketch', B = 0, O = 0, seen = nonceRef.current, stepSent = -1
      const step = (n: number) => { if (n !== stepSent) { stepSent = n; stepRef.current?.(n) } }
      let vis = true, raf = 0, last = performance.now(), T = 0
      wake.current = () => { if (!raf && vis) { last = performance.now(); raf = requestAnimationFrame(tick) } }
      const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis) wake.current() }); io.observe(el)

      const camPos = new THREE.Vector3(), look = new THREE.Vector3(0, 0.1, 0)
      function tick(now: number) {
        raf = 0
        const dt = Math.min(0.05, (now - last) / 1000); last = now; T += dt
        // gatilhos
        if (mode === 'sketch' && liveRef.current) { mode = rm ? 'idle' : 'build'; B = rm ? DONE : -0.5 }
        if (nonceRef.current !== seen) { seen = nonceRef.current; if (mode === 'idle' || mode === 'build') { mode = rm ? 'idle' : 'out'; O = 0 } }
        if (mode === 'build') { B += dt; if (B >= DONE) { mode = 'idle'; B = DONE } }
        if (mode === 'out') { O += dt; if (O >= 0.7) { mode = 'build'; B = -0.15 } }
        const b = mode === 'sketch' ? -1 : B

        // lâminas
        let landed = 0
        const r = el.getBoundingClientRect(), sp = clamp(-r.top / Math.max(1, r.height))
        hov += ((hit ? 1 : 0) - hov) * (1 - Math.exp(-dt * 6))
        const outP = mode === 'out' ? inOut(clamp(O / 0.6)) : 0
        layers.forEach((L, i) => {
          const s = START + i * STEP
          let p = mode === 'sketch' ? 0 : outExpo(clamp((b - s) / DUR))
          if (mode === 'out') p = 1 - outP * (1 - i * 0.04)
          if (p > 0.92) landed++
          const q = 1 - p, side = i % 2 ? 1 : -1
          const spread = (i - (N - 1) / 2) * (hov * 0.07 + sp * 0.22)
          L.position.set(side * 0.5 * q, -0.9 * q, zOf(i) + spread - q * (6 + i * 0.6))
          L.rotation.set(0.9 * q, -0.6 * q * side, 0.25 * q * side)
          L.scale.setScalar(0.82 + 0.18 * p)
          L.visible = p > 0.002
          const flash = Math.exp(-Math.pow(b - (s + 0.5), 2) / 0.018)
          mats[i].forEach(m => { m.emissiveIntensity = 0.22 + (mode === 'build' ? flash * 1.2 : 0) })
        })
        if (mode === 'build' || mode === 'idle') step(mode === 'idle' ? N + 1 : landed)
        if (mode === 'out') step(0)

        // traço de luz
        const edgeIn = mode === 'sketch' ? 0.85 : mode === 'out' ? 0.2 + outP * 0.65 : 0.16 + clamp(1 - (b - 2.1) / 1.2) * 0.69
        edgeMat.opacity += ((mode === 'sketch' ? 0.55 + Math.sin(T * 2.2) * 0.25 : edgeIn + 0.04) - edgeMat.opacity) * (1 - Math.exp(-dt * 8))

        // câmera: começa de lado e de cima, termina quase de frente e mais perto
        const c = mode === 'sketch' ? 0 : mode === 'out' ? 1 - outP * 0.5 : inOut(clamp((b + 0.3) / 3.2))
        mx += (tx - mx) * (1 - Math.exp(-dt * 3)); my += (ty - my) * (1 - Math.exp(-dt * 3))
        const theta = 0.5 * (1 - c) + 0.34 + mx * 0.14 * c
        const rad = (12.5 - 3.1 * c) - sp * 2.2, hgt = 1.9 * (1 - c) + 0.35 + my * -0.25 * c + sp * 0.6
        camPos.set(Math.sin(theta) * rad, hgt, Math.cos(theta) * rad)
        camera.position.copy(camPos); camera.lookAt(look)

        // o 7 respira e segue o mouse
        const f = rm ? 0 : 1
        seven.rotation.y = (Math.sin(T * 0.4) * 0.16 * f + mx * 0.32) * c + sp * 0.7
        seven.rotation.x = 0.05 + (Math.sin(T * 0.3) * 0.04 * f + my * 0.12) * c
        seven.position.y = 0.12 + Math.sin(T * 0.85) * 0.07 * f * c
        mirror.position.y = 2 * floorY
        ghost.position.copy(seven.position); ghost.rotation.copy(seven.rotation)
        ghosts.forEach((g, i) => { g.position.copy(layers[i].position); g.rotation.copy(layers[i].rotation); g.scale.copy(layers[i].scale); g.visible = layers[i].visible })
        refMat.opacity = 0.03 + 0.07 * c
        ;(pool.material as InstanceType<typeof THREE.MeshBasicMaterial>).opacity = 0.35 + 0.45 * c - Math.sin(T * 0.85) * 0.06 * c

        // luzes
        key.position.set(3 + mx * 4, 5 - my * 3, 6)
        const sw = clamp((b - (DONE - 1.4)) / 1.1)
        sweep.intensity = mode === 'build' ? Math.sin(sw * Math.PI) * 60 : 0
        sweep.position.x = -5 + sw * 10
        ;(beam.material as InstanceType<typeof THREE.MeshBasicMaterial>).opacity = 0.75 + Math.sin(T * 0.6) * 0.15
        
        // poeira
        if (!rm) { const a = pg.attributes.position as InstanceType<typeof THREE.BufferAttribute>; for (let i = 0; i < NP; i++) { let y = a.getY(i) + spd[i] * dt; if (y > floorY + 8) y = floorY; a.setY(i, y) } a.needsUpdate = true }

        renderer.render(scene, camera)
        const busy = mode !== 'idle' || !rm
        if (vis && busy) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
      setReady(true)
      stop = () => {
        cancelAnimationFrame(raf); ro.disconnect(); io.disconnect()
        removeEventListener('pointermove', move); removeEventListener('pointerdown', down); document.body.style.cursor = ''
        edges.forEach(e => e.geometry.dispose()); (edgeMat as LineBasicMaterial).dispose()
        renderer.dispose(); pm.dispose(); renderer.domElement.remove()
      }
    })().catch(() => {})
    return () => { dead = true; stop() }
  }, [])

  return (
    <div ref={host} className={`absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? 'opacity-0' : 'opacity-100'}`} style={{ background: 'radial-gradient(55% 60% at 70% 42%, #3A2C8C, #110F26 60%, #07070D)' }}>
        <img src="assets/seven-symbol.png" alt="" className="absolute left-1/2 top-[30%] w-[46vw] max-w-[280px] -translate-x-1/2 -translate-y-1/2 opacity-90 lg:left-[70%] lg:top-[46%] lg:max-w-[380px]" />
      </div>
    </div>
  )
}
