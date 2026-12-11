<template>
  <section id="about" class="about">
    <div class="banner">
      <img :src="studioUrl" alt="Elie Oko dans un studio 3D, casque et postes de travail" />
      <div class="banner-shade"></div>
    </div>

    <div class="container about-body">
      <div class="portrait">
        <img :src="headshotUrl" alt="Portrait professionnel d'Elie Oko" />
      </div>
      <div class="bio">
        <p class="section-eyebrow">Profil</p>
        <h2>Des produits en production, une exigence de studio.</h2>
        <p>
          Je suis Elie Oko, ingénieur logiciel basé à Kinshasa. Je construis des
          applications web, mobiles et des backends utilisés au quotidien —
          messagerie, immobilier, plateformes organisationnelles et systèmes métier.
        </p>
        <p>
          Mon travail relie architecture, livraison et qualité produit. J’approfondis
          actuellement le cloud natif, la cybersécurité et la conformité pour des
          systèmes plus durables.
        </p>
        <ul class="facts">
          <li>
            <strong>04</strong>
            <span>Produits en production</span>
          </li>
          <li>
            <strong>RDC</strong>
            <span>Basé à Kinshasa</span>
          </li>
          <li>
            <strong>3D</strong>
            <span>Identité visuelle studio</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import studioUrl from '@/assets/images/renders/elie-studio-3d.jpg'
import headshotUrl from '@/assets/images/renders/elie-headshot.jpg'
</script>

<style scoped>
.about {
  padding-bottom: 5rem;
}

.banner {
  position: relative;
  min-height: min(48vh, 420px);
  overflow: hidden;
}

.banner img {
  width: 100%;
  height: min(48vh, 420px);
  object-fit: cover;
  object-position: center 22%;
  filter: saturate(0.92) contrast(1.05);
}

.banner-shade {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(11, 10, 9, 0.2) 0%, rgba(11, 10, 9, 0.15) 55%, var(--paper) 100%);
}

.about-body {
  display: grid;
  grid-template-columns: minmax(180px, 280px) 1fr;
  gap: clamp(1.8rem, 5vw, 4rem);
  align-items: start;
  margin-top: -5.2rem;
  position: relative;
  z-index: 2;
}

.bio {
  padding-top: 5.6rem;
}

.portrait {
  border: 1px solid var(--line-strong);
  background: var(--surface);
  padding: 0.45rem;
  box-shadow: var(--shadow);
}

.portrait img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}

.bio h2 {
  font-size: clamp(1.6rem, 3.4vw, 2.4rem);
  max-width: 18ch;
  margin-bottom: 1.1rem;
}

.bio p {
  font-size: 1.08rem;
  line-height: 1.7;
  color: var(--ink-soft);
  margin-bottom: 1.1rem;
}

.facts {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 1.4rem;
  border-top: 1px solid var(--line);
}

.facts li {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.facts strong {
  font-family: var(--font-display);
  font-size: 1.7rem;
  color: var(--accent);
  letter-spacing: -0.05em;
}

.facts span {
  font-size: 0.85rem;
  color: var(--muted);
}

@media (max-width: 760px) {
  .about-body {
    grid-template-columns: 1fr;
    margin-top: -2rem;
  }

  .bio {
    padding-top: 0.35rem;
  }

  .portrait {
    max-width: 220px;
  }

  .facts {
    grid-template-columns: 1fr;
  }
}
</style>
