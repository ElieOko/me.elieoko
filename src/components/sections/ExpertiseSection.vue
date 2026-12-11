<template>
  <section id="expertise" class="section expertise">
    <div class="container editorial-grid">
      <aside class="section-aside">
        <span class="section-number">02</span>
        <p class="section-eyebrow">Compétences</p>
        <p>
          Les domaines que je pratique au quotidien et ceux que j’approfondis
          pour construire des systèmes plus durables.
        </p>
      </aside>

      <div class="expertise-content">
        <header class="expertise-header">
          <h2 class="section-title">Ce que je construis</h2>
          <p class="section-lead">
            Développement, déploiement et opérations — avec une montée en
            compétences active vers le cloud et la cybersécurité.
          </p>
        </header>

        <div class="expertise-grid">
          <div v-for="item in areas" :key="item.title" class="expertise-item">
            <div class="expertise-icon" aria-hidden="true">
              <i :class="item.icon"></i>
            </div>
            <div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.description }}</p>
              <ul>
                <li v-for="tech in item.tech" :key="tech">{{ tech }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const areas = [
  {
    title: 'Backend & API',
    icon: 'fas fa-server',
    description:
      'APIs robustes, sécurité et intégrations pour des flux métier critiques.',
    tech: ['Spring Boot', 'Laravel', 'Node.js', 'Kotlin'],
  },
  {
    title: 'Web & applications mobiles',
    icon: 'fas fa-mobile-screen-button',
    description:
      'Interfaces claires et apps natives pour back-offices, SaaS et usage terrain.',
    tech: ['Vue 3', 'TypeScript', 'Jetpack Compose', 'KMP'],
  },
  {
    title: 'Déploiement & ops',
    icon: 'fas fa-cloud',
    description:
      'Mise en production sur Linux et IIS Windows : serveurs, reverse proxy, CI et supervision.',
    tech: ['Linux', 'IIS', 'Docker', 'Nginx'],
  },
  {
    title: 'Cloud & cybersécurité',
    icon: 'fas fa-shield-halved',
    description:
      'En reconversion : cloud natif, durcissement, conformité et bonnes pratiques de sécurité.',
    tech: ['Cloud', 'SOC / ISO', 'K8s', 'TryHackMe'],
  },
]
</script>

<style scoped>
.expertise {
  background: var(--paper-alt);
  border-top: 1px solid var(--line);
}

.expertise-header {
  margin-bottom: 2.7rem;
  max-width: 46rem;
}

.expertise-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.expertise-item {
  display: grid;
  grid-template-columns: 52px 1fr;
  gap: 1.1rem;
  padding: 1.4rem 1.3rem;
  background: var(--surface);
  border: 1px solid var(--line);
  min-height: 100%;
}

.expertise-icon {
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  border: 1px solid var(--line-strong);
  color: var(--accent);
  font-size: 1rem;
}

.expertise-item h3 {
  font-size: 1.18rem;
  margin-bottom: 0.5rem;
}

.expertise-item p {
  font-size: 0.95rem;
  margin-bottom: 1rem;
  line-height: 1.55;
}

.expertise-item ul {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.expertise-item li {
  font-size: 0.74rem;
  font-weight: 550;
  color: var(--ink-soft);
  border: 1px solid var(--line);
  padding: 0.22rem 0.5rem;
  border-radius: 999px;
}

@media (max-width: 700px) {
  .expertise-grid {
    grid-template-columns: 1fr;
  }

  .expertise-item {
    grid-template-columns: 1fr;
  }
}
</style>
