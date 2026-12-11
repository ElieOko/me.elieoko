<template>
  <div ref="hostRef" class="stage" aria-hidden="true">
    <canvas ref="canvasRef" class="stage-canvas" />
    <img
      v-if="showFallback"
      :src="portraitUrl"
      alt=""
      class="stage-fallback"
    />
    <div class="stage-glow"></div>
    <p class="stage-hint">{{ hint }}</p>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import portraitUrl from '@/assets/images/renders/elie-hero-3d.jpg'

const hostRef = ref<HTMLElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)
const showFallback = ref(false)
const hint = ref('Rendu 3D interactif — déplacez le curseur')

let disposeScene: (() => void) | null = null

onMounted(async () => {
  const host = hostRef.value
  const canvas = canvasRef.value
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const isCoarse = window.matchMedia('(pointer: coarse)').matches
  hint.value = isCoarse
    ? 'Rendu 3D interactif — glissez le doigt'
    : 'Rendu 3D interactif — déplacez le curseur'

  if (!host || !canvas || reduce) {
    showFallback.value = true
    return
  }

  try {
    const THREE = await import('three')
    disposeScene = createScene(THREE, canvas, host, isCoarse)
  } catch {
    showFallback.value = true
  }
})

onUnmounted(() => {
  disposeScene?.()
  disposeScene = null
})

