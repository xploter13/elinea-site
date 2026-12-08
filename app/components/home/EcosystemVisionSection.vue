<script setup lang="ts">
import merchantPhoto from '~/assets/images/elinea-merchant-operation.webp'
import { MarketingTextButton } from '@elinea/ui/marketing'

defineProps<{ aboutPage?: boolean }>()
</script>

<template>
  <section v-if="aboutPage" id="nossa-visao" class="institutional-band" aria-labelledby="visao-titulo">
    <div class="site-container institutional-split">
      <div>
        <p class="site-label">Nossa visão</p>
        <h2 id="visao-titulo" class="site-title">Tecnologia que acompanha quem empreende.</h2>
        <p class="site-copy">Queremos resolver mais etapas da rotina de quem empreende. A Elínea AI, voltada à pesquisa e à prospecção comercial, é uma das frentes em desenvolvimento.</p>
      </div>
      <img class="institutional-photo" :src="merchantPhoto" alt="Sapateiro em sua oficina, com um sapato nas mãos" width="2400" height="1602" loading="lazy">
    </div>
  </section>
  <section v-else id="nossa-visao" class="home-section" aria-labelledby="visao-titulo">
    <div class="site-container home-section__container">
      <div class="vision-note">
        <p class="home-section__label">Nossa visão</p>
        <h2 id="visao-titulo" class="home-section__title">Além da loja online</h2>
        <p class="vision-note__lede">Começamos pelas vendas online. O próximo passo é apoiar as equipes que precisam encontrar e abordar novos clientes.</p>
        <div class="vision-note__project">
          <h3>Elínea AI <span>Em desenvolvimento</span></h3>
          <p>Uma solução para pesquisar empresas, qualificar oportunidades e preparar abordagens para revisão da equipe comercial.</p>
        </div>
        <MarketingTextButton class="vision-note__link" href="/sobre">Saiba mais sobre a Elínea</MarketingTextButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
.vision-note {
  max-width: 47rem;
  margin-inline: auto;
}

.vision-note .home-section__title { text-wrap: pretty; }

.vision-note__lede {
  max-width: 56ch;
  margin-top: 1.25rem;
  color: var(--ink-2);
  font-size: clamp(1.0625rem, 1.6vw, 1.25rem);
  line-height: 1.65;
}

.vision-note__project {
  margin-top: 2rem;
}

.vision-note__project h3 {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: .35rem .75rem;
  font-size: 1.125rem;
}

.vision-note__project h3 span { color: #076947; font-size: .8125rem; }
.vision-note__project p { max-width: 48ch; margin-top: .5rem; color: var(--muted); line-height: 1.55; }
.vision-note__link { margin-top: 1.25rem; }
</style>
