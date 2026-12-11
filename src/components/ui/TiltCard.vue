<template>
  <div
    class="tilt"
    @pointermove="onMove"
    @pointerleave="onLeave"
  >
    <article class="card" :style="{ transform }">
      <div class="media">
        <img :src="src" :alt="alt" />
        <span v-if="badge" class="badge">{{ badge }}</span>
      </div>
      <div v-if="title || caption" class="meta">
        <h3 v-if="title">{{ title }}</h3>
        <p v-if="caption">{{ caption }}</p>
      </div>
    </article>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  src: string
  alt: string
  title?: string
  caption?: string
  badge?: string
}>()

const transform = ref('rotateX(0deg) rotateY(0deg)')

const onMove = (event: PointerEvent) => {
  const root = event.currentTarget as HTMLElement
  const rect = root.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width
  const y = (event.clientY - rect.top) / rect.height
  const rx = (0.5 - y) * 10
  const ry = (x - 0.5) * 12
  transform.value = `rotateX(${rx}deg) rotateY(${ry}deg)`
}

const onLeave = () => {
  transform.value = 'rotateX(0deg) rotateY(0deg)'
}
</script>

<style scoped>
.tilt {
  perspective: 1100px;
  height: 100%;
}

.card {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: var(--surface);
  border: 1px solid var(--line);
  overflow: hidden;
  transform-style: preserve-3d;
  transition: transform 0.35s var(--ease), border-color 0.25s var(--ease);
}

.tilt:hover .card {
  border-color: var(--line-strong);
}

.media {
  position: relative;
  overflow: hidden;
  background: #0f0d0b;
}

.media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transform: translateZ(24px);
}

.badge {
  position: absolute;
  top: 0.85rem;
  left: 0.85rem;
  z-index: 1;
  padding: 0.28rem 0.6rem;
  background: rgba(11, 10, 9, 0.72);
  border: 1px solid var(--line-strong);
  color: var(--accent);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  backdrop-filter: blur(10px);
}

.meta {
  padding: 1rem 1.1rem 1.15rem;
  border-top: 1px solid var(--line);
  min-height: 5.4rem;
}

.meta h3 {
  font-size: 1.05rem;
  margin-bottom: 0.25rem;
  letter-spacing: -0.03em;
}

.meta p {
  font-size: 0.88rem;
  color: var(--muted);
  margin: 0;
}

@media (prefers-reduced-motion: reduce) {
  .card {
    transform: none !important;
    transition: none;
  }
}
</style>
