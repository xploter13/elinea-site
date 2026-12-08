<script setup lang="ts">
import InstitutionalPage from '~/components/institutional/InstitutionalPage.vue'
import { whatsappContactUrl } from '~/data/contact'
import { MarketingTextButton } from '@elinea/ui/marketing'

const whatsapp = whatsappContactUrl('Olá! Gostaria de saber mais sobre o ecossistema Elínea.')
const { hubUrl } = useRuntimeConfig().public
</script>

<template>
  <InstitutionalPage
    title="Contato"
    heading="Fale com a Elínea."
    description="Converse com a nossa equipe sobre as soluções disponíveis ou tire dúvidas sobre o ecossistema."
  >
    <section class="institutional-band institutional-band--green" aria-labelledby="canais-titulo">
      <div class="site-container institutional-split">
        <h2 id="canais-titulo" class="site-title">Canais de atendimento</h2>
        <div class="institutional-rows">
          <article>
            <h3>WhatsApp comercial</h3>
            <p>Converse sobre o que sua empresa precisa e conheça as opções do E-commerce.</p>
            <MarketingTextButton class="institutional-link" :href="whatsapp">Conversar pelo WhatsApp</MarketingTextButton>
          </article>
          <article>
            <h3>E-mail</h3>
            <p>Envie dúvidas institucionais, propostas de parceria ou perguntas sobre as soluções.</p>
            <MarketingTextButton class="institutional-link" href="mailto:contato@elinea.com.br">contato@elinea.com.br</MarketingTextButton>
          </article>
          <article>
            <h3>Já é cliente?</h3>
            <p>Consulte o guia de domínios para configurar o endereço da sua loja.</p>
            <div class="institutional-actions">
              <MarketingTextButton href="/documentacao">Consultar a documentação</MarketingTextButton>
              <MarketingTextButton v-if="hubUrl" :href="hubUrl">Acessar a área do cliente</MarketingTextButton>
            </div>
          </article>
        </div>
      </div>
    </section>
  </InstitutionalPage>
</template>
