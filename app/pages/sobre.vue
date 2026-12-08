<script setup lang="ts">
import InstitutionalPage from '~/components/institutional/InstitutionalPage.vue'
import EcosystemVisionSection from '~/components/home/EcosystemVisionSection.vue'
import { MarketingTextButton } from '@elinea/ui/marketing'
</script>

<template>
  <InstitutionalPage
    title="Sobre a Elínea"
    heading="Soluções digitais para negócios reais."
    description="A Elínea é um ecossistema de produtos digitais desenvolvido pela Gênios Mídia para ajudar empresas a vender e organizar sua operação."
  >
    <section class="institutional-band institutional-band--green" aria-labelledby="proposito-titulo">
      <div class="site-container institutional-split">
        <h2 id="proposito-titulo" class="site-title">Nosso propósito</h2>
        <div>
          <p class="site-copy">Queremos que cada empresa possa adotar tecnologia por etapas. O E-commerce é o primeiro produto disponível e oferece a estrutura para criar uma loja online e cuidar dos pedidos.</p>
          <p class="site-copy">A Gênios Mídia desenvolve a base que sustenta os produtos da Elínea, incluindo a área do cliente para as empresas que usam soluções vinculadas.</p>
          <MarketingTextButton class="institutional-link" href="/contato">Falar com a Elínea</MarketingTextButton>
        </div>
      </div>
    </section>
    <EcosystemVisionSection about-page />
  </InstitutionalPage>
</template>
