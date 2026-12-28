import { useEffect, useRef, useState } from 'react'
import type { Group, LineBasicMaterial, MeshBasicMaterial, MeshPhysicalMaterial } from 'three'

// O palco do hero: o 7 da Seven em vidro, feito de quatro lâminas (Educação, 7Box, Tecnologia, Presença).
// Começa só com o contorno do 7, em traço de luz. A primeira lâmina flutua na frente dele e segue o mouse,
// como uma peça na mão. Cada clique encaixa uma lâmina: ela se aproxima devagar, alinha, entra no contorno
// e assenta com uma mola curta, um brilho nas bordas e um anel no chão. Aí a próxima sai do fundo.
// Com as quatro no lugar, uma varredura de luz atravessa o vidro. Um novo clique desmonta e recomeça.
const FACES: { pts: [number, number][]; tint: string; z: number }[] = [
  { pts: [[3, 69], [51, 15], [198, 3], [136, 48]], tint: '#9A8BDB', z: 0 },
  { pts: [[56, 124], [136, 50], [131, 124], [53, 198]], tint: '#B593EC', z: -10 },
  { pts: [[136, 48], [198, 4], [177, 79], [131, 124]], tint: '#DCC8FB', z: 10 },
]
const N = 4, D = 0.15, GAP = 0.045
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const outExpo = (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x))
const inOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
const smooth = (x: number) => x * x * (3 - 2 * x)
const EMERGE = 0.75, PLACE = 1.05, SETTLE = 0.55, LEAVE = 0.6

