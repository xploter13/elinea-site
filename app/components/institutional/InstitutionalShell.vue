<script setup lang="ts">
defineProps<{ darkHero?: boolean }>()
</script>

<template>
  <div class="page-shell institutional-site">
    <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <SiteHeader :light="!darkHero" />
    <main id="conteudo" tabindex="-1">
      <slot />
    </main>
    <SiteFooter institutional />
  </div>
</template>

<style>
.institutional-site {
  --elinea-marketing-button-primary: #067e51;
  --elinea-marketing-button-primary-hover: #066a46;
}

.institutional-site .site-label {
  color: #076947;
}

.institutional-site .chapter--dark .site-label {
  color: var(--green-bright);
}

.institutional-site .institutional-band {
  padding-block: var(--section-space);
}

.institutional-site .institutional-band--muted {
  background: var(--warm-white);
}

.institutional-site .institutional-band--green {
  background: var(--green-light);
}

.institutional-site .institutional-split {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(2rem, 6vw, 7rem);
  align-items: center;
}

.institutional-site .institutional-rows {
  margin: 0;
  padding: 0;
  list-style: none;
}

.institutional-site .institutional-rows > * {
  padding-block: 1.35rem;
  border-top: 1px solid var(--line);
}

.institutional-site .institutional-rows > :last-child {
  border-bottom: 1px solid var(--line);
}

.institutional-site .institutional-rows h3 {
  font-size: clamp(1.15rem, 2vw, 1.45rem);
  line-height: 1.25;
  letter-spacing: -.025em;
}

.institutional-site .institutional-rows p {
  max-width: 55ch;
  margin-top: .5rem;
  color: var(--muted);
  line-height: 1.65;
}

.institutional-site .institutional-photo {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: var(--radius);
}

.institutional-site .institutional-link {
  margin-top: 1.25rem;
}

.institutional-site .institutional-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .75rem 1.5rem;
  margin-top: 1.75rem;
}

.institutional-site .desktop-nav a[aria-current="page"] {
  text-decoration: underline;
  text-underline-offset: .4em;
}

.institutional-site :is(.hero-home, .final-cta, .chapter--dark) a:focus-visible,
.institutional-site .premium-header:not(.is-light, .is-scrolled) :is(a, button):focus-visible {
  outline-color: var(--green-bright);
}

@media (max-width: 767px) {
  .institutional-site .institutional-split {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
