<script setup lang="ts">
import InstitutionalPage from '~/components/institutional/InstitutionalPage.vue'
import { MarketingTextButton } from '@elinea/ui/marketing'

const { hubUrl } = useRuntimeConfig().public
</script>

<template>
  <InstitutionalPage
    title="Nosso ecossistema"
    heading="Produtos independentes. Uma base compartilhada."
    description="A Elínea reúne soluções digitais que sua empresa pode usar separadamente e conectar conforme a operação evolui."
  >
    <section class="institutional-band institutional-band--green" aria-labelledby="como-funciona">
      <div class="site-container institutional-split">
        <div>
          <h2 id="como-funciona" class="site-title">Como funciona</h2>
          <p class="site-copy">Você decide por onde começar. Cada solução tem seu próprio ambiente de trabalho e atende a uma necessidade da empresa.</p>
          <MarketingTextButton class="institutional-link" href="/solucoes">Ver soluções disponíveis</MarketingTextButton>
        </div>
        <div class="institutional-rows">
          <article>
            <h3>Produtos com operação própria</h3>
            <p>Você pode começar pelo E-commerce, configurar sua loja e gerenciar as vendas no painel do produto.</p>
          </article>
          <article>
            <h3>Elínea Hub</h3>
            <p>A área do cliente reúne o acesso às soluções vinculadas à sua empresa e permite organizar os membros da equipe.</p>
            <MarketingTextButton v-if="hubUrl" class="institutional-link" :href="hubUrl">Acessar a área do cliente</MarketingTextButton>
          </article>
          <article>
            <h3>Integrações opcionais</h3>
            <p>Use as conexões disponíveis quando elas forem úteis. Cada produto mantém suas regras e permissões.</p>
          </article>
        </div>
      </div>
    </section>
  </InstitutionalPage>
</template>
