<script setup lang="ts">
import productPhoto from '~/assets/images/elinea-platform-hero-documental.webp'
import InstitutionalPage from '~/components/institutional/InstitutionalPage.vue'
import { MarketingButton, MarketingTextButton } from '@elinea/ui/marketing'
import { ArrowRight } from '@lucide/vue'
</script>

<template>
  <InstitutionalPage
    title="Soluções"
    heading="Produtos para a rotina da sua empresa."
    description="Conheça os produtos disponíveis no ecossistema Elínea e encontre uma solução para o que seu negócio precisa hoje."
  >
    <section class="institutional-band institutional-band--green" aria-labelledby="ecommerce-titulo">
      <div class="site-container institutional-split">
        <div>
          <p class="site-label">Disponível para contratação</p>
          <h2 id="ecommerce-titulo" class="site-title">Elínea E-commerce</h2>
          <p class="site-copy">Crie uma loja online com a identidade da sua marca. Organize produtos e estoque, acompanhe pedidos e gerencie pagamentos no painel da loja.</p>
          <div class="institutional-actions">
            <MarketingButton variant="primary" href="/e-commerce">
              Conhecer o E-commerce
              <template #icon><ArrowRight :size="18" aria-hidden="true" /></template>
            </MarketingButton>
            <MarketingTextButton href="/contato">Tirar dúvidas</MarketingTextButton>
          </div>
        </div>
        <img class="institutional-photo" :src="productPhoto" alt="" loading="lazy">
      </div>
    </section>
  </InstitutionalPage>
</template>
