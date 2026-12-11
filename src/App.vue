<script setup lang="ts">
import { RouterView } from 'vue-router'
import NavigationBar from '@/components/layout/NavigationBar.vue'
import FooterSection from '@/components/layout/FooterSection.vue'
import { useSeo } from '@/composables/useSeo'

useSeo()
</script>

<template>
  <div class="app-shell">
    <a class="skip-link" href="#home">Aller au contenu</a>
    <NavigationBar />
    <RouterView />
    <FooterSection />
  </div>
</template>

<style>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.skip-link {
  position: absolute;
  left: 1rem;
  top: -4rem;
  z-index: 200;
  background: var(--accent);
  color: #16120d;
  padding: 0.6rem 1rem;
  font-weight: 650;
}

.skip-link:focus {
  top: 0.75rem;
}
</style>