function createScene(
  THREE: typeof import('three'),
  canvas: HTMLCanvasElement,
  host: HTMLElement,
  isCoarse: boolean,
) {
  const scene = new THREE.Scene()
  scene.fog = new THREE.FogExp2(0x0b0a09, 0.085)

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40)
  camera.position.set(0, 0.05, 5.4)

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.setClearColor(0x000000, 0)

  const group = new THREE.Group()
  scene.add(group)

  scene.add(new THREE.AmbientLight(0xfff3e4, 0.45))

  const key = new THREE.DirectionalLight(0xffe7c2, 1.35)
  key.position.set(2.6, 2.2, 4.2)
  scene.add(key)

  const rim = new THREE.PointLight(0xd4a056, 18, 14, 2)
  rim.position.set(-2.8, 1.1, 2.2)
  scene.add(rim)

  const fill = new THREE.PointLight(0x4e8f8c, 8, 12, 2)
  fill.position.set(2.4, -1.6, 2.4)
  scene.add(fill)

  const portraitW = 1.92
  const portraitH = 2.56
  const plate = new THREE.Mesh(
    new THREE.PlaneGeometry(portraitW + 0.12, portraitH + 0.12),
    new THREE.MeshStandardMaterial({
      color: 0xd4a056,
      metalness: 0.95,
      roughness: 0.22,
      emissive: 0x6a4a1c,
      emissiveIntensity: 0.18,
    }),
  )
  plate.position.z = -0.045
  group.add(plate)

  const back = new THREE.Mesh(
    new THREE.PlaneGeometry(portraitW + 0.04, portraitH + 0.04),
    new THREE.MeshStandardMaterial({
      color: 0x161310,
      metalness: 0.4,
      roughness: 0.6,
    }),
  )
  back.position.z = -0.02
  group.add(back)

  const texture = new THREE.TextureLoader().load(portraitUrl)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy()

  const portrait = new THREE.Mesh(
    new THREE.PlaneGeometry(portraitW, portraitH),
    new THREE.MeshPhysicalMaterial({
      map: texture,
      roughness: 0.38,
      metalness: 0.04,
      clearcoat: 0.35,
      clearcoatRoughness: 0.28,
    }),
  )
  group.add(portrait)

  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xd4a056,
    metalness: 1,
    roughness: 0.16,
    emissive: 0x9a6b24,
    emissiveIntensity: 0.32,
  })

  const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.82, 0.012, 12, 180), ringMat)
  ringA.rotation.set(Math.PI * 0.62, 0.18, 0.1)
  group.add(ringA)

  const ringB = new THREE.Mesh(
    new THREE.TorusGeometry(2.18, 0.006, 12, 180),
    ringMat.clone(),
  )
  ringB.rotation.set(Math.PI * 0.34, -0.3, 0.45)
  group.add(ringB)

  const ringC = new THREE.Mesh(
    new THREE.TorusGeometry(1.55, 0.004, 8, 140),
    new THREE.MeshStandardMaterial({
      color: 0x4e8f8c,
      metalness: 0.9,
      roughness: 0.25,
      emissive: 0x163836,
      emissiveIntensity: 0.4,
    }),
  )
  ringC.rotation.set(1.2, 0.6, -0.2)
  group.add(ringC)

  const crystalGeo = new THREE.IcosahedronGeometry(0.09, 0)
  const crystalMat = new THREE.MeshStandardMaterial({
    color: 0xe8c989,
    metalness: 0.9,
    roughness: 0.18,
  })
  const crystalOffsets: Array<[number, number, number]> = [
    [1.55, 1.15, 0.4],
    [-1.7, 0.35, 0.55],
    [1.35, -1.2, 0.35],
    [-1.2, -1.35, 0.5],
    [0.15, 1.7, -0.2],
  ]
  const crystals = crystalOffsets.map(([x, y, z]) => {
    const mesh = new THREE.Mesh(crystalGeo, crystalMat)
    mesh.position.set(x, y, z)
    group.add(mesh)
    return mesh
  })

  const count = isCoarse ? 140 : 280
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 9
    positions[i * 3 + 1] = (Math.random() - 0.5) * 8
    positions[i * 3 + 2] = (Math.random() - 0.5) * 6
  }
  const pGeo = new THREE.BufferGeometry()
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const particles = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({
      size: 0.022,
      color: 0xd4a056,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    }),
  )
  scene.add(particles)

  const pointer = { x: 0, y: 0 }
  const eased = { x: 0, y: 0 }
  let visible = true
  let raf = 0
  const clock = new THREE.Clock()

  const setSize = () => {
    const { width, height } = host.getBoundingClientRect()
    const w = Math.max(width, 1)
    const h = Math.max(height, 1)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setSize(w, h, false)
  }

  const onPointer = (event: PointerEvent) => {
    const rect = host.getBoundingClientRect()
    pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 0.7
    pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 0.45
  }

  const animate = () => {
    raf = requestAnimationFrame(animate)
    if (!visible) return

    const t = clock.getElapsedTime()
    eased.x += (pointer.x - eased.x) * 0.045
    eased.y += (pointer.y - eased.y) * 0.045

    group.rotation.y = eased.x + Math.sin(t * 0.28) * 0.07
    group.rotation.x = -eased.y + Math.cos(t * 0.22) * 0.03
    group.position.y = Math.sin(t * 0.7) * 0.04

    ringA.rotation.z = t * 0.18
    ringB.rotation.y = -t * 0.12
    ringC.rotation.x = t * 0.08
    particles.rotation.y = t * 0.03

    crystals.forEach((mesh, i) => {
      mesh.rotation.x = t * (0.4 + i * 0.05)
      mesh.rotation.y = t * (0.3 + i * 0.04)
    })

    camera.position.x = eased.x * 0.35
    camera.position.y = 0.05 - eased.y * 0.2
    camera.lookAt(0, 0, 0)
    renderer.render(scene, camera)
  }

  const io = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? true
    },
    { threshold: 0.05 },
  )
  io.observe(host)

  const ro = new ResizeObserver(setSize)
  ro.observe(host)
  host.addEventListener('pointermove', onPointer)
  setSize()
  animate()

  return () => {
    cancelAnimationFrame(raf)
    io.disconnect()
    ro.disconnect()
    host.removeEventListener('pointermove', onPointer)
    texture.dispose()
    scene.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh) && !(obj instanceof THREE.Points)) return
      obj.geometry.dispose()
      const material = obj.material
      if (Array.isArray(material)) material.forEach((item) => item.dispose())
      else material.dispose()
    })
    renderer.dispose()
  }
}
</script>

<style scoped>
.stage {
  position: relative;
  width: 100%;
  height: min(78vh, 720px);
  min-height: 420px;
  isolation: isolate;
}

.stage-canvas,
.stage-fallback {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.stage-glow {
  pointer-events: none;
  position: absolute;
  inset: 12% 18%;
  z-index: -1;
  background: radial-gradient(ellipse at center, rgba(212, 160, 86, 0.28), transparent 68%);
  filter: blur(18px);
}

.stage-hint {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0.4rem;
  text-align: center;
  color: var(--muted);
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

@media (max-width: 900px) {
  .stage {
    height: min(62vh, 560px);
    min-height: 360px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .stage-hint {
    display: none;
  }
}
</style>