// estado de cada lâmina: 0 no fundo · 1 saindo do fundo · 2 na mão · 3 encaixando · 4 no lugar · 5 indo embora
export function SevenStage({ className = '', nonce, onStep, onPick }: { className?: string; nonce: number; onStep?: (n: number) => void; onPick?: () => void }) {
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
      renderer.toneMappingExposure = 1.1
      renderer.outputColorSpace = THREE.SRGBColorSpace
      renderer.domElement.className = 'absolute inset-0 size-full'
      el.appendChild(renderer.domElement)

      const scene = new THREE.Scene()
      scene.background = new THREE.Color('#08070F')
      const pm = new THREE.PMREMGenerator(renderer)
      scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture
      scene.fog = new THREE.Fog('#08070F', 12, 30)
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
      const tex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => {
        const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')!)
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t
      }
      const basic = (map: InstanceType<typeof THREE.Texture>, add = false) => new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, fog: false })

      // fundo: violeta no centro, com um toque frio de lado (sem competir azul com roxo)
      const backT = tex(1024, 512, g => {
        g.fillStyle = '#08070F'; g.fillRect(0, 0, 1024, 512)
        let r = g.createRadialGradient(512, 278, 6, 512, 278, 200)
        r.addColorStop(0, 'rgba(168,140,255,1)'); r.addColorStop(0.2, 'rgba(124,92,255,.85)'); r.addColorStop(0.5, 'rgba(70,48,170,.42)'); r.addColorStop(1, 'rgba(8,7,15,0)')
        g.fillStyle = r; g.fillRect(0, 0, 1024, 512)
        r = g.createRadialGradient(600, 330, 6, 600, 330, 150)
        r.addColorStop(0, 'rgba(150,120,255,.22)'); r.addColorStop(1, 'rgba(8,7,15,0)')
        g.fillStyle = r; g.fillRect(0, 0, 1024, 512)
      })
      const backMat = new THREE.MeshBasicMaterial({ map: backT, toneMapped: false, fog: false, color: new THREE.Color(0.6, 0.6, 0.6) })
      const back = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), backMat); back.position.set(0, 1.2, -9); scene.add(back)

      const floorY = -2.05
      const gridT = tex(1024, 1024, g => {
        g.strokeStyle = 'rgba(170,150,255,.5)'; g.lineWidth = 1.3
        for (let i = 0; i <= 1024; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 1024); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(1024, i); g.stroke() }
        g.globalCompositeOperation = 'destination-in'
        const r = g.createRadialGradient(512, 512, 40, 512, 512, 512); r.addColorStop(0, 'rgba(0,0,0,1)'); r.addColorStop(0.55, 'rgba(0,0,0,.42)'); r.addColorStop(1, 'rgba(0,0,0,0)')
        g.fillStyle = r; g.fillRect(0, 0, 1024, 1024)
      })
      gridT.anisotropy = 8
      const gridMat = basic(gridT)
      const grid = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), gridMat); grid.rotation.x = -Math.PI / 2; grid.position.y = floorY; scene.add(grid)
      const horizT = tex(8, 256, g => { const l = g.createLinearGradient(0, 256, 0, 0); l.addColorStop(0, 'rgba(120,92,255,.6)'); l.addColorStop(0.35, 'rgba(120,92,255,.18)'); l.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = l; g.fillRect(0, 0, 8, 256) })
      const horizMat = basic(horizT, true)
      const horiz = new THREE.Mesh(new THREE.PlaneGeometry(40, 5), horizMat); horiz.position.set(0, floorY + 2.4, -8.5); scene.add(horiz)
      const beamT = tex(256, 512, g => {
        const l = g.createLinearGradient(0, 0, 0, 512); l.addColorStop(0, 'rgba(215,205,255,0)'); l.addColorStop(0.25, 'rgba(215,205,255,.2)'); l.addColorStop(1, 'rgba(215,205,255,0)')
        g.fillStyle = l; g.beginPath(); g.moveTo(110, 0); g.lineTo(146, 0); g.lineTo(256, 512); g.lineTo(0, 512); g.closePath(); g.fill()
      })
      const beamMat = basic(beamT, true)
      const beam = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 11), beamMat); beam.position.set(0.3, 2.6, -3.2); beam.rotation.z = 0.12; scene.add(beam)

      const dotT = tex(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64) })
      const NP = small ? 150 : 380, pos = new Float32Array(NP * 3), spd = new Float32Array(NP)
      for (let i = 0; i < NP; i++) { pos[i * 3] = (Math.random() - 0.5) * 16; pos[i * 3 + 1] = floorY + Math.random() * 8; pos[i * 3 + 2] = -7 + Math.random() * 10; spd[i] = 0.03 + Math.random() * 0.08 }
      const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3))
      const dustMat = new THREE.PointsMaterial({ size: 0.042, map: dotT, color: '#D2C6FF', transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true })
      scene.add(new THREE.Points(pg, dustMat))

      // o 7
      const SC = 1 / 66
      const shapes = FACES.map(f => new THREE.Shape(f.pts.map(([x, y]) => new THREE.Vector2((x - 100) * SC, -(y - 100) * SC))))
      const root = new THREE.Group(); scene.add(root)
      const seven = new THREE.Group(); root.add(seven)
      const zOf = (i: number) => (i - (N - 1) / 2) * (D + GAP)
      const geos = FACES.map((f, k) => { const g = new THREE.ExtrudeGeometry(shapes[k], { depth: D, bevelEnabled: true, bevelThickness: 0.022, bevelSize: 0.02, bevelSegments: 3, curveSegments: 2 }); g.translate(0, 0, -D / 2 + f.z * 0.004); return g })
      const layerEdgeGeos = geos.map(g => new THREE.EdgesGeometry(g, 25))
      const layers: Group[] = [], mats: MeshPhysicalMaterial[][] = [], lEdge: LineBasicMaterial[] = []
      for (let i = 0; i < N; i++) {
        const L = new THREE.Group(), ms: MeshPhysicalMaterial[] = []
        FACES.forEach((f, k) => {
          const tint = new THREE.Color(f.tint).lerp(new THREE.Color(['#A9A4FF', '#B9A3FF', '#C9B8FF', '#E6DCFF'][i]), 0.26)
          const m = new THREE.MeshPhysicalMaterial({
            color: tint, transmission: 1, thickness: 0.6, roughness: 0.06, ior: 1.5, metalness: 0, dispersion: 0.35,
            iridescence: 0.8, iridescenceIOR: 1.32, iridescenceThicknessRange: [180, 620], clearcoat: 1, clearcoatRoughness: 0.04,
            attenuationColor: tint, attenuationDistance: 0.7, envMapIntensity: 1.7, specularIntensity: 1, emissive: tint, emissiveIntensity: 0.2,
          })
          ms.push(m); L.add(new THREE.Mesh(geos[k], m))
        })
        const em = new THREE.LineBasicMaterial({ color: '#E6DCFF', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, fog: false })
        layerEdgeGeos.forEach(eg => L.add(new THREE.LineSegments(eg, em)))
        L.visible = false
        layers.push(L); mats.push(ms); lEdge.push(em); seven.add(L)
      }
      // reflexo no chão
      const refMat = new THREE.MeshBasicMaterial({ color: '#8C74FF', transparent: true, opacity: 0.03, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false })
      const mirror = new THREE.Group(); mirror.scale.y = -1; root.add(mirror)
      const ghost = new THREE.Group(); mirror.add(ghost)
      const ghosts = layers.map(() => { const g = new THREE.Group(); geos.forEach(geo => g.add(new THREE.Mesh(geo, refMat))); ghost.add(g); return g })
      // o contorno do 7 inteiro (o "molde"), e o alvo de clique
      const edgeMat = new THREE.LineBasicMaterial({ color: '#D2C4FF', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, fog: false })
      const full = N * D + (N - 1) * GAP, edgeGeos: InstanceType<typeof THREE.EdgesGeometry>[] = [], fullGeos: InstanceType<typeof THREE.ExtrudeGeometry>[] = []
      shapes.forEach(sh => {
        const g = new THREE.ExtrudeGeometry(sh, { depth: full, bevelEnabled: false }); g.translate(0, 0, -full / 2); fullGeos.push(g)
        const eg = new THREE.EdgesGeometry(g, 20); edgeGeos.push(eg); seven.add(new THREE.LineSegments(eg, edgeMat))
      })
      // o encaixe: um contorno que acende no lugar onde a próxima lâmina vai entrar
      const slotMat = new THREE.LineBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, fog: false })
      const slot = new THREE.Group(); layerEdgeGeos.forEach(eg => slot.add(new THREE.LineSegments(eg, slotMat))); seven.add(slot)
      const shT = tex(128, 128, g => { const r = g.createRadialGradient(64, 64, 2, 64, 64, 62); r.addColorStop(0, 'rgba(130,100,255,.55)'); r.addColorStop(1, 'rgba(130,100,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128) })
      const poolMat = basic(shT, true)
      const pool = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), poolMat); pool.rotation.x = -Math.PI / 2; pool.position.y = floorY + 0.01; root.add(pool)
      const ringT = tex(256, 256, g => { g.strokeStyle = 'rgba(220,208,255,1)'; g.lineWidth = 5; g.beginPath(); g.arc(128, 128, 118, 0, Math.PI * 2); g.stroke() })
      const rings = Array.from({ length: N + 1 }, () => { const m = basic(ringT, true); const r = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m); r.rotation.x = -Math.PI / 2; r.position.y = floorY + 0.02; r.visible = false; root.add(r); return r })
      const haloT = tex(256, 256, g => { const r = g.createRadialGradient(128, 128, 0, 128, 128, 128); r.addColorStop(0, 'rgba(200,180,255,.9)'); r.addColorStop(0.4, 'rgba(124,92,255,.32)'); r.addColorStop(1, 'rgba(124,92,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256) })
      const haloMat = basic(haloT, true)
      const halo = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), haloMat); halo.position.z = -1.4; seven.add(halo)

      const key = new THREE.DirectionalLight('#ffffff', 1.6); key.position.set(3, 5, 6); scene.add(key)
      const rim = new THREE.DirectionalLight('#B9A3FF', 2.2); rim.position.set(-5, 2, -3); scene.add(rim)
      const cool = new THREE.DirectionalLight('#B9AAFF', 0.55); cool.position.set(5, -1, 2); scene.add(cool)
      const sweep = new THREE.PointLight('#ffffff', 0, 9, 2); sweep.position.set(-5, 1, 2.6); scene.add(sweep)
      scene.add(new THREE.AmbientLight('#ffffff', 0.25))

      const composer = new EffectComposer(renderer)
      composer.addPass(new RenderPass(scene, camera))
      const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.5, 0.7, 0.8)
      composer.addPass(bloom)
      composer.addPass(new OutputPass())
      const grade = new ShaderPass({
        uniforms: { tDiffuse: { value: null }, uT: { value: 0 }, uV: { value: 0.4 }, uG: { value: small ? 0.022 : 0.035 } },
        vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `uniform sampler2D tDiffuse; uniform float uT; uniform float uV; uniform float uG; varying vec2 vUv;
          float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + uT) * 43758.5453); }
          void main(){ vec2 d = vUv - .5; float r = length(d);
            vec3 c = vec3(texture2D(tDiffuse, vUv - d * .002).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv + d * .002).b);
            c *= 1. - uV * smoothstep(.35, .95, r); c += (h(vUv * 800.) - .5) * uG; gl_FragColor = vec4(c, 1.); }`,
      })
      composer.addPass(grade)

      let w = 0, h = 0, wide = false
      const size = () => {
        w = el.clientWidth; h = el.clientHeight; wide = w >= 1024
        renderer.setSize(w, h, false); composer.setSize(w, h); bloom.resolution.set(w / 2, h / 2)
        camera.aspect = w / h
        const visW = 2 * 9.4 * Math.tan((15 * Math.PI) / 180) * camera.aspect
        root.scale.setScalar(wide ? 0.84 : Math.min(0.8, (visW * 0.62) / 3.1))
        camera.setViewOffset(w, h, wide ? -w * 0.2 : 0, wide ? 0 : h * 0.25, w, h)
        camera.updateProjectionMatrix()
      }
      size()
      const ro = new ResizeObserver(size); ro.observe(el)

      // ponteiro: a peça na mão segue o mouse; clicar na metade do 7 encaixa
      let tx = 0, ty = 0, mx = 0, my = 0, over = false
      const ui = (t: EventTarget | null) => !!(t as Element | null)?.closest?.('a,button,input,textarea,select,label,[role=dialog],header')
      const inZone = (x: number, y: number) => { const r = el.getBoundingClientRect(); if (y < r.top || y > r.bottom) return false; return wide ? x > r.left + r.width * 0.44 : y < r.top + r.height * 0.46 }
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect(); if (e.clientY > r.bottom || e.clientY < r.top) { if (over) { over = false; document.body.style.cursor = '' } return }
        tx = ((e.clientX - r.left) / r.width - 0.5) * 2; ty = ((e.clientY - r.top) / r.height - 0.5) * 2
        const o = !ui(e.target) && inZone(e.clientX, e.clientY); if (o !== over) { over = o; document.body.style.cursor = o ? 'pointer' : '' }
        wake.current()
      }
      const down = (e: PointerEvent) => { if (!ui(e.target) && inZone(e.clientX, e.clientY)) pickRef.current?.() }
      addEventListener('pointermove', move, { passive: true }); addEventListener('pointerdown', down, { passive: true })

      // estado
      const st = new Array(N).fill(0), tt = new Array(N).fill(0)
      const from = layers.map(() => ({ p: new THREE.Vector3(), r: new THREE.Euler() }))
      let queue = 0, seen = nonceRef.current, placedV = 0, doneT = -1, sent = -2
      st[0] = 1
      const step = (n: number) => { if (n !== sent) { sent = n; stepRef.current?.(n) } }
      const placedN = () => st.filter(s => s === 4).length
      let vis = true, raf = 0, last = performance.now(), T = 0
      wake.current = () => { if (!raf && vis) { last = performance.now(); raf = requestAnimationFrame(tick) } }
      const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis) wake.current() }); io.observe(el)

      const v = new THREE.Vector3(), e1 = new THREE.Euler(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion()
      const deep = (i: number) => v.set(i % 2 ? 2.2 : -2.2, 1.4 - i * 0.3, -10)
      const heldAt = (out: InstanceType<typeof THREE.Vector3>) => wide ? out.set(1.95 + mx * 0.2, 0.02 - my * 0.16 + Math.sin(T * 1.3) * 0.045, -0.55) : out.set(1.15 + mx * 0.1, -0.7 + Math.sin(T * 1.3) * 0.04, 0.4)
      const heldRot = (out: InstanceType<typeof THREE.Euler>) => out.set(0.12 + my * 0.08 + Math.sin(T * 0.9) * 0.025, 0.52 + mx * 0.1, -0.14 + Math.sin(T * 0.7) * 0.025)
      const camPos = new THREE.Vector3(), look = new THREE.Vector3(0, 0.1, 0)
      let HS = 0.86

      function tick() {
        raf = 0
        const now = performance.now(), dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now; T += dt
        if (nonceRef.current !== seen) { queue += nonceRef.current - seen; seen = nonceRef.current }
        // um clique: encaixa a peça na mão, ou desmonta tudo se o 7 já estiver pronto
        if (queue > 0) {
          const held = st.indexOf(2), all = placedN() === N
          if (all && doneT > 0.6) { queue--; for (let i = 0; i < N; i++) { from[i].p.copy(layers[i].position); from[i].r.copy(layers[i].rotation); st[i] = 5; tt[i] = -(N - 1 - i) * 0.09 } doneT = -1 }
          else if (held >= 0) { queue--; from[held].p.copy(layers[held].position); from[held].r.copy(layers[held].rotation); st[held] = 3; tt[held] = 0; if (rm) st[held] = 4 }
          else if (!all && st.indexOf(1) < 0 && st.indexOf(3) < 0) queue = 0
        }
        HS = wide ? 0.86 : 0.62
        mx += (tx - mx) * (1 - Math.exp(-dt * 4)); my += (ty - my) * (1 - Math.exp(-dt * 4))
        const r0 = el.getBoundingClientRect(), sp = clamp(-r0.top / Math.max(1, r0.height))
        let shake = 0
        for (let i = 0; i < N; i++) {
          tt[i] += dt
          const L = layers[i], s = st[i], spread = (i - (N - 1) / 2) * sp * 0.22
          if (s === 0) { L.visible = false; continue }
          L.visible = true
          if (s === 1) {
            // sai do fundo até a mão
            const k = outExpo(clamp(tt[i] / EMERGE)); const hp = heldAt(new THREE.Vector3())
            L.position.copy(deep(i).lerp(hp, k)); heldRot(e1); L.rotation.set(e1.x + (1 - k) * 0.9, e1.y - (1 - k) * 0.8, e1.z)
            L.scale.setScalar((0.6 + 0.4 * k) * HS)
            lEdge[i].opacity = 0.32 * k
            if (tt[i] >= EMERGE) { st[i] = 2; tt[i] = 0 }
          } else if (s === 2) {
            // na mão: flutua na frente do 7, segue o mouse devagar
            heldAt(v); L.position.lerp(v, 1 - Math.exp(-dt * 6)); heldRot(e1); L.scale.setScalar(HS)
            q1.setFromEuler(L.rotation); q2.setFromEuler(e1); q1.slerp(q2, 1 - Math.exp(-dt * 6)); L.rotation.setFromQuaternion(q1)
            lEdge[i].opacity = 0.26 + Math.sin(T * 2.4) * 0.08
          } else if (s === 3) {
            // encaixando: arco suave, aproxima de frente, alinha e entra
            const u = inOut(clamp(tt[i] / PLACE))
            const p0 = from[i].p, p3 = v.set(0, 0, zOf(i) + spread)
            const p1 = p0.clone().add(new THREE.Vector3(-0.15, 0.35, 0.5)), p2 = p3.clone().add(new THREE.Vector3(0, 0, 1.1))
            const a = 1 - u
            L.position.set(0, 0, 0).addScaledVector(p0, a * a * a).addScaledVector(p1, 3 * a * a * u).addScaledVector(p2, 3 * a * u * u).addScaledVector(p3, u * u * u)
            q1.setFromEuler(from[i].r); q2.identity(); q1.slerp(q2, smooth(clamp((u - 0.15) / 0.85))); L.rotation.setFromQuaternion(q1)
            L.scale.setScalar(HS + (1 - HS) * smooth(u)); lEdge[i].opacity = 0.28 + u * 0.22
            if (tt[i] >= PLACE) { st[i] = 4; tt[i] = 0; if (i + 1 < N) { st[i + 1] = 1; tt[i + 1] = -0.15 } }
          } else if (s === 4) {
            // no lugar: assenta com uma mola curta (entra um pouco e volta)
            const k = tt[i], z = k < SETTLE ? -0.06 * Math.exp(-k * 9) * Math.cos(k * 26) : 0
            L.position.set(0, 0, zOf(i) + spread + z); L.rotation.set(0, 0, 0); L.scale.setScalar(1)
            if (k < 0.6) shake += Math.exp(-k * 16) * 0.02
            const flash = Math.exp(-k * 5)
            lEdge[i].opacity = 0.06 + flash * 0.6
            mats[i].forEach(m => { m.emissiveIntensity = 0.2 + flash * 0.55 })
          } else if (s === 5) {
            // indo embora para o fundo, na ordem inversa
            const u = inOut(clamp(tt[i] / LEAVE)); deep(i)
            L.position.copy(from[i].p).lerp(v, u); L.rotation.set(from[i].r.x + u * 0.9, from[i].r.y - u * 0.8, 0); L.scale.setScalar(1 - u * 0.4)
            lEdge[i].opacity = 0.3 * (1 - u)
            if (tt[i] >= LEAVE) { st[i] = 0; tt[i] = 0; if (i === 0) { st[0] = 1; tt[0] = -0.2 } }
          }
          if (s !== 4) mats[i].forEach(m => { m.emissiveIntensity += (0.2 - m.emissiveIntensity) * 0.1 })
          // anel no chão quando assenta
          const ring = rings[i]
          ring.visible = s === 4 && tt[i] < 0.9
          if (ring.visible) { const k = tt[i] / 0.9; ring.scale.setScalar(0.8 + k * 4.5); (ring.material as MeshBasicMaterial).opacity = 0.5 * (1 - k) * (1 - k) }
        }
        const placed = placedN(), held = st.indexOf(2)
        placedV += (placed - placedV) * (1 - Math.exp(-dt * 2.2))
        if (placed === N) { if (doneT < 0) doneT = 0; doneT += dt } else doneT = -1
        step(placed === N && doneT > 1.1 ? N + 1 : placed)

        // o molde: o contorno do 7, e o lugar exato da próxima lâmina
        const c = smooth(clamp(placedV / N))
        edgeMat.opacity += ((placed === N ? 0.1 : 0.42 + Math.sin(T * 1.6) * 0.1) - edgeMat.opacity) * (1 - Math.exp(-dt * 6))
        const nextI = held >= 0 ? held : st.indexOf(1)
        slot.visible = nextI >= 0
        if (slot.visible) { slot.position.set(0, 0, zOf(nextI)); slotMat.opacity = (0.25 + Math.sin(T * 4) * 0.12) * (over ? 1.5 : 1) }

        // câmera: começa de lado (para ver a profundidade do encaixe) e vai para a frente a cada lâmina
        const theta = 0.5 - 0.27 * c + mx * 0.1 + (placed < N ? Math.sin(T * 0.15) * 0.03 : 0)
        const rad = 12.2 - 2.8 * c - sp * 2.2, hgt = 1.55 - 1.2 * c - my * 0.2 * c + sp * 0.6
        camPos.set(Math.sin(theta) * rad, hgt, Math.cos(theta) * rad)
        if (shake > 0) camPos.y += Math.sin(T * 80) * shake
        camera.position.copy(camPos); camera.up.set(0, 1, 0); camera.lookAt(look)

        const f = rm ? 0 : 1, fin = placed === N ? smooth(clamp(doneT / 1.4)) : 0
        seven.rotation.y = (Math.sin(T * 0.4) * 0.14 * f + mx * 0.28) * fin + sp * 0.7
        seven.rotation.x = 0.05 + (Math.sin(T * 0.3) * 0.035 * f + my * 0.1) * fin
        seven.position.y = 0.12 + Math.sin(T * 0.85) * 0.06 * f * fin
        mirror.position.y = 2 * floorY
        ghost.position.copy(seven.position); ghost.rotation.copy(seven.rotation)
        ghosts.forEach((g, i) => { g.position.copy(layers[i].position); g.rotation.copy(layers[i].rotation); g.scale.copy(layers[i].scale); g.visible = layers[i].visible })
        refMat.opacity = 0.03 + 0.06 * c
        poolMat.opacity = 0.25 + 0.5 * c

        const lit = 0.6 + c * 0.4
        backMat.color.setScalar(lit); horizMat.opacity = 0.5 + 0.5 * c; beamMat.opacity = (0.5 + Math.sin(T * 0.6) * 0.12) * lit + 0.15
        gridMat.opacity = 0.3 + 0.12 * c
        const sw = placed === N ? clamp((doneT - 0.15) / 1.2) : 0
        sweep.intensity = placed === N && sw < 1 ? Math.sin(sw * Math.PI) * 60 : 0
        sweep.position.x = -5 + sw * 10
        const hk = placed === N ? Math.sin(clamp(doneT / 1.8) * Math.PI) : 0
        haloMat.opacity = 0.1 * c + hk * 0.3; halo.scale.setScalar(0.85 + hk * 0.4 + c * 0.15)
        const big = rings[N]; big.visible = placed === N && doneT < 1.4
        if (big.visible) { big.scale.setScalar(1 + doneT * 8); (big.material as MeshBasicMaterial).opacity = 0.55 * Math.pow(1 - doneT / 1.4, 2) }
        key.position.set(3 + mx * 3.5, 5 - my * 2.5, 6)
        bloom.strength = 0.5 + hk * 0.25 - c * 0.05
        dustMat.opacity = 0.38 + 0.2 * c
        if (!rm) { const a = pg.attributes.position as InstanceType<typeof THREE.BufferAttribute>; for (let i = 0; i < NP; i++) { let y = a.getY(i) + spd[i] * dt; if (y > floorY + 8) y = floorY; a.setY(i, y) } a.needsUpdate = true }
        ;(grade.uniforms.uT as { value: number }).value = T % 10

        composer.render(dt)
        if (vis) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
      setReady(true)
      stop = () => {
        cancelAnimationFrame(raf); ro.disconnect(); io.disconnect()
        removeEventListener('pointermove', move); removeEventListener('pointerdown', down); document.body.style.cursor = ''
        ;[...edgeGeos, ...layerEdgeGeos, ...geos, ...fullGeos].forEach(g => g.dispose())
        composer.dispose(); renderer.dispose(); pm.dispose(); renderer.domElement.remove()
      }
    })().catch(() => {})
    return () => { dead = true; stop() }
  }, [])

  return (
    <div ref={host} className={`absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? 'opacity-0' : 'opacity-100'}`} style={{ background: 'radial-gradient(55% 60% at 70% 42%, #3A2C8C, #110F26 60%, #08070F)' }}>
        <img src="assets/seven-symbol.png" alt="" className="absolute left-1/2 top-[30%] w-[46vw] max-w-[280px] -translate-x-1/2 -translate-y-1/2 opacity-90 lg:left-[70%] lg:top-[46%] lg:max-w-[380px]" />
      </div>
    </div>
  )
}
