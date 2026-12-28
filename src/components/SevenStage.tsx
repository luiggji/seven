import { useEffect, useRef, useState } from 'react'
import type { Group, Mesh, MeshBasicMaterial, MeshPhysicalMaterial } from 'three'

// O palco do hero: o 7 da Seven em vidro, feito de quatro lâminas (as quatro frentes).
// Começa só em traço de luz, com um scanner passando. Ele só monta quando a pessoa clica:
// antecipação (a câmera recua, o traço acende), as lâminas chegam do fundo com rastro,
// cada pouso dá um flash, um tremor curto e um anel no chão, e no fim uma varredura de luz atravessa o vidro.
// Clicar de novo desmonta e monta outra vez. Bloom, vinheta e grão dão o acabamento de cinema.
const FACES: { pts: [number, number][]; tint: string; z: number }[] = [
  { pts: [[3, 69], [51, 15], [198, 3], [136, 48]], tint: '#8F82D6', z: 0 },
  { pts: [[56, 124], [136, 50], [131, 124], [53, 198]], tint: '#B48BEA', z: -10 },
  { pts: [[136, 48], [198, 4], [177, 79], [131, 124]], tint: '#D9C2FA', z: 10 },
]
const N = 4, D = 0.15, GAP = 0.045
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const outExpo = (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x))
const inOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
// linha do tempo da montagem (segundos)
const ANT = 0.5, STEP = 0.42, DUR = 1.25
const S = (i: number) => ANT + i * STEP, LAND = (i: number) => S(i) + 0.42
const SWEEP = LAND(N - 1) + 0.12, DONE = LAND(N - 1) + 1.7

