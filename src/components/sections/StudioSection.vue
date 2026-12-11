<template>
  <section id="studio" class="section studio">
    <div class="container editorial-grid">
      <aside class="section-aside">
        <span class="section-number">01</span>
        <p class="section-eyebrow">Studio 3D</p>
        <p>
          Portraits et environnements générés à partir de photos personnelles,
          traités comme des pièces de studio — éclairage cinématique, matières
          et cadrage professionnel.
        </p>
      </aside>

      <div>
        <header class="studio-header">
          <h2 class="section-title">Rendus de présentation</h2>
          <p class="section-lead">
            Une identité visuelle cohérente pour le portfolio : portrait studio,
            buste 3D, headshot corporate et scène d’atelier.
          </p>
        </header>

        <div class="studio-grid">
          <TiltCard
            class="span-tall"
            :src="heroUrl"
            alt="Portrait studio 3D d'Elie Oko, pull charcoal et chemise marine"
            title="Portrait studio"
            caption="Éclairage cinématique, 85 mm, fond charcoal."
            badge="Hero 3D"
          />
          <TiltCard
            :src="bustUrl"
            alt="Buste 3D d'Elie Oko, veste technique et anneaux dorés"
            title="Buste cinématique"
            caption="Look Unreal / Octane, anneaux métalliques."
            badge="Character"
          />
          <TiltCard
            :src="headshotUrl"
            alt="Headshot professionnel d'Elie Oko en polo marine"
            title="Headshot"
            caption="Portrait corporate, fond neutre, lumière douce."
            badge="Studio"
          />
          <TiltCard
            class="span-wide"
            :src="studioUrl"
            alt="Elie Oko au poste de travail 3D avec casque blanc"
            title="Atelier"
            caption="Environnement de travail, lumière volumétrique, dual monitors."
            badge="Environment"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import TiltCard from '@/components/ui/TiltCard.vue'
import heroUrl from '@/assets/images/renders/elie-hero-3d.jpg'
import bustUrl from '@/assets/images/renders/elie-bust-3d.jpg'
import headshotUrl from '@/assets/images/renders/elie-headshot.jpg'
import studioUrl from '@/assets/images/renders/elie-studio-3d.jpg'
</script>

<style scoped>
.studio {
  background:
    radial-gradient(ellipse 50% 40% at 80% 0%, rgba(212, 160, 86, 0.08), transparent 55%),
    var(--paper-alt);
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.studio-header {
  margin-bottom: 2.2rem;
  max-width: 46rem;
}

.studio-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.studio-grid :deep(.media) {
  aspect-ratio: 1 / 1;
}

.span-wide {
  grid-column: 1 / -1;
}

.span-wide :deep(.media) {
  aspect-ratio: 16 / 9;
}

@media (max-width: 800px) {
  .studio-grid,
  .span-wide {
    grid-column: auto;
  }

  .studio-grid {
    grid-template-columns: 1fr;
  }
}
</style>
