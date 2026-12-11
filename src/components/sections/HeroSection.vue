<template>
  <section id="home" class="hero">
    <div class="hero-grid" aria-hidden="true"></div>
    <div class="container hero-shell">
      <article class="hero-copy">
        <p class="section-eyebrow reveal">Ingénieur logiciel · Kinshasa</p>
        <h1 class="hero-brand reveal reveal-delay-1">
          Elie Oko
        </h1>
        <p class="hero-role reveal reveal-delay-1">
          Logiciels utiles, fiables, prêts pour la production.
        </p>
        <p class="hero-tagline reveal reveal-delay-2">
          Je conçois et déploie des applications web, mobiles et systèmes métier
          pour les entreprises. Architecture, delivery et qualité produit —
          avec une progression active vers le cloud et la cybersécurité.
        </p>
        <dl class="hero-meta reveal reveal-delay-2">
          <div>
            <dt>Actuellement</dt>
            <dd>Ingénieur logiciel chez Soficom Transfert RDC</dd>
          </div>
          <div>
            <dt>Orientation</dt>
            <dd>Cloud, sécurité, systèmes distribués</dd>
          </div>
        </dl>
        <div class="hero-cta reveal reveal-delay-3">
          <button class="btn btn-primary" @click="go('#projects')">
            Voir les projets
            <i class="fas fa-arrow-right"></i>
          </button>
          <button class="btn btn-secondary" @click="go('#studio')">
            Studio 3D
          </button>
          <a
            class="btn btn-secondary"
            href="https://github.com/ElieOko"
            target="_blank"
            rel="noopener"
          >
            <i class="fab fa-github"></i>
            GitHub
          </a>
        </div>
      </article>

      <aside class="hero-stage reveal reveal-delay-2" aria-label="Portrait 3D d'Elie Oko">
        <PortraitStage />
      </aside>
    </div>
  </section>
</template>

<script setup lang="ts">
import PortraitStage from '@/components/three/PortraitStage.vue'

const go = (id: string) => {
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 7.5rem 0 3.5rem;
  overflow: hidden;
}

.hero-grid {
  position: absolute;
  inset: 0;
  z-index: 0;
  background-image:
    linear-gradient(rgba(212, 160, 86, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(212, 160, 86, 0.05) 1px, transparent 1px);
  background-size: 72px 72px;
  mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, #000 20%, transparent 75%);
  opacity: 0.7;
}

.hero-shell {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(300px, 0.95fr);
  gap: clamp(1.5rem, 5vw, 3.5rem);
  align-items: center;
}

.hero-copy {
  max-width: 40rem;
}

.hero-brand {
  font-size: clamp(3.4rem, 9vw, 7rem);
  margin-bottom: 0.35rem;
  color: var(--ink);
  letter-spacing: -0.06em;
}

.hero-role {
  font-family: var(--font-display);
  font-size: clamp(1.15rem, 2.4vw, 1.55rem);
  font-weight: 650;
  color: var(--accent);
  letter-spacing: -0.03em;
  margin-bottom: 1.25rem;
  line-height: 1.3;
}

.hero-tagline {
  max-width: 38rem;
  font-size: clamp(1.05rem, 2vw, 1.18rem);
  line-height: 1.62;
  color: var(--ink-soft);
  margin-bottom: 1.7rem;
}

.hero-meta {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  margin: 0 0 2rem;
}

.hero-meta div {
  border-top: 1px solid var(--line-strong);
  padding-top: 0.8rem;
}

.hero-meta dt {
  color: var(--accent);
  font-size: 0.74rem;
  font-weight: 650;
  letter-spacing: 0.14em;
  margin-bottom: 0.28rem;
  text-transform: uppercase;
}

.hero-meta dd {
  color: var(--ink);
  font-size: 0.98rem;
  line-height: 1.45;
  margin: 0;
}

.hero-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

@media (max-width: 960px) {
  .hero {
    min-height: auto;
    padding: 6.5rem 0 2.5rem;
  }

  .hero-shell {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .hero-stage {
    order: -1;
  }

  .hero-meta {
    grid-template-columns: 1fr;
  }
}
</style>
