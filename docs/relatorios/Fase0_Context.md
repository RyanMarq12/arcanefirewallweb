# Relatório de Contexto - Fase 0: Configuração Inicial

Este relatório documenta as bases e o progresso da Fase 0 da plataforma **Arcane Firewall Web** para manter o alinhamento arquitetural do projeto.

---

### Etapa 0: Setup da Infraestrutura e Desacoplamento
- **Data:** 2026-05-17
- **Ações:** 
  - Inicialização do repositório Git local e conexão com o controle remoto `https://github.com/RyanMarq12/arcanefirewallweb.git`.
  - Setup do scaffold com Vite 6 + TypeScript (`vanilla-ts`).
  - Instalação e integração do **PixiJS (v8)** e **Tailwind CSS v4** (utilizando o plugin `@tailwindcss/vite`).
  - Habilitação de regras estritas adicionais do compilador no `tsconfig.json` (`strictPropertyInitialization`, `noImplicitAny`, `strictNullChecks`).
  - Criação do barramento de comunicação centralizado e tipado [EventBus.ts](file:///d:/Projetos%20IA/ArcaneFirewallWeb/src/utils/EventBus.ts).
  - Implementação da classe [Renderer.ts](file:///d:/Projetos%20IA/ArcaneFirewallWeb/src/graphics/Renderer.ts) para gerenciamento gráfico e renderização de células grid via *dirty flags*.
  - Implementação da classe [UIManager.ts](file:///d:/Projetos%20IA/ArcaneFirewallWeb/src/ui/UIManager.ts) com HUD DOM completo e IDE de visualização de blocos condicionais de software e hardware.
  - Adaptação dos entrypoints [main.ts](file:///d:/Projetos%20IA/ArcaneFirewallWeb/src/main.ts) e [index.html](file:///d:/Projetos%20IA/ArcaneFirewallWeb/index.html) para acoplar os sistemas reativos.
- **Decisões Técnicas & Desvios:** 
  - **Evitar perda de arquivos docs/ e .agents:** Criamos o scaffold do Vite em um subdiretório temporário (`_temp_vite`) e depois movemos os arquivos cruciais para o diretório raiz. Isso garantiu que os arquivos pré-existentes de regras de negócios e GDD não fossem excluídos por processos interativos de overwrite.
  - **Imports Ordenados no CSS:** Reordenamos as diretivas em [src/style.css](file:///d:/Projetos%20IA/ArcaneFirewallWeb/src/style.css) colocando `@import url` do Google Fonts antes do `@import "tailwindcss"`. A inversão gerava avisos durante a compilação do Tailwind v4 porque regras de importação CSS nativas exigem precedência sobre folhas estilizadas compiladas.
  - **Correção de payload SelectTower:** O payload do evento `SelectTower` em [src/utils/EventBus.ts](file:///d:/Projetos%20IA/ArcaneFirewallWeb/src/utils/EventBus.ts) foi definido com a assinatura `{ towerId: string | null }`. Corrigimos as chamadas do emit em [src/graphics/Renderer.ts](file:///d:/Projetos%20IA/ArcaneFirewallWeb/src/graphics/Renderer.ts) e [src/ui/UIManager.ts](file:///d:/Projetos%20IA/ArcaneFirewallWeb/src/ui/UIManager.ts) que anteriormente passavam `null` diretamente, causando erros de compilação TS.
  - **Tipagem Interna do EventBus:** O mapa privado de listeners do `EventBus` foi tipado como `private listeners: { [key: string]: any[] } = {}` para evitar complexidade e falhas de inferência com indexação genérica indexada em tempo de compilação TypeScript, enquanto a assinatura externa pública das funções `on`, `off` e `emit` permaneceu perfeitamente tipada e segura.
- **Estado Técnico:** 
  - **Branch:** `main` (inicializada)
  - **Dependências chaves:** `pixi.js@^8.0.0`, `tailwindcss@^4.0.0`, `@tailwindcss/vite@^4.0.0`, `typescript@~6.0.2`
