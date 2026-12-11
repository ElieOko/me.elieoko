<template>
  <footer class="footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <span class="mark">EO</span>
        <div>
          <strong>Elie Oko</strong>
          <p>Ingénieur logiciel — Kinshasa</p>
        </div>
      </div>

      <nav class="footer-nav">
        <a href="#home">Accueil</a>
        <a href="#about">Profil</a>
        <a href="#studio">Studio</a>
        <a href="#projects">Projets</a>
        <a href="#veille">Veille</a>
        <a href="#contact">Contact</a>
      </nav>

      <div class="footer-social">
        <a href="https://github.com/ElieOko" target="_blank" rel="noopener" aria-label="GitHub">
          <i class="fab fa-github"></i>
        </a>
        <a href="mailto:elieoko100@gmail.com" aria-label="Email">
          <i class="fas fa-envelope"></i>
        </a>
      </div>
    </div>
    <div class="container footer-copy">
      <p>&copy; {{ year }} Elie Oko. Tous droits réservés.</p>
    </div>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  background: #080706;
  color: rgba(244, 238, 228, 0.62);
  padding: 3.4rem 0 1.6rem;
  margin-top: auto;
  border-top: 1px solid var(--line);
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  flex-wrap: wrap;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--line);
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.mark {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border: 1px solid var(--line-strong);
  color: var(--accent);
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 0.78rem;
}

.footer-brand strong {
  display: block;
  color: var(--ink);
  font-family: var(--font-display);
  font-size: 1.08rem;
  letter-spacing: -0.04em;
}

.footer-brand p {
  margin: 0;
  font-size: 0.85rem;
  color: var(--muted);
}

.footer-nav {
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.footer-nav a {
  color: var(--muted);
  font-size: 0.9rem;
  font-weight: 500;
}

.footer-nav a:hover {
  color: var(--ink);
}

.footer-social {
  display: flex;
  gap: 0.65rem;
}

.footer-social a {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border: 1px solid var(--line);
  color: var(--ink);
  font-size: 1.1rem;
  transition: border-color 0.2s var(--ease), color 0.2s var(--ease);
}

.footer-social a:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.footer-copy {
  padding-top: 1.25rem;
}

.footer-copy p {
  margin: 0;
  font-size: 0.85rem;
  color: rgba(244, 238, 228, 0.38);
}

@media (max-width: 640px) {
  .footer-inner {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
