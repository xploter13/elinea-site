# Contexto do projeto

Antes de alterar layout, conteúdo comercial, identidade visual, imagens ou animações, leia [CONTEXTO-VISUAL.md](CONTEXTO-VISUAL.md). Ele registra a direção visual acordada com o usuário, as alternativas rejeitadas e os cuidados de implementação.

Use esse documento como referência para manter consistência entre sessões. Novas instruções explícitas do usuário prevalecem. Atualize o contexto quando uma nova decisão visual for aprovada; não registre propostas ou detalhes não verificados como aprovações.

## Governança do ecossistema Elínea

Leia `../elinea-deploy/docs/ecosystem/README.md`, `migration-plan.md` e `progress.md` no mesmo diretório antes de executar uma fase. O workspace é multirepo; não criar monorepo.

- UI First: componente genérico no Elínea UI; preservar os contextos e a referência visual do Admin.
- SDK First: HTTP, contratos e tipos reutilizáveis no Elínea SDK; manter UI e SDK independentes.
- Dados e regras no domínio proprietário, sem acesso direto a bancos de outros produtos. APIs validam tenant e permissões.
- Não duplicar recursos compartilhados, criar dependências circulares ou exigir outro produto para operar. Novos produtos usam a fundação existente.
- Preservar compatibilidade ou documentar migração/versionamento; cada aplicação tem publicação independente.
- Não sobrescrever mudanças locais, destruir dados, renomear remotos ou modificar produção. Registrar checks reais e pendências por fase.

Website do ecossistema. Leia CONTEXTO-VISUAL.md antes de mudanças visuais/conteúdo. Preservar identidade, contratação, termos, apresentação/PDF, políticas e SEO. Rotas de e-commerce migrarão com 301 reais da hospedagem estática. Não vender AI/Marketing como prontos sem implementação. Build: npm run build; produção exige API HTTPS pública.


## Branches e ambientes

- `master`: código da produção; promoção de versão deve ser deliberada.
- `develop`: desenvolvimento integrado e homologação; publicar aqui o trabalho em andamento.
- Não promover alterações incompletas para `master` nem executar deploy ao sincronizar o GitHub.
- Preservar branches legadas e histórico; não usar force push para adequar a nomenclatura.
