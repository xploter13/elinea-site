<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { MarketingTextButton } from '@elinea/ui/marketing'

interface ClosingQuestion {
  id: string
  question: string
  answer: string
}

const sectionRoot = ref<HTMLElement | null>(null)
useHomeEditorialMotion(sectionRoot)

const questions: ClosingQuestion[] = [
  {
    id: 'prazo',
    question: 'Em quanto tempo minha loja pode ir ao ar?',
    answer: 'O prazo depende do tamanho do catálogo e das integrações escolhidas. Para operações enxutas com autonomia, a estrutura inicial fica pronta rapidamente; em projetos com implantação guiada ou migração, o cronograma é alinhado antes do início.',
  },
  {
    id: 'migracao',
    question: 'Posso migrar uma loja que já opera em outra plataforma?',
    answer: 'Sim. Avaliamos produtos, clientes, pedidos, domínio e redirecionamentos antes da execução para preservar o histórico e proteger o posicionamento orgânico durante a transição.',
  },
  {
    id: 'modalidade',
    question: 'Qual a diferença entre contratar com autonomia e com especialista?',
    answer: 'Na contratação com autonomia, você escolhe o plano online e conduz a configuração no seu ritmo com apoio do suporte. Com especialista, nossa equipe acompanha a estruturação inicial, valida integrações e orienta a entrada no ar.',
  },
  {
    id: 'pagamentos-frete',
    question: 'Quais meios de pagamento e entrega posso usar na loja?',
    answer: 'A plataforma trabalha com Pix, cartão e gateways integrados ao fluxo de pedidos, além de regras de frete e conexão com serviços logísticos configurados de acordo com o plano e o escopo do projeto.',
  },
  {
    id: 'escala',
    question: 'Se minha operação crescer, preciso trocar de plataforma?',
    answer: 'Não. Você começa com a estrutura compatível com o momento atual da empresa e pode evoluir de plano, ativar novas integrações e incorporar recursos do ecossistema Elínea sem reconstruir a loja.',
  },
]

const openId = ref<string | null>(questions[0]?.id ?? null)

function toggleQuestion(id: string) {
  openId.value = openId.value === id ? null : id
}
</script>

<template>
  <section id="duvidas" ref="sectionRoot" class="ecom-closing-faq" aria-labelledby="duvidas-titulo">
    <div class="site-container ecom-closing-faq__container">
      <div class="ecom-closing-faq__layout">
        <div class="ecom-closing-faq__intro" data-editorial-reveal>
          <h2 id="duvidas-titulo" class="ecom-closing-faq__title">
            Ainda ficou com alguma dúvida?
          </h2>
          <p class="ecom-closing-faq__copy">
            Você não precisa decidir tudo sozinho. Confira respostas diretas sobre como começar sua loja ou converse com nossa equipe.
          </p>

          <div class="ecom-closing-faq__support">
            <h3>Prefere conversar sobre o seu cenário?</h3>
            <p>Ajudamos a avaliar catálogo, migração e integrações antes de você dar o próximo passo.</p>
            <div class="ecom-closing-faq__links">
              <MarketingTextButton href="/contato">
                Falar com a equipe
              </MarketingTextButton>
              <MarketingTextButton href="/e-commerce/recursos">
                Ver todos os recursos
              </MarketingTextButton>
            </div>
          </div>
        </div>

        <div class="ecom-closing-faq__list" data-editorial-stagger>
          <article
            v-for="item in questions"
            :key="item.id"
            class="ecom-closing-faq__item"
            :class="{ 'is-open': openId === item.id }"
          >
            <h3 class="ecom-closing-faq__heading">
              <button
                :id="`faq-btn-${item.id}`"
                type="button"
                class="ecom-closing-faq__trigger"
                :aria-expanded="openId === item.id"
                :aria-controls="`faq-panel-${item.id}`"
                @click="toggleQuestion(item.id)"
              >
                <span>{{ item.question }}</span>
                <span class="ecom-closing-faq__icon" aria-hidden="true">
                  <Plus :size="18" :stroke-width="2" />
                </span>
              </button>
            </h3>
            <div
              :id="`faq-panel-${item.id}`"
              class="ecom-closing-faq__panel"
              role="region"
              :aria-labelledby="`faq-btn-${item.id}`"
            >
              <div class="ecom-closing-faq__panel-inner">
                <p>{{ item.answer }}</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ecom-closing-faq {
  --faq-heading: clamp(2rem, 3.65vw, 3.35rem);
  --faq-body: 1.0625rem;
  --faq-sm: 0.875rem;
  padding-block: clamp(5rem, 9vw, 8.5rem);
  background: var(--warm-white);
}