export type StageStep = number // -1: esperando o clique · 0..4: lâminas pousadas · 5: montado
export function SevenStage({ className = '', nonce, onStep, onPick }: { className?: string; nonce: number; onStep?: (n: StageStep) => void; onPick?: () => void }) {
  const host = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const nonceRef = useRef(nonce), stepRef = useRef(onStep), pickRef = useRef(onPick), wake = useRef<() => void>(() => {})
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
      const [{ RoomEnvironment }, { EffectComposer }, { RenderPass }, { UnrealBloomPass }, { OutputPass }, { ShaderPass }] = await Promise.all([
        import('three/examples/jsm/environments/RoomEnvironment.js'),
        import('three/examples/jsm/postprocessing/EffectComposer.js'),
        import('three/examples/jsm/postprocessing/RenderPass.js'),
        import('three/examples/jsm/postprocessing/UnrealBloomPass.js'),
        import('three/examples/jsm/postprocessing/OutputPass.js'),
        import('three/examples/jsm/postprocessing/ShaderPass.js'),
      ])
      if (dead) return
      const rm = matchMedia('(prefers-reduced-motion: reduce)').matches
      const small = innerWidth < 768
      const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
      renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2))
      renderer.toneMapping = THREE.NeutralToneMapping
      renderer.toneMappingExposure = 1.12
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

      // fundo: a luz violeta atrás do 7 e um azul vindo de baixo (opaco: é o que o vidro refrata)
      const backT = tex(1024, 512, g => {
        g.fillStyle = '#07070D'; g.fillRect(0, 0, 1024, 512)
        let r = g.createRadialGradient(512, 278, 6, 512, 278, 190)
        r.addColorStop(0, 'rgba(160,130,255,1)'); r.addColorStop(0.18, 'rgba(118,84,255,.9)'); r.addColorStop(0.45, 'rgba(60,44,180,.5)'); r.addColorStop(1, 'rgba(7,7,13,0)')
        g.fillStyle = r; g.fillRect(0, 0, 1024, 512)
        r = g.createRadialGradient(600, 330, 10, 600, 330, 170)
        r.addColorStop(0, 'rgba(40,70,255,.55)'); r.addColorStop(1, 'rgba(7,7,13,0)')
        g.fillStyle = r; g.fillRect(0, 0, 1024, 512)
      })
      const backMat = new THREE.MeshBasicMaterial({ map: backT, toneMapped: false, fog: false, color: new THREE.Color(0.55, 0.55, 0.55) })
      const back = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), backMat); back.position.set(0, 1.2, -9); scene.add(back)

      // chão: grade em perspectiva e o horizonte aceso
      const floorY = -2.05
      const gridT = tex(1024, 1024, g => {
        g.strokeStyle = 'rgba(150,130,255,.55)'; g.lineWidth = 1.4
        for (let i = 0; i <= 1024; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 1024); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(1024, i); g.stroke() }
        g.globalCompositeOperation = 'destination-in'
        const r = g.createRadialGradient(512, 512, 40, 512, 512, 512); r.addColorStop(0, 'rgba(0,0,0,1)'); r.addColorStop(0.55, 'rgba(0,0,0,.45)'); r.addColorStop(1, 'rgba(0,0,0,0)')
        g.fillStyle = r; g.fillRect(0, 0, 1024, 1024)
      })
      gridT.anisotropy = 8
      const gridMat = basic(gridT)
      const grid = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), gridMat); grid.rotation.x = -Math.PI / 2; grid.position.y = floorY; scene.add(grid)
      const horizT = tex(8, 256, g => { const l = g.createLinearGradient(0, 256, 0, 0); l.addColorStop(0, 'rgba(60,80,255,.75)'); l.addColorStop(0.35, 'rgba(90,70,255,.25)'); l.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = l; g.fillRect(0, 0, 8, 256) })
      const horizMat = basic(horizT, true)
      const horiz = new THREE.Mesh(new THREE.PlaneGeometry(40, 5), horizMat); horiz.position.set(0, floorY + 2.4, -8.5); scene.add(horiz)

      // feixe de luz de cima
      const beamT = tex(256, 512, g => {
        const l = g.createLinearGradient(0, 0, 0, 512); l.addColorStop(0, 'rgba(210,200,255,.0)'); l.addColorStop(0.25, 'rgba(210,200,255,.22)'); l.addColorStop(1, 'rgba(210,200,255,0)')
        g.fillStyle = l; g.beginPath(); g.moveTo(110, 0); g.lineTo(146, 0); g.lineTo(256, 512); g.lineTo(0, 512); g.closePath(); g.fill()
      })
      const beamMat = basic(beamT, true)
      const beam = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 11), beamMat); beam.position.set(0.3, 2.6, -3.2); beam.rotation.z = 0.12; scene.add(beam)

      // poeira
      const dotT = tex(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64) })
      const NP = small ? 160 : 420, pos = new Float32Array(NP * 3), spd = new Float32Array(NP)
      for (let i = 0; i < NP; i++) { pos[i * 3] = (Math.random() - 0.5) * 16; pos[i * 3 + 1] = floorY + Math.random() * 8; pos[i * 3 + 2] = -7 + Math.random() * 10; spd[i] = 0.04 + Math.random() * 0.1 }
      const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3))
      const dustMat = new THREE.PointsMaterial({ size: 0.045, map: dotT, color: '#C9B8FF', transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true })
      scene.add(new THREE.Points(pg, dustMat))

      // o 7: quatro lâminas com as três faces
      const SC = 1 / 66
      const shapes = FACES.map(f => new THREE.Shape(f.pts.map(([x, y]) => new THREE.Vector2((x - 100) * SC, -(y - 100) * SC))))
      const root = new THREE.Group(); scene.add(root)
      const seven = new THREE.Group(); root.add(seven)
      const layers: Group[] = [], mats: MeshPhysicalMaterial[][] = []
      const zOf = (i: number) => (i - (N - 1) / 2) * (D + GAP)
      const geos: InstanceType<typeof THREE.ExtrudeGeometry>[] = []
      FACES.forEach((f, k) => {
        const geo = new THREE.ExtrudeGeometry(shapes[k], { depth: D, bevelEnabled: true, bevelThickness: 0.022, bevelSize: 0.02, bevelSegments: 3, curveSegments: 2 })
        geo.translate(0, 0, -D / 2 + f.z * 0.004); geos.push(geo)
      })
      for (let i = 0; i < N; i++) {
        const L = new THREE.Group(), ms: MeshPhysicalMaterial[] = []
        FACES.forEach((f, k) => {
          const tint = new THREE.Color(f.tint).lerp(new THREE.Color(['#9FB0FF', '#B9A3FF', '#C9B8FF', '#E6DCFF'][i]), 0.28)
          const m = new THREE.MeshPhysicalMaterial({
            color: tint, transmission: 1, thickness: 0.6, roughness: 0.06, ior: 1.5, metalness: 0, dispersion: 0.4,
            iridescence: 0.85, iridescenceIOR: 1.32, iridescenceThicknessRange: [180, 620], clearcoat: 1, clearcoatRoughness: 0.04,
            attenuationColor: tint, attenuationDistance: 0.7, envMapIntensity: 1.7, specularIntensity: 1, emissive: tint, emissiveIntensity: 0.22,
          })
          ms.push(m); L.add(new THREE.Mesh(geos[k], m))
        })
        layers.push(L); mats.push(ms); seven.add(L)
      }
      // rastro: três fantasmas por lâmina, atrasados no tempo
      const trailMats = [0.26, 0.14, 0.07].map(o => new THREE.MeshBasicMaterial({ color: '#A58CFF', transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }))
      const trails = layers.map(() => trailMats.map(m => { const g = new THREE.Group(); geos.forEach(geo => g.add(new THREE.Mesh(geo, m))); g.visible = false; seven.add(g); return g }))
      // reflexo no chão
      const refMat = new THREE.MeshBasicMaterial({ color: '#8C74FF', transparent: true, opacity: 0.03, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false })
      const mirror = new THREE.Group(); mirror.scale.y = -1; root.add(mirror)
      const ghost = new THREE.Group(); mirror.add(ghost)
      const ghosts = layers.map(() => { const g = new THREE.Group(); geos.forEach(geo => g.add(new THREE.Mesh(geo, refMat))); ghost.add(g); return g })
      // traço de luz e alvo de clique (o 7 inteiro, mesmo antes de montar)
      const edgeMat = new THREE.LineBasicMaterial({ color: '#D2C4FF', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, fog: false })
      const hitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false })
      const full = N * D + (N - 1) * GAP, hits: Mesh[] = [], edgeGeos: InstanceType<typeof THREE.EdgesGeometry>[] = []
      shapes.forEach(sh => {
        const g = new THREE.ExtrudeGeometry(sh, { depth: full, bevelEnabled: false }); g.translate(0, 0, -full / 2)
        const eg = new THREE.EdgesGeometry(g, 20); edgeGeos.push(eg); seven.add(new THREE.LineSegments(eg, edgeMat))
        const h = new THREE.Mesh(g, hitMat); hits.push(h); seven.add(h)
      })
      // scanner: uma faixa de luz que varre o traço enquanto espera o clique
      const scanT = tex(4, 64, g => { const l = g.createLinearGradient(0, 0, 0, 64); l.addColorStop(0, 'rgba(200,185,255,0)'); l.addColorStop(0.5, 'rgba(220,210,255,.9)'); l.addColorStop(1, 'rgba(200,185,255,0)'); g.fillStyle = l; g.fillRect(0, 0, 4, 64) })
      const scanMat = basic(scanT, true)
      const scan = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.12), scanMat); scan.position.z = full / 2 + 0.05; seven.add(scan)
      // luz no chão e anéis de pouso
      const shT = tex(128, 128, g => { const r = g.createRadialGradient(64, 64, 2, 64, 64, 62); r.addColorStop(0, 'rgba(120,90,255,.55)'); r.addColorStop(1, 'rgba(120,90,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128) })
      const poolMat = basic(shT, true)
      const pool = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), poolMat); pool.rotation.x = -Math.PI / 2; pool.position.y = floorY + 0.01; root.add(pool)
      const ringT = tex(256, 256, g => { g.strokeStyle = 'rgba(214,200,255,1)'; g.lineWidth = 6; g.beginPath(); g.arc(128, 128, 118, 0, Math.PI * 2); g.stroke() })
      const rings = Array.from({ length: N + 1 }, () => { const m = basic(ringT, true); const r = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m); r.rotation.x = -Math.PI / 2; r.position.y = floorY + 0.02; r.visible = false; root.add(r); return r })
      // halo atrás do 7 que cresce no fim
      const haloT = tex(256, 256, g => { const r = g.createRadialGradient(128, 128, 0, 128, 128, 128); r.addColorStop(0, 'rgba(190,170,255,.9)'); r.addColorStop(0.4, 'rgba(120,90,255,.35)'); r.addColorStop(1, 'rgba(120,90,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256) })
      const haloMat = basic(haloT, true)
      const halo = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), haloMat); halo.position.z = -1.4; seven.add(halo)

      // luzes
      const key = new THREE.DirectionalLight('#ffffff', 1.6); key.position.set(3, 5, 6); scene.add(key)
      const rim = new THREE.DirectionalLight('#B9A3FF', 2.2); rim.position.set(-5, 2, -3); scene.add(rim)
      const blue = new THREE.DirectionalLight('#4C6BFF', 1.4); blue.position.set(5, -1, 2); scene.add(blue)
      const sweep = new THREE.PointLight('#ffffff', 0, 9, 2); sweep.position.set(-5, 1, 2.6); scene.add(sweep)
      const amb = new THREE.AmbientLight('#ffffff', 0.25); scene.add(amb)

      // pós: bloom, vinheta e grão
      const composer = new EffectComposer(renderer)
      composer.addPass(new RenderPass(scene, camera))
      const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.5, 0.75, 0.8)
      composer.addPass(bloom)
      composer.addPass(new OutputPass())
      const grade = new ShaderPass({
        uniforms: { tDiffuse: { value: null }, uT: { value: 0 }, uV: { value: 0.42 }, uG: { value: small ? 0.025 : 0.04 } },
        vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `uniform sampler2D tDiffuse; uniform float uT; uniform float uV; uniform float uG; varying vec2 vUv;
          float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + uT) * 43758.5453); }
          void main(){ vec2 d = vUv - .5; float r = length(d);
            vec3 c = vec3(texture2D(tDiffuse, vUv - d * .0025).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + d * .0025).b);
            c *= 1. - uV * smoothstep(.35, .95, r); c += (h(vUv * 800.) - .5) * uG; gl_FragColor = vec4(c, 1.); }`,
      })
      composer.addPass(grade)

      // enquadramento
      let w = 0, h = 0, wide = false
      const size = () => {
        w = el.clientWidth; h = el.clientHeight; wide = w >= 1024
        renderer.setSize(w, h, false); composer.setSize(w, h); bloom.resolution.set(w / 2, h / 2)
        camera.aspect = w / h
        const visW = 2 * 9.4 * Math.tan((15 * Math.PI) / 180) * camera.aspect
        root.scale.setScalar(wide ? 0.84 : Math.min(0.8, (visW * 0.66) / 3.1))
        camera.setViewOffset(w, h, wide ? -w * 0.2 : 0, wide ? 0 : h * 0.25, w, h)
        camera.updateProjectionMatrix()
      }
      size()
      const ro = new ResizeObserver(size); ro.observe(el)

      // ponteiro
      let tx = 0, ty = 0, mx = 0, my = 0, hit = false, hov = 0
      const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(9, 9)
      const toNdc = (e: PointerEvent) => { const r = el.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1) }
      const pick = () => { ray.setFromCamera(ndc, camera); return ray.intersectObjects(hits, false).length > 0 }
      const ui = (t: EventTarget | null) => !!(t as Element | null)?.closest?.('a,button,input,textarea,select,label,[role=dialog]')
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect(); if (e.clientY > r.bottom || e.clientY < r.top) { if (hit) { hit = false; document.body.style.cursor = '' } return }
        tx = ((e.clientX - r.left) / r.width - 0.5) * 2; ty = ((e.clientY - r.top) / r.height - 0.5) * 2; toNdc(e)
        const hh = !ui(e.target) && pick(); if (hh !== hit) { hit = hh; document.body.style.cursor = hh ? 'pointer' : '' }
        wake.current()
      }
      const down = (e: PointerEvent) => { toNdc(e); if (!ui(e.target) && pick()) pickRef.current?.() }
      addEventListener('pointermove', move, { passive: true }); addEventListener('pointerdown', down, { passive: true })

      // estados: 'sketch' (traço, esperando), 'build', 'out' (desmonta para montar de novo), 'idle'
      let mode: 'sketch' | 'build' | 'out' | 'idle' = 'sketch', B = 0, O = 0, seen = nonceRef.current, sent = -2
      const step = (n: number) => { if (n !== sent) { sent = n; stepRef.current?.(n) } }
      step(-1)
      let vis = true, raf = 0, last = performance.now(), T = 0
      wake.current = () => { if (!raf && vis) { last = performance.now(); raf = requestAnimationFrame(tick) } }
      const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis) wake.current() }); io.observe(el)

      // posição de uma lâmina num instante da montagem: chega por uma curva, vinda do fundo
      const tp = new THREE.Vector3(), tr = new THREE.Euler()
      const pose = (i: number, p: number, spread: number) => {
        const q = 1 - p, side = i % 2 ? 1 : -1
        const a = new THREE.Vector3(side * 3.2, 2.4 - i * 0.9, -10 - i * 0.8), c = new THREE.Vector3(side * 2.4, 0.6, -3.5), e = new THREE.Vector3(0, 0, zOf(i) + spread)
        tp.set(0, 0, 0).addScaledVector(a, q * q).addScaledVector(c, 2 * q * p).addScaledVector(e, p * p)
        tr.set(1.2 * q, -0.9 * q * side, 0.6 * q * side)
        return 0.7 + 0.3 * p
      }
      const camPos = new THREE.Vector3(), look = new THREE.Vector3(0, 0.1, 0)
      function tick(now: number) {
        raf = 0
        const dt = Math.min(0.05, (now - last) / 1000); last = now; T += dt
        if (nonceRef.current !== seen) {
          seen = nonceRef.current
          if (rm) { mode = 'idle'; B = DONE } else if (mode === 'sketch') { mode = 'build'; B = 0 } else { mode = 'out'; O = 0 }
        }
        if (mode === 'build') { B += dt; if (B >= DONE) { mode = 'idle'; B = DONE } }
        if (mode === 'out') { O += dt; if (O >= 0.75) { mode = 'build'; B = 0 } }
        const b = mode === 'sketch' ? -1 : B
        const r = el.getBoundingClientRect(), sp = clamp(-r.top / Math.max(1, r.height))
        hov += ((hit ? 1 : 0) - hov) * (1 - Math.exp(-dt * 6))
        const outP = mode === 'out' ? inOut(clamp(O / 0.7)) : 0

        // lâminas, rastros e pousos
        let landed = 0, shake = 0
        layers.forEach((L, i) => {
          const s = S(i)
          let p = mode === 'sketch' ? 0 : mode === 'out' ? 1 - outP : outExpo(clamp((b - s) / DUR))
          if (p > 0.9) landed++
          const spread = (i - (N - 1) / 2) * (hov * 0.07 + sp * 0.22)
          const sc = pose(i, p, spread)
          L.position.copy(tp); L.rotation.copy(tr); L.scale.setScalar(sc); L.visible = p > 0.002
          const since = b - LAND(i)
          const flash = mode === 'build' && since > -0.05 ? Math.exp(-Math.max(0, since) * 7) : 0
          if (mode === 'build' && since > 0) shake += Math.exp(-since * 14) * 0.045
          mats[i].forEach(m => { m.emissiveIntensity = 0.22 + flash * 0.8 })
          const flying = (mode === 'build' || mode === 'out') && p > 0.01 && p < 0.97
          trails[i].forEach((g, k) => {
            g.visible = flying
            if (!flying) return
            const pk = mode === 'out' ? Math.min(1, p + (k + 1) * 0.06) : outExpo(clamp((b - s - (k + 1) * 0.035) / DUR))
            const sk = pose(i, pk, spread); g.position.copy(tp); g.rotation.copy(tr); g.scale.setScalar(sk)
          })
          // anel no chão a cada pouso
          const ring = rings[i]
          ring.visible = mode === 'build' && since > 0 && since < 1
          if (ring.visible) { const k = since; ring.scale.setScalar(0.8 + k * 5.5); (ring.material as MeshBasicMaterial).opacity = 0.55 * (1 - k) * (1 - k) }
        })
        // anel grande no fim
        const fin = b - SWEEP, big = rings[N]
        big.visible = mode === 'build' && fin > 0 && fin < 1.4
        if (big.visible) { big.scale.setScalar(1 + fin * 9); (big.material as MeshBasicMaterial).opacity = 0.7 * Math.pow(1 - fin / 1.4, 2) }
        if (mode === 'build' || mode === 'idle') step(mode === 'idle' ? N + 1 : landed)
        if (mode === 'out') step(0)

        // traço de luz e scanner
        const ant = mode === 'build' ? Math.sin(clamp(b / ANT) * Math.PI) : 0
        const edgeT = mode === 'sketch' ? 0.62 + Math.sin(T * 2) * 0.18 + hov * 0.25 : mode === 'out' ? 0.3 + outP * 0.5 : 0.14 + clamp(1 - (b - LAND(N - 1)) / 1.2) * 0.6 + ant * 0.4
        edgeMat.opacity += (edgeT - edgeMat.opacity) * (1 - Math.exp(-dt * 10))
        scan.visible = mode === 'sketch' || (mode === 'build' && b < ANT)
        if (scan.visible) { const k = ((T * (mode === 'build' ? 1.6 : 0.42)) % 1); scan.position.y = 1.7 - k * 3.4; scanMat.opacity = Math.sin(k * Math.PI) * 0.42 }

        // câmera: espera de lado e alta; recua na antecipação; termina quase de frente, mais perto
        const c = mode === 'sketch' ? 0 : mode === 'out' ? 1 - outP * 0.6 : inOut(clamp(b / (DONE - 0.3)))
        mx += (tx - mx) * (1 - Math.exp(-dt * 3)); my += (ty - my) * (1 - Math.exp(-dt * 3))
        const idle = mode === 'sketch' ? Math.sin(T * 0.16) * 0.08 : 0
        const theta = 0.66 * (1 - c) + 0.3 + idle + mx * 0.13 * (0.4 + c * 0.6)
        const rad = 12.4 - 3.0 * c + ant * 0.7 - sp * 2.2, hgt = 1.8 * (1 - c) + 0.35 + my * -0.25 * c + sp * 0.6
        camPos.set(Math.sin(theta) * rad, hgt, Math.cos(theta) * rad)
        if (shake > 0) camPos.add(new THREE.Vector3((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake, 0))
        camera.position.copy(camPos)
        const roll = mode === 'build' ? 0.05 * (1 - c) : 0
        camera.up.set(Math.sin(roll), Math.cos(roll), 0); camera.lookAt(look)

        // o 7 respira e segue o mouse
        const f = rm ? 0 : 1
        seven.rotation.y = (Math.sin(T * 0.4) * 0.16 * f + mx * 0.32) * c + sp * 0.7
        seven.rotation.x = 0.05 + (Math.sin(T * 0.3) * 0.04 * f + my * 0.12) * c
        seven.position.y = 0.12 + Math.sin(T * 0.85) * 0.07 * f * c
        mirror.position.y = 2 * floorY
        ghost.position.copy(seven.position); ghost.rotation.copy(seven.rotation)
        ghosts.forEach((g, i) => { g.position.copy(layers[i].position); g.rotation.copy(layers[i].rotation); g.scale.copy(layers[i].scale); g.visible = layers[i].visible })
        refMat.opacity = 0.03 + 0.07 * c
        poolMat.opacity = 0.25 + 0.55 * c - Math.sin(T * 0.85) * 0.06 * c

        // luz: o palco escurece na antecipação e acende quando o 7 fica pronto
        const lit = mode === 'sketch' ? 0.62 : mode === 'out' ? 0.75 : clamp(0.62 + c * 0.38 - ant * 0.2)
        backMat.color.setScalar(lit); horizMat.opacity = lit; beamMat.opacity = (0.55 + Math.sin(T * 0.6) * 0.15) * lit + 0.2
        gridMat.opacity = 0.3 + 0.15 * c
        const sw = clamp((b - SWEEP) / 1.15)
        sweep.intensity = mode === 'build' ? Math.sin(sw * Math.PI) * 70 : 0
        sweep.position.x = -5 + sw * 10
        const haloK = mode === 'build' ? Math.sin(clamp((b - SWEEP + 0.2) / 1.6) * Math.PI) : 0
        haloMat.opacity = 0.1 * c + haloK * 0.32; halo.scale.setScalar(0.8 + haloK * 0.5 + c * 0.2)
        key.position.set(3 + mx * 4, 5 - my * 3, 6)
        bloom.strength = (mode === 'sketch' ? 0.75 : 0.42) + haloK * 0.28 + ant * 0.25
        dustMat.opacity = 0.4 + 0.25 * c

        if (!rm) { const a = pg.attributes.position as InstanceType<typeof THREE.BufferAttribute>; for (let i = 0; i < NP; i++) { let y = a.getY(i) + spd[i] * dt * (1 + ant * 6); if (y > floorY + 8) y = floorY; a.setY(i, y) } a.needsUpdate = true }
        ;(grade.uniforms.uT as { value: number }).value = T % 10

        composer.render(dt)
        if (vis && (!rm || mode !== 'idle')) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
      setReady(true)
      stop = () => {
        cancelAnimationFrame(raf); ro.disconnect(); io.disconnect()
        removeEventListener('pointermove', move); removeEventListener('pointerdown', down); document.body.style.cursor = ''
        edgeGeos.forEach(g => g.dispose()); geos.forEach(g => g.dispose())
        composer.dispose(); renderer.dispose(); pm.dispose(); renderer.domElement.remove()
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
