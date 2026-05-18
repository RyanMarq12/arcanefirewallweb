# Relatório de Contexto de Desenvolvimento: Fase 2 (Entidades e Recursos)

Este documento registra cronologicamente as ações, decisões de arquitetura e o estado técnico detalhado da **Fase 2 (Entidades e Recursos)** do **Arcane Firewall Web**, servindo como fonte de contexto otimizada para futuras sessões de IA.

---

### **Histórico de Execução e Modificações por Etapa**

#### **Etapas F2.1 - F2.4: Chassis Lógicos Base, Validação Econômica e Desmantelamento Seguro**
* **Ações:**
  * **F2.1:** Implementação do módulo `Chassis.ts` definindo a classe `Chassis` com atributos dinâmicos de HP (HP Máx, HP Atual), Calor (Calor Máx, Calor Atual), Buffers de Mana, Frequência de Tick (Timer Máx, Timer Individual) e slots virtuais de hardware/software para os tipos `CORE`, `BALUARTE`, `FLUXO`, `SONDA` e `SOLO`.
  * **F2.2:** Integração com o `GameStateManager` para dedução instantânea de Matéria ao colocar estruturas de acordo com a tabela `CUSTOS_CHASSIS` em `Chassis.ts` (Baluarte: 100, Fluxo: 75, Sonda: 50, Solo: 20).
  * **F2.3:** Criação do pipeline de desmantelamento seguro (método `destruirEstrutura` em `GridManager.ts`) que restaura a célula lógica para seu terreno original (evitando resetar veios de cristais) e retorna 0% de reembolso de Matéria, com acoplamento reativo ao painel IDE lateral e confirmação pop-up no navegador para evitar acidentes.
  * **F2.4:** Refatoração de layout e bugs de UX no painel IDE lateral.

#### **Etapas F2.5 - F2.8: Simplificação Logística & Pool Global de Mana**
* **Ações:**
  * **F2.5 (Sistema de Consumo Automático):** Implementação da lógica de abastecimento nas torres defensivas (`BALUARTE`):
    * Introdução da chave `autoConsumirMana: boolean` (Toggle ON/OFF) configurada em cada torre/unidade por meio do painel IDE lateral (`UIManager.ts`).
    * Quando `ON`: A torre busca preencher continuamente seu buffer local de Mana a partir do Pool Global a cada tick de simulação lógica.
    * Quando `OFF`: O abastecimento é interrompido. A estrutura para de operar imediatamente, desativando todas as suas funções e conservando a Mana já armazenada no buffer.
    * Emissão do evento `ManaStarvationOcorreu` quando uma torre ativa com Consumo Automático ligado estiver com o buffer local zerado e o Pool Global de Mana estiver vazio.
  * **F2.6 & F2.7 (Chassis de Fluxo e Sonda):** Implementação dos chassis geradores e extratores:
    * **Fluxo (Gerador):** Geração passiva de Mana por tick adicionada **diretamente no Pool Global de Mana** do `GameStateManager`.
    * **Sonda (Extrator):** Posicionamento exclusivo sobre células `RESOURCE` (Veios), extraindo Mana diretamente para o **Pool Global de Mana**.
    * Eliminação completa de chassis e componentes logísticos (Conectores, Bombas de Mana, Calhas de Materiais), removendo a necessidade de cabos ou direcionamentos manuais repetitivos.
  * **F2.8 (Chassis de Solo):** Plataforma de armadilhas imune a danos físicos diretos (`hpMax = 999999`) que não bloqueia o fluxo de caminhos inimigos (`EMPTY` lógico).

#### **Evolução Posterior & Limpeza de Testes (Fase 2)**
- **Data:** 2026-05-18
- **Ações & Correções:**
  * **Primeira Limpeza:** Refatoração completa dos scripts auxiliares em [testChassisValidations.ts](file:///d:/Projetos%20IA/ArcaneFirewallWeb/scratch/testChassisValidations.ts) para remover todas as menções ao obsoleto chassis `CONECTOR`, substituindo por testes de geração de `FLUXO` no pool global e verificação de auto-consumo e buffer de Mana local no `BALUARTE`. Correção do script de testes procedurais [testMapGen.ts](file:///d:/Projetos%20IA/ArcaneFirewallWeb/scratch/testMapGen.ts), ajustando a lógica da safe zone do Core para desconsiderar a célula central ocupada `(10, 7)` (estado `BLOCKED` por design) de infrações.
  * **Segunda Limpeza (Documentos Finais):** Localizados e extirpados os últimos resíduos logísticos remanescentes no GDD (Seção 15.3, substituindo `Energy Leak` e `Falha de Rede` por **Starvation por Pool Esgotado** e renomeando o *Burnout Progressivo* para 15.3.4) e no Plano Macro (Seção 10, limpando eventos `ENERGY_LEAK` e `LINK_QUEBRADO` nos logs do HUD F10.4, removendo cartas de `Distribuição` do HUD F10.7 e atualizando as diretivas visuais do `Modo Blueprint` F10.8).
- **Estado Técnico:** Todos os 3 scripts de teste na pasta [scratch/](file:///d:/Projetos%20IA/ArcaneFirewallWeb/scratch/) foram validados e passam com 100% de sucesso. A documentação está 100% livre de referências obsoletas.

---

### **Decisões Técnicas & Desvios de Arquitetura**
1. **Decoupling de Interação (Cursor vs Build):** Introduzido o **Modo Cursor / Inspecionar** como padrão do jogo para separar cliques de seleção (abrir IDE da torre) de cliques de posicionamento. Clicar novamente em um card de chassis atalho ou clicar em `Inspecionar` retorna o cursor ao modo neutro.
2. **Responsividade Rígida do IDE (Scroll Bugfix):** Adicionado um limite de viewport fixo de `max-h-[80vh]` combinado com uma div interna scrollable (`overflow-y-auto`) para garantir que o botão vermelho de desmantelamento e slots fiquem acessíveis em resoluções menores sem vazar para fora da tela.
3. **Pivô de Design de Recursos (Padrão Simplificado):** Removidos todos os componentes logísticos em prol de um **Pool Global de Mana** reativo. Isso otimiza o ciclo de processamento do tick e melhora radicalmente a UX, reduzindo a complexidade de programação por parte do jogador para tarefas triviais de repasse de energia.
4. **Modo Blueprint Energético:** Com a remoção das linhas de link físicas, o Modo Blueprint agora exibe:
   * **Aura Azul Neon:** Torres com o Consumo Automático ligado e abastecidas.
   * **Pulsar Vermelho (`STARVING`):** Torres sem Mana local e com o Pool Global zerado.
   * **Tom Cinza Escuro (`DISABLED`):** Torres com o Consumo Automático desligado.

---

### **Estado Técnico Atual**
* **Compilação:** O workspace compila com 100% de sucesso sem nenhum erro ou aviso (`npm run build` bem-sucedido e limpo).
* **Execução:** O jogo roda com simulação lógica fluida e renderização no Canvas.