.ecom-closing-faq__container {
  max-width: 1280px;
}

.ecom-closing-faq__layout {
  display: grid;
  gap: clamp(2.5rem, 5.5vw, 5.5rem);
  align-items: start;
}

.ecom-closing-faq__title {
  max-width: 14ch;
  color: var(--ink);
  font-size: var(--faq-heading);
  font-weight: 700;
  line-height: 1.04;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.ecom-closing-faq__copy {
  max-width: 40ch;
  margin-top: 1.25rem;
  color: var(--muted);
  font-size: var(--faq-body);
  line-height: 1.62;
  text-wrap: pretty;
}

.ecom-closing-faq__support {
  max-width: 26rem;
  margin-top: 2rem;
  padding: 1.5rem 1.65rem;
  border-radius: 16px;
  background: var(--paper);
}

.ecom-closing-faq__support h3 {
  color: var(--ink);
  font-size: var(--faq-body);
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.015em;
}

.ecom-closing-faq__support p {
  margin-top: 0.5rem;
  color: var(--muted);
  font-size: var(--faq-sm);
  line-height: 1.58;
}

.ecom-closing-faq__links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem 1.5rem;
  margin-top: 1.25rem;
}

.ecom-closing-faq__list {
  display: grid;
  gap: 0.75rem;
}

.ecom-closing-faq__item {
  border-radius: 14px;
  background: rgba(15, 31, 26, 0.032);
  transition: background-color 0.22s ease, box-shadow 0.22s ease;
}

.ecom-closing-faq__item:hover {
  background: rgba(255, 255, 255, 0.85);
}

.ecom-closing-faq__item.is-open {
  background: #ffffff;
  box-shadow: 0 12px 28px -22px rgba(10, 21, 18, 0.28);
}

.ecom-closing-faq__heading {
  margin: 0;
}

.ecom-closing-faq__trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  width: 100%;
  padding: 1.35rem 1.5rem;
  border: 0;
  border-radius: 14px;
  background: transparent;
  color: var(--ink);
  font: inherit;
  font-size: var(--faq-body);
  font-weight: 600;
  line-height: 1.38;
  letter-spacing: -0.015em;
  text-align: left;
  cursor: pointer;
}

.ecom-closing-faq__trigger:focus-visible {
  outline: 2px solid #067e51;
  outline-offset: 2px;
}

.ecom-closing-faq__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: 8px;
  background: rgba(6, 126, 81, 0.09);
  color: #067e51;
  flex: none;
  transition: background-color 0.22s ease, color 0.22s ease, transform 0.22s ease;
}

.ecom-closing-faq__item.is-open .ecom-closing-faq__icon {
  background: #067e51;
  color: #ffffff;
  transform: rotate(45deg);
}

.ecom-closing-faq__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.26s ease;
}

.ecom-closing-faq__item.is-open .ecom-closing-faq__panel {
  grid-template-rows: 1fr;
}

.ecom-closing-faq__panel-inner {
  overflow: hidden;
}

.ecom-closing-faq__panel-inner p {
  padding: 0 1.5rem 1.45rem;
  color: var(--muted);
  font-size: var(--faq-sm);
  line-height: 1.65;
  max-width: 62ch;
}

@media (min-width: 960px) {
  .ecom-closing-faq__layout {
    grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
    gap: clamp(3rem, 6vw, 6rem);
  }

  .ecom-closing-faq__intro {
    position: sticky;
    top: 7.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ecom-closing-faq__item,
  .ecom-closing-faq__icon,
  .ecom-closing-faq__panel {
    transition: none;
  }
}
</style>
