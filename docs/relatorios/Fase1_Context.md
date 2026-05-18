# Relatório de Contexto de Desenvolvimento: Fase 1 (Fundação)

Este documento registra cronologicamente as ações, decisões de arquitetura e o estado técnico detalhado da **Fase 1 (Fundação)** do **Arcane Firewall Web**, servindo como fonte de contexto otimizada para futuras sessões de IA.

---

### Etapa F1.1 - F1.3: Tabuleiro Lógico e Geração Procedural
- **Data:** 2026-05-18
- **Ações:**
  - **F1.1:** Criação da classe `GridManager.ts` encapsulando a matriz lógico-espacial pura de células, regras de restauração de terreno original e controle por **Dirty Flags**.
  - **F1.2:** Desenvolvimento do `MapGenerator.ts` contendo o algoritmo determinístico de **Autômatos Celulares** (4 iterações de suavização com limiar $\ge 5$), validação de caminhos **BFS** a partir de portais de spawn e distribuição reativa de veios de cristais.
  - **F1.3:** Refatoração do `Renderer.ts` (PixiJS) para atuar como exibição reativa, interceptando cliques físicos e mapeando-os para modificações na camada lógica.
- **Decisões Técnicas & Desvios:**
  - **Prevenção de Vazamento de Memória PixiJS:** Para contornar o acúmulo infinito de caminhos vetoriais em WebGL gerados por cliques repetidos no mesmo objeto `Graphics`, implementou-se o método `renderGridIfNeeded()`. Ele chama `.clear()` e redesenha de uma só vez as 300 células sempre que a flag `needsRedraw` está ativa. Redesenhar o grid de 20x15 leva menos de 0.1ms e consome zero memória dinâmica.
  - **Regra de Borda e Gates de Spawn:** Toda a borda extrema ($x=0$, $x=19$, $y=0$, $y=14$) é forçada como `BLOCKED` (muro intransponível), exceto nas coordenadas específicas de spawns de monstros (`(0,7)`, `(19,7)`, `(10,0)`), que atuam como portões abertos (`EMPTY`).
  - **Posicionamento de Recursos Pós-Validação:** Os 6 depósitos de cristal (`RESOURCE`) são distribuídos aleatoriamente nas células qualificadas como `EMPTY` **apenas após** a validação de rota BFS. Isso reduz o tempo de iteração do gerador procedural e garante que nenhum cristal seja gerado dentro de paredes naturais ou bloqueie caminhos.
- **Estado Técnico:**
  - **Compilação:** Workspace 100% livre de erros ou avisos de tipo no compilador com strict verbatimModuleSyntax ativo (certificado através de `npx tsc --noEmit`).
  - **Script de Teste:** Criado script de rascunho de consistência física e de determinismo em `scratch/testMapGen.ts`.

---

### Etapa F1.4 - F1.7: Ciclo de Vida do Jogo, Object Pool e Fixed Delta Loop
- **Data:** 2026-05-18
- **Ações:**
  - **F1.4:** Criação do `GameStateManager.ts` controlando a máquina de estados global (`EstadoJogo`), com monitoramento dinâmico de HP do Núcleo, timer de sobrevivência em segundos lógicos e reservas de recursos econômicos (Matéria, Ouro, Mana).
  - **F1.5:** Tipagem e registro de novos eventos reativos (`GameStateAlterado`, `NucleoDanoRecebido`, `RecursosAlterados`) no `EventBus.ts`.
  - **F1.6:** Desenvolvimento da infraestrutura genérica de pooling `ObjectPool.ts` com pré-alocação estática estrita para Inimigos, Projéteis, Partículas e Ícones de Status, eliminando instanciações dinâmicas repetitivas em combate denso.
  - **F1.7:** Construção da classe `GameLoop.ts` operando com um acumulador temporal de passo fixo rígido a **50 Hz** ($20\text{ms}$ por tick lógico) e cálculo de `alpha` para interpolação de posições visuais do PixiJS.
  - **Integração:** Acoplamento reativo completo das ações do HUD no `UIManager.ts` à máquina de estados central e controle da velocidade de simulação do `GameLoop`.
- **Decisões Técnicas & Desvios:**
  - **Uso de Tipos Concretos Constantes (Const Assertions):** Para contornar a flag restritiva de compilação `erasableSyntaxOnly` do TS, convertemos a definição do `EstadoJogo` de `enum` tradicional para um objeto constante (`as const`) combinado com `typeof`, permitindo 100% de segurança de tipos de forma totalmente compatível com Vite e sem gerar metadados de tempo de execução não apagáveis.
  - **Recuperação de Lag no Acumulador (Decoupled Loop):** Diante de quedas abruptas de FPS, o `GameLoop` compensa a diferença temporal processando múltiplos ticks lógicos sequenciais de $20\text{ms}$ em um único frame, impedindo que a velocidade real de simulação do jogo ou dos cronômetros desacelere.
  - **Prevenção do "Espiral da Morte" (Death Spiral):** Limitou-se o delta máximo do acumulador a $250\text{ms}$ por frame. Em caso de congelamento massivo da aba, o jogo descarta o tempo acumulado excedente em vez de tentar processar centenas de frames lógicos de uma vez, mantendo a aba responsiva.
  - **Sincronia Fina do Painel IDE (UX Bugfix):** Corrigido fluxo de seleção transferindo a emissão de `'SelectTower'` para ocorrer estritamente após a mutação lógica do grid em `cellClicked` (abrindo o painel apenas em novas construções e fechando-o imediatamente ao deletar torres).
- **Estado Técnico:**
  - **Compilação:** Compilação limpa com zero avisos ou erros de tipos (comprovado com `npx tsc --noEmit`).
  - **Script de Teste:** Criado e executado com sucesso o validador lógico de ecossistema e lag temporal em `scratch/testGameLoop.ts`.
