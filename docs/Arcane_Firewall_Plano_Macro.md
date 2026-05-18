# ARCANE FIREWALL — Plano de Implementação Macro

**Documento:** Roadmap de Produção — agnóstico de engine e linguagem  
**GDD de referência:** Arcane Firewall — Design & Architecture Document  
**Convenção de referência:** `GDD §X.Y` aponta para a seção/subseção exata do GDD

---

## Instruções para uso deste documento

- Este plano define **o quê** implementar e **em que ordem**, nunca **como** (arquitetura, linguagem e engine são decisão do implementador).
- Cada etapa é atômica e testável isoladamente.
- Quando uma etapa referenciar o GDD, consulte a seção indicada para obter especificação técnica completa, pseudocódigos e casos de borda.
- **Nunca pule uma fase** sem completar as etapas das fases anteriores das quais ela depende (ver grafo de dependências abaixo).

---

## Grafo de Dependências entre Fases

```
F1 → F2 → F3 → F4 → F5 → F6
                      ↓
                     F7 ──→ F9
                      ↓
                     F8
F10 cresce incrementalmente a partir de F6+
```

- **F1–F6:** cadeia obrigatória e estritamente sequencial.
- **F7 e F8:** podem ser desenvolvidas em paralelo após F5 concluída.
- **F9:** depende de F7.
- **F10:** pode ser construída incrementalmente em paralelo com F6+, crescendo conforme os sistemas ficam disponíveis.

---

## Resumo das Fases

| Fase | Título | Etapas |
|------|--------|--------|
| F1 | Fundação — Grid, Estado de Jogo e Infraestrutura Central | 7 |
| F2 | Entidades e Sistema de Recursos | 8 |
| F3 | Heat System e Tick Scheduling | 6 |
| F4 | Pathfinding, Movimentação e Sistema Espacial | 7 |
| F5 | Inimigos — Dados, Comportamentos e Spawn | 7 |
| F6 | Sistema de Inteligência — Blocos e Condições | 6 |
| F7 | Componentes, Hardware e Sistema de Loot | 7 |
| F8 | IA Dupla — Diretor e Persona | 7 |
| F9 | Meta-game — Sintetizador e Progressão Permanente | 6 |
| F10 | Interface e UX | 9 |
| **Total** | | **70** |

---

## F1 — Fundação: Grid, Estado de Jogo e Infraestrutura Central

**Objetivo:** Estabelecer os sistemas mais primitivos e agnósticos de domínio. Nenhuma mecânica de gameplay existe ainda — apenas os alicerces sobre os quais tudo será construído.

**Entregável:** mapa renderizável com estados de célula, máquina de estados funcional, Event Bus e loop principal desacoplado.

---

### F1.1 — Grid Manager: Camada Lógica

Implementar a estrutura de dados do grid: matriz de células lógicas com os estados `EMPTY`, `BLOCKED` e `RESOURCE`. Inclui:
- Função de alteração de estado de célula.
- Padrão **Dirty Flag**: ao alterar uma célula, marcá-la como suja e disparar `GridAlterado` no Event Bus.
- Regra de restauração: ao destruir qualquer estrutura, reverter `celula.estado = celula.terreno_original` (nunca resetar cegamente para `EMPTY`, para preservar Veios de Cristal).

`GDD §2.2, §12.3.2, §12.3.3`

---

### F1.2 — Grid Manager: Camada Visual e Separação de Responsabilidades

Criar a camada de renderização de tiles completamente separada da camada lógica:
- A camada visual **lê** dados da lógica, nunca escreve nela.
- Atualiza apenas as células marcadas como sujas no Dirty Flag, depois limpa a flag.
- Custo de atualização visual proporcional ao número de células alteradas, não ao tamanho total do grid.

`GDD §12.3.1, §12.3.3`

---

### F1.3 — Geração Procedural de Mapa

Implementar o pipeline de geração por seed na seguinte ordem obrigatória:
1. Distribuição de obstáculos naturais (Cellular Automata ou ruído Perlin) → células `BLOCKED`.
2. Posicionamento de Veios de Cristal → células `RESOURCE`, com restrição de distância mínima ao Núcleo.
3. Definição de pontos de spawn nas bordas do mapa.
4. Posicionamento do Núcleo (central, nunca adjacente a bordas ou spawns).
5. Validação de rotas: BFS de cada ponto de spawn até o Núcleo. Se alguma rota for nula → gerar nova seed derivada (`hash(seed_original + tentativa)`), máximo 10 tentativas antes de fallback para mapa default.

`GDD §2.2, §15.1.1, §15.1.2`

---

### F1.4 — Máquina de Estados Central do Jogo

Implementar o enum `EstadoJogo` e todas as transições:

```
INICIALIZANDO
  → FASE_CONSTRUCAO (inicialização concluída)
  → FASE_COMBATE (jogador pressiona Iniciar)
  ↔ PAUSA_TATICA (toggle de pausa)
  → INTERVALO_HORDA (última unidade da horda morta ou timer da horda esgotado)
  → FASE_COMBATE (ao fim do intervalo)
  → GAME_OVER (HP do Núcleo <= 0)
  → VITORIA (timer de sobrevivência <= 0)
```

O timer global de sobrevivência começa a contar apenas a partir de `FASE_COMBATE`.

`GDD §15.2.1, §15.2.2`

---

### F1.5 — Event Bus

Implementar o barramento de eventos desacoplado. Todos os sistemas se comunicam exclusivamente por eventos — nunca por referências diretas. Eventos mínimos necessários nesta fase:

- `GridAlterado(coordenada)`
- `EntidadeMorreu(entidade_id)`
- `StarvationIniciada(torre_id)`
- `FriendlyFireOcorreu(atirante_id, alvo_id)`
- `GhostHeatOcorreu(entidade_id)`
- `ManaStarvationOcorreu(torre_id)`

`GDD §12.6.3`

---

### F1.6 — Object Pool e Infraestrutura de Instanciação

Implementar o `ObjectPool<T>` genérico com as operações `Obter()`, `Devolver()`, `Resetar()` e `Desativar()`. Objetos gerenciados nesta fase:
- Instâncias de inimigos.
- Projéteis.
- Partículas visuais.
- Ícones de estado no espaço de mundo.

O pool deve ser pré-alocado com tamanho suficiente para o pico esperado de combate, evitando instanciações em runtime durante hordas densas.

`GDD §12.6.1`

---

### F1.7 — Loop Principal e Separação de Atualização e Renderização

Implementar o acumulador de passo fixo de simulação (`fixed_delta`) desacoplado da taxa de quadros de renderização:
- A simulação lógica (timers, pathfinding, calor) roda em passos fixos determinísticos.
- A renderização interpola posições entre estados com fator `alpha = acumulador / PASSO_FIXO` para suavidade visual.
- Esta separação garante que a simulação seja independente de FPS e reproduzível.

`GDD §12.6.2`

---

**Entregável:** jogador consegue construir Chassis no mapa, o Pool Global de Mana e o sistema de Consumo Automático das torres funcionam, recursos são contados corretamente.

---

### F2.1 — Modelo Dual de Entidade (Hardware + Software)

Implementar a estrutura base de toda entidade do jogo:
- Slots de **Hardware**: componentes físicos equipados.
- Slots de **Software**: blocos de lógica configurados.
- Atributos universais derivados dos componentes: HP estrutural, raio de detecção, custo de Mana por ação, taxa de resfriamento.
- Timer individual (decrescente, configurável).
- Buffer de Mana local.
- Medidor de Calor (atual / máximo).

Esta estrutura é a raiz de todos os Chassis.

`GDD §3.1, §7.1`

---

- **Mana**: gerenciada como um Pool Global compartilhado de combustível. Toda Mana gerada ou extraída é adicionada diretamente a este Pool. As torres ativas consomem Mana do Pool para preencher seus buffers locais por meio da chave de Consumo Automático.

`GDD §4.1, §4.2`

---

### F2.3 — Validação de Construção e Posicionamento no Grid

Implementar `ValidarConstrucao(chassis_tipo, coordenada)` no Grid Manager:
- Regra universal: célula `BLOCKED` → recusa.
- **Chassis Sonda**: exige célula `RESOURCE` → recusa em qualquer outro estado.
- **Chassis Solo**: exige célula `EMPTY` → recusa em outros estados.
- Todos os demais Chassis: aceita `EMPTY`, recusa `BLOCKED` e `RESOURCE`.
- Ao confirmar construção, debitar Matéria e atualizar estado da célula para `BLOCKED` (exceto Solo, que não bloqueia passagem).

`GDD §12.3.4`

---

### F2.4 — Chassis Baluarte (Ofensivo) — Casco

Implementar o Chassis Baluarte como entidade posicionável:
- Suporte a múltiplos slots de Hardware (componentes de ação ofensiva).
- Suporte a slots de Software (blocos de lógica).
- HP estrutural, posição no grid, estado de Calor.
- Integração com Grid Manager (ocupa célula `BLOCKED`).
- Sem lógica de disparo nesta fase.

`GDD §6.1`

---

### F2.5 — Sistema de Consumo Automático e Buffer Local

Implementar a lógica de abastecimento nas torres defensivas e geradores:
- Chave **Consumo Automático** (Toggle ON/OFF) configurada em cada torre/unidade.
- Se `ON`: a torre busca preencher continuamente seu buffer local de Mana a partir do Pool Global a cada tick de simulação lógica.
- Se `OFF`: a torre suspende imediatamente o abastecimento, mantendo apenas a Mana atual no seu buffer local. Se a Mana local acabar ou a chave for desligada, a torre para de operar (ticks ofensivos/suporte são travados).
- Disparar `ManaStarvationOcorreu` quando uma torre ativa com Consumo Automático ligado estiver com buffer local zerado e o Pool Global estiver vazio.

`GDD §4.3`

---

### F2.6 — Chassis de Fluxo (Gerador) — Casco

Implementar o Chassis de Fluxo:
- Geração passiva de Mana por tick com taxa derivada do componente Gerador instalado.
- Adiciona a Mana gerada **diretamente no Pool Global de Mana** do jogador a cada tick de produção.
- Buffer local temporário apenas para controle térmico ou visual de taxa.

`GDD §6.2`

---

### F2.7 — Chassis de Sonda (Extrator de Veio) — Casco

Implementar o Chassis de Sonda:
- Posicionamento exclusivo sobre células `RESOURCE`.
- Extração de Mana diretamente do Veio de Cristal adicionada **diretamente ao Pool Global de Mana**.
- Representa a fonte primária e mais rentável de energia no grid.

`GDD §6.3`

---

### F2.8 — Chassis de Solo (Armadilha) — Casco

Implementar o Chassis de Solo:
- **Não** altera o estado lógico da célula para `BLOCKED` — inimigos passam sobre ele.
- Reage a eventos de entidade presente na célula (implementação completa de reação em F6).
- Ocupa visualmente a célula sem bloqueá-la logicamente.

`GDD §6.5`

---

## F3 — Heat System e Tick Scheduling

**Objetivo:** Implementar o ciclo de processamento interno das entidades e o sistema térmico. O Heat System é o mecanismo de balanceamento central do jogo.

**Entregável:** entidades executam ticks escalonados, acumulam calor por operação, resfriam passivamente e entram em burnout ao superaquecer.

---

### F3.1 — Ciclo de Processamento de Entidade (Runtime Loop)

Implementar as cinco fases sequenciais do ciclo por tick de cada entidade ativa:

1. **WAIT** — timer decrescendo no loop principal (sem custo de processamento).
2. **SCAN** — leitura do `HashSet` local de entidades no range (custo O(1), ver F4).
3. **CHECK** — avaliação de condições dos blocos de código (ver F6).
4. **EXECUTE** — ação do hardware sobre o alvo filtrado.
5. **COOL** — dissipação passiva de Calor após execução.

`GDD §3.2`

---

### F3.2 — TickScheduler: Agendador por Fila de Prioridade

Implementar o `TickScheduler` com **min-heap** ordenado por timestamp do próximo tick:
- **Registro com jitter:** ao registrar uma entidade, o primeiro tick é agendado com offset aleatório em `[0, timer_configurado]` para evitar sincronização em massa.
- **Orçamento por frame:** parâmetro `limite_por_frame` que restringe o número de ticks processados por frame. Excesso é diferido para frames seguintes.
- **Descarte silencioso:** ao extrair um item do heap, verificar se a entidade ainda está ativa; se não, descartar sem reprocessar.
- **Reagendamento preciso:** usar `tempo_proximo_tick += timer_configurado` (soma ao restante negativo, não atribuição) para compensar overshoot e preservar precisão temporal acumulada.

`GDD §12.2, §14.4`

---

### F3.3 — Geração de Calor por Operação

Implementar a acumulação de Calor em bursts distintos:
- **Custo de verificação de condição:** cobrado **antes** da avaliação do bloco, por condição. **Sem estorno** se o bloco reprovar ou o alvo sumir.
- **Custo de ativação de hardware:** cobrado **somente no Execute bem-sucedido**.
- Blocos inativos (flag `ativo == false`): **zero** geração de calor, nem de verificação.

`GDD §5.1, §8.2, §14.1 (Regra 2)`

---

### F3.4 — Resfriamento Passivo

Implementar a dissipação de Calor na fase COOL do ciclo:
- Taxa de resfriamento derivada dos componentes de refrigeração instalados.
- O resfriamento **NÃO ocorre durante a Pausa Tática** — o relógio de simulação para completamente (nem acumulação nem dissipação).

`GDD §5.2`

---

### F3.5 — Superaquecimento, Burnout e Destruição Progressiva

Implementar o comportamento ao atingir `calor >= calor_maximo`:
- Entidade entra em estado de **Burnout**.
- Dano em HP por segundo aplicado **fora do sistema de ticks**, no loop principal com `delta_time`.
- A torre **não desliga automaticamente** — o jogador pode aceitar o dano como trade-off para manter cadência de fogo.
- Ícone `💀` ativado no espaço de mundo enquanto em burnout.
- Ao atingir `HP <= 0`: destruir entidade, retornar Cartas para a Pasta de Drivers, atualizar Grid Manager, disparar `EntidadeMorreu`.

`GDD §5.3, §15.3.5`

---

### F3.6 — Frame Pipeline Completo e Hot-Reload de Timer

Garantir a ordem de execução correta dentro de cada frame:
```
Staggered Ticks → Steering/Movimentação → Detecção de Zonas → Dirty Visuals → Renderização
```

Implementar o **Hot-Reload seguro de timer**: alterações de configuração feitas durante a Pausa Tática são armazenadas como `configuracao_pendente` e aplicadas apenas no próximo reset de timer — nunca no tick em curso.

`GDD §5.4, §15.4.2`

---

## F4 — Pathfinding, Movimentação e Sistema Espacial

**Objetivo:** Infraestrutura de navegação e detecção de proximidade. Pré-requisito para qualquer inimigo funcional.

**Entregável:** inimigos conseguem navegar do spawn até o Núcleo usando Flow Fields, evitam sobreposição via Steering e as torres detectam alvos em seu range com custo O(1).

---

### F4.1 — Flow Field Pathfinding: Construção

Implementar o algoritmo BFS (Dijkstra simplificado) a partir do objetivo:
- Cada célula armazena o **vetor de direção ótima** para alcançar o objetivo.
- `custo_de_passagem` é variável: baixo para células livres, alto para torres (intenção "Criadores de Atalho"), infinito para muros.
- Células sem rota válida armazenam `Vector2.zero`.
- O resultado é um mapa de vetores cobrindo todo o grid — consultável em O(1) por qualquer inimigo.

`GDD §11.5.1, §12.4`

---

### F4.2 — Gerenciador de Flow Fields e Política de Recálculo

Implementar o `GerenciadorFlowFields` com suporte a múltiplos campos simultâneos por `TargetType`:
- Escutar `GridAlterado` → marcar campos afetados como **sujos** (dirty).
- **Recálculo adiado** (default): processar campos sujos durante `INTERVALO_HORDA` ou `PAUSA_TATICA`.
- **Recálculo em budget parcial**: durante combate, processar N células por frame até completar.
- **Flush imediato** (exceção): se uma estrutura for destruída por inimigos (e.g., rompimento de muro com horda aglomerada), recalcular integralmente no mesmo frame para evitar que unidades naveguem com campo desatualizado diante de passagem recém-aberta.
- Reutilizar cálculos quando múltiplos Esquadrões compartilham o mesmo `TargetType`.

`GDD §12.4.2, §12.4.3`

---

### F4.3 — Movimentação Contínua: Steering Behaviours

Implementar o modelo de forças combinadas (posição em coordenadas de mundo, não snap para células):

| Força | Descrição | Peso padrão |
|-------|-----------|-------------|
| Campo | Vetor do Flow Field (direção macro) | 1.0 |
| Separação | Repulsão entre aliados próximos (evitar sobreposição) | 0.4 |
| Coesão | Atração ao centro do Esquadrão (opcional, SUPORTE e Esquadrões) | 0.2 |

Direção final = soma ponderada normalizada × `unidade.velocidade`.

`GDD §11.5.2, §12.5.1`

---

### F4.4 — Comportamento ao Bloqueio Total de Rota

Quando `FlowField.vetores[celula] == Vector2.zero` (sem rota válida):
- Unidades com `BehaviorMode.DESTRUIR_BLOQUEIOS`: localizar estrutura destrutível mais próxima, atacá-la. Ao destruí-la → `GridAlterado` → recálculo automático do Flow Field.
- Unidades com `BehaviorMode.IGNORAR_TUDO`: ficam paradas.

`GDD §11.5.3, §12.4.4`

---

### F4.5 — Spatial Hashing: Cache de Zona por Torre

Implementar o `HashSet<EntityID>` local de cada torre (`entidades_no_range`), atualizado **reativamente** por eventos:
- `OnEntradaNoRaio(torre, entidade)`: adicionar ao set + registrar callback `OnMorte`.
- `OnSaidaDoRaio(torre, entidade_id)`: remover do set.
- `OnMorteNoRaio(torre, entidade_id)`: remover do set (independente de ter saído).

**Custo no tick:** O(1) — a lista já está pronta. O custo de manutenção é pago nos eventos de transição, não no tick de execução. O uso de set garante que eventos duplicados não corrompam a lista.

`GDD §12.1.2`

---

### F4.6 — Spatial Hashing: Grade de Hash Espacial Global

Implementar a `GradeHashEspacial` com buckets por célula de tamanho fixo:
- `registrar(entidade)`, `remover(entidade)`, `atualizar_posicao(entidade, nova_posicao)` — todos O(1).
- `query_raio(centro, raio)` — retorna entidades nos buckets adjacentes, depois filtra por distância euclidiana.
- Atualização de posição ocorre apenas quando a entidade cruza o limite de uma célula da grade.
- Tamanho de célula ideal: próximo ao maior raio de consulta esperado.

`GDD §12.1.3`

---

### F4.7 — Sistema de Detecção de Zonas

Implementar o `SistemaDeteccaoZonas` que roda a cada passo de simulação:
- Para cada inimigo em movimento, consultar torres próximas via `GradeHashEspacial`.
- Comparar estado anterior (estava_dentro) com estado atual (está_dentro) para cada torre candidata.
- Disparar `OnEntradaNoRaio` ou `OnSaidaDoRaio` conforme a transição.

`GDD §14.5.3`

---

## F5 — Inimigos: Dados, Comportamentos e Spawn

**Objetivo:** Inimigos aparecem no mapa, navegam até o Núcleo e reagem ao ambiente. A IA estratégica (Diretor/Persona) ainda não existe — spawn é manual/fixo para testes.

**Entregável:** horda básica com comportamentos reativos funcionais, dano ao Núcleo e condição de GAME_OVER.

---

### F5.1 — Modelo de Dados de Inimigo (EnemyData)

Implementar a estrutura `EnemyData` com atributos fixos por tipo:
- `hp_base`, `velocidade`, `dano_ao_nucleo`, `dano_estrutural`.
- `custo_invoker` (custo em Pontos de Ameaça para a Persona).
- `peso_tatico_base` (peso inicial na roleta da Persona).
- `tags: List<Tag>` — `BATEDOR`, `DANO`, `TANK`, `SUPORTE`, `ELITE`, `BOSS`.
- `loot_table`, `target_padrao`, `mode_padrao`.

Atributos são **imutáveis em runtime** — dificuldade escala por composição e densidade da horda, nunca por inflação de números individuais.

`GDD §11.1`

---

### F5.2 — TargetType, BehaviorMode e SetDirectives

Implementar os dois enums de comportamento injetáveis no spawn:

**TargetType:** `NUCLEO`, `GERADORES`, `TORRES_PROXIMAS`, `TORRES_AFASTADAS`, `ALIADO_MAIS_FORTE`

**BehaviorMode:** `IGNORAR_TUDO`, `DESTRUIR_BLOQUEIOS`, `PROTEGER`, `EVASIVO`

`SetDirectives(target, mode)` é chamado **uma única vez no spawn**. Após isso, a unidade opera autonomamente — a Persona não envia mais comandos.

`GDD §10.4`

---

### F5.3 — Micro-comportamento: Mutação por Luto (Retaliação)

Gatilho: um `TANK` ou `ELITE` do mesmo grupo é eliminado em burst único (`dano_recebido > 80% do HP máximo`).

Comportamento: unidades próximas do grupo redirecionam temporariamente para a torre responsável pelo período `timer_retaliacao`. Após o timer, retornam ao `target` e `mode` originais.

Impacto de design: força o jogador a gerenciar qual torre "executa" os inimigos — matar tanques muito rápido com uma torre focal pode concentrar retaliação sobre ela.

`GDD §11.4.1`

---

### F5.4 — Micro-comportamento: Dispersão por AoE

Gatilho: unidade sofre qualquer dano classificado como `AREA`.

Comportamento: amplificar temporariamente `fator_separacao_vetorial` (ex: ×3.0). A força de separação passa a dominar sobre o campo direcional, espalhando o grupo. Após `DURACAO_DISPERSAO_SEGUNDOS`, o fator retorna ao base e o grupo naturalmente se reconsolida via Flow Field.

Impacto de design: torna torres de AoE menos eficientes contra grupos adaptados; recompensa uso combinado de torres singulares de alta precisão.

`GDD §11.4.2, §12.5.2`

---

### F5.5 — Modo PROTEGER: Unidades de Suporte

Para unidades com `BehaviorMode.PROTEGER`:
- Substituir a força do Flow Field por força de perseguição ao `aliado_linkado_id`.
- Reduzir velocidade proporcionalmente à distância para não ultrapassar o aliado (`fator_velocidade = min(1.0, distancia / DISTANCIA_IDEAL_PROTECAO)`).
- Se o aliado morrer: fallback imediato para `mode_padrao` da unidade.

`GDD §12.5.3`

---

### F5.6 — Pipeline de Spawn

Implementar o `InstanciarInimigo(entry: SpawnEntry)`:
1. Obter instância do pool de inimigos.
2. Configurar com `EnemyData` do tipo.
3. Injetar diretivas: `SetDirectives(entry.target_override, entry.mode_override)`.
4. Posicionar em `pontos_spawn[entry.ponto_de_spawn]`.
5. Registrar na `GradeHashEspacial`.
6. Registrar no `SistemaDeteccaoZonas`.
7. Registrar no `TickScheduler` (se o tipo tiver lógica de tick própria).

A fila de spawn é ordenada por `delay_acumulado` e agendada no início de cada horda.

`GDD §11.5.4, §15.2.4`

---

### F5.7 — Dano ao Núcleo e Condição de Derrota

Implementar o evento de chegada de inimigo ao Núcleo:
- Deduzir `dano_ao_nucleo` do HP do Núcleo.
- Devolver a instância ao pool de inimigos.
- Verificar `HP_Nucleo <= 0` → disparar transição para `GAME_OVER`.
- Garantir que o dano é aplicado uma única vez por inimigo (guard flag na instância).

`GDD §2.1`

---

## F6 — Sistema de Inteligência: Blocos e Condições

**Objetivo:** Implementar o núcleo diferencial do jogo — o sistema de programação visual das torres. Esta é a mecânica central que distingue Arcane Firewall de um tower defense convencional.

**Entregável:** torres disparam com base em condições configuráveis, o algoritmo fall-through funciona corretamente com todas as suas regras de custo térmico, e os casos de borda críticos (Ghost Heat, Friendly Fire) são tratados.

---

### F6.1 — Estrutura do Bloco de Código

Implementar a estrutura `Bloco` com:
- Lista ordenada de `Condições` (slots configuráveis).
- Operador lógico: `AND` ou `OR`.
- `custo_calorico_total` = soma dos custos de todas as condições do bloco.
- `filtro_alvo: FiltroAlvo` — seletor de alvo para este bloco.
- Flag `ativo` — blocos inativos são completamente ignorados (zero calor, zero verificação).
- Prioridade por posição na lista (índice menor = maior prioridade).

`GDD §8.1`

---

### F6.2 — Tipos de Condição e Avaliação

Implementar os grupos de condição disponíveis, cada um com seu custo térmico individual:

- **Baseadas no inimigo no range:** `HP% < X`, `Tag == Y`, `Velocidade > Z`.
- **Baseadas no estado próprio:** `Calor% > X`, `Buffer Mana < Y`, `Timer < Z`.
- **Baseadas no ambiente:** `Contagem de inimigos em área > N`.
- **Baseadas em tempo:** `Cronômetro da partida > T`.

Bloco **sem condições**: aprovado automaticamente (`always-fire`).

`GDD §8.3, §8.2`

---

### F6.3 — Seletor de Alvo (FiltrarAlvo)

Implementar `FiltrarAlvo(candidatos: HashSet<EntityID>, filtro: FiltroAlvo) → EntityID | null`:

| Filtro | Critério |
|--------|----------|
| `MAIS_PROXIMO` | `min(distancia_ao_atirador)` |
| `MENOR_HP` | `min(hp_atual)` |
| `MAIS_RAPIDO` | `max(velocidade_atual)` |
| `ALEATORIO` | índice aleatório uniforme |

A filtragem opera sobre o `HashSet` local (`entidades_no_range`) — não sobre todos os inimigos do mapa. Complexidade O(K) onde K é o tamanho do set local (tipicamente < 20).

`GDD §8.4, §14.5.2`

---

### F6.4 — Algoritmo Fall-through de Execução de Blocos

Implementar `ExecutarBlocos(entidade)` com as seguintes **regras invariantes**:

1. Blocos `ativo == false` são completamente ignorados — sem calor, sem verificação.
2. `custo_calorico_total` do bloco é cobrado **antes** da avaliação — sem estorno se reprovar.
3. Avaliação com operador `AND` (todos) ou `OR` (qualquer).
4. Bloco com 0 condições → aprovado automaticamente.
5. Se reprovado → `continuar` para o próximo bloco ativo.
6. Se aprovado + hardware requer alvo → chamar `FiltrarAlvo`.
7. Se `FiltrarAlvo == null` → retornar `GHOST_HEAT` (ver F6.5).
8. Se aprovado + alvo válido → `ExecutarAcaoHardware`, debitar Mana, cobrar calor de ativação, retornar `EXECUTADO`.
9. **Impossível dois blocos executarem no mesmo tick** — o `return` no primeiro aprovado encerra o processamento.

`GDD §3.2, §14.1`

---

### F6.5 — Ghost Heat: Alvo Inexistente no Execute

Cenário: condições aprovadas, mas `FiltrarAlvo` retorna `null` no Execute (alvo morreu no mesmo tick, em outro processo do frame).

Comportamento obrigatório:
- Calor de verificação **já foi cobrado** — sem estorno.
- Mana **NÃO** é deduzida.
- Calor de ativação **NÃO** é cobrado.
- Projétil **NÃO** é instanciado.
- Evento `GhostHeatOcorreu` é disparado.
- Resultado `GHOST_HEAT` é registrado no console da torre.

Ghost Heat frequente indica desalinhamento entre o timer da torre e a velocidade dos inimigos.

`GDD §14.1.1 (Regra 5), §15.3.1`

---

### F6.6 — Agnosticismo de Alvo e Friendly Fire

O sistema de inteligência **não faz distinção semântica** entre aliado e inimigo. Uma torre mal configurada pode atirar em outra estrutura do jogador:
- Dano aplicado normalmente — sem exceção ou proteção automática.
- Evento `FriendlyFireOcorreu` disparado e registrado no console.
- O sistema registra, não intervém. A responsabilidade é do jogador ao configurar os filtros de Target.

`GDD §3.3, §15.3.2`

---

## F7 — Componentes, Hardware e Sistema de Loot

**Objetivo:** Implementar todas as famílias de Cartas de Componente e o sistema de drops que as gera. Os componentes transformam Chassis inertes em torres funcionais.

**Entregável:** torres podem receber componentes com efeitos reais, inimigos dropam recursos ao morrer e a Pasta de Drivers gerencia o inventário de Cartas corretamente.

---

### F7.1 — Componentes de Ação Ofensivos

Implementar componentes que conferem capacidade de ataque:
- Projéteis físicos (dano cinético, single-target).
- Projéteis mágicos (dano elemental, efeitos de status).
- Ataques de área com classificação `AREA` (necessária para disparar dispersão em F5.4).
- Ataques com efeitos de desaceleração ou paralisia.

Cada componente define: `dano_calculado`, `custo_mana` por disparo, `custo_calorico_ativacao`.

`GDD §7.2`

---

### F7.2 — Componentes de Reparo Ativo

Implementar componentes de suporte instalados no Chassis Baluarte:
- **Reparador Rápido** e **Nano-Soldagem**: restauram HP de estruturas aliadas dentro do raio de alcance.
- Consomem Recursos (Material e Mana local) do buffer da própria torre de suporte para cada ciclo de reparo executado.
- Usam o mesmo mecanismo universal de `FiltrarAlvo` com filtro configurável (priorizar menor HP aliado, mais próximo, etc.).

`GDD §7.3`

---

### F7.3 — Componentes Geradores de Mana

Implementar componentes do Chassis de Fluxo e de Sonda:
- Taxa de geração de Mana por tick.
- Capacidade do buffer local.
- Multiplicador de extração sobre Veio de Cristal (exclusivo do Chassis Sonda).

`GDD §7.4`

---

### F7.4 — Componentes de Suporte: Sensores, Buffers e Refrigeração

Implementar as três famílias de suporte:
- **Sensores:** modificam o raio de detecção (`raio_deteccao`) da entidade → afeta o `SistemaDeteccaoZonas`.
- **Buffers:** aumentam capacidade de armazenamento de Mana local.
- **Refrigeração:** aumentam taxa de resfriamento passivo e reduzem `custo_calorico_ativacao`.

`GDD §7.5, §7.6, §7.7`

---

### F7.5 — Regras de Balanceamento Consolidadas

Implementar as regras de balanceamento que correlacionam custo/calor/poder de cada componente. Estas regras devem ser verificáveis automaticamente ao montar uma configuração (validação em tempo de design, não em runtime).

`GDD §7.8`

---

### F7.6 — Sistema de Drops: Fluxo OnEnemyDeath

Implementar o handler `OnEnemyDeath` no Diretor:
1. Recursos básicos sempre dropam: `jogador.materia += loot_table.materia_base`, `jogador.ouro += loot_table.ouro_base`.
2. Núcleo Bruto: RNG ponderado pela tabela da unidade, apenas se `len(mochila) < capacidade_maxima`.
3. Carta Pronta: drop garantido para `ELITE` e `BOSS`.
4. **Diminishing Returns anti-avalanche de AoE:** se muitas mortes ocorrerem no mesmo intervalo de tempo, aplicar fator de decaimento configurável à taxa de drop de Núcleos para evitar overflow de recursos por explosões de área.

Drops são automáticos — o jogador nunca coleta manualmente.

`GDD §4.5, §11.2`

---

### F7.7 — Pasta de Drivers e Ciclo de Vida das Cartas

Implementar o `PastaDeDrivers` com as regras de ciclo de vida:
- Instalação: move Carta da Pasta para slot compatível da torre.
- Destruição da torre: Carta retorna automaticamente à Pasta via evento `EntidadeMorreu` — sem perda permanente.
- Sem duplicatas de um mesmo item.
- Validação de compatibilidade de slot antes de aceitar a instalação.

`GDD §9.5`

---

## F8 — IA Dupla: Diretor e Persona

**Objetivo:** Implementar o sistema de inteligência adversária. Os dois agentes se comunicam exclusivamente por pacotes de dados imutáveis — nunca por referências diretas ao estado interno um do outro.

**Entregável:** hordas são compostas e escaladas automaticamente pela Persona, o Diretor controla o pacing e os modos especiais, o mercado de inflação evolui entre hordas.

---

### F8.1 — Diretor: Relógio, Escalonamento e PacoteDeRegras

Implementar o Diretor como Event Manager central:
- Ler cronômetro e número sequencial da horda.
- Calcular orçamento de Pontos de Ameaça via curva de dificuldade configurável por designers.
- Montar e transmitir `PacoteDeRegras` para a Persona no início de cada `INTERVALO_HORDA`.

O Diretor **não decide** quais unidades spawnar — apenas calibra o orçamento e as restrições.

`GDD §10.1, §10.2, §10.2.1, §10.2.2`

---

### F8.2 — Diretor: Modificadores e Modos Especiais de Horda

Implementar os Mutators injetados no `PacoteDeRegras.modificadores_especiais`:

| Modo | Restrição | Efeito de Design |
|------|-----------|-----------------|
| Onda de Assédio | `taxa_tatica = 0.0` | 100% do orçamento em Unidades Soltas |
| Onda Tática | Apenas Esquadrões de Elite, orçamento aumentado | Pressiona defesas estruturais |
| Onda Kamikazes | Custo de Batedores -90%, demais +500% | Força aquisição massiva de unidades rápidas |

Modificadores são definidos em **tabela externa** — não alteram o código dos agentes.

`GDD §10.2.1, §10.3`

---

### F8.3 — Diretor: Buffer de Telemetria e Diminishing Returns

Implementar:
- Acumulação silenciosa do `DatasetBuffer` durante a horda (mortes por tipo, torre responsável, tick).
- Evento `OnBatchRelease` disparado **apenas ao fim da horda** — a Persona não reage a eventos individuais mid-horda.
- Fator de decaimento de drop para explosões de AoE (ver F7.6).

`GDD §10.2.1, §10.2.3`

---

### F8.4 — Persona: Atualização de Pesos Táticos por Batch

Implementar o processamento do `BatchDeTelemetria` pela Persona ao receber `OnBatchRelease`:
- Atualizar `nota_sucesso` de cada Esquadrão: pelo menos uma unidade atingiu o objetivo do `target_override`?
- Atualizar `peso_tatico` das unidades individuais.
- Estes pesos alimentam as roletas ponderadas (`WeightedRandom`) das Fases 2, 4 e 5 do Safe-Loop.

`GDD §10.4, §15.2.3`

---

### F8.5 — Persona: Safe-Loop Fases 1–3

Implementar as primeiras três fases do algoritmo de compra:

**Fase 1 — Handshake:** receber e congelar o `PacoteDeRegras`. Calcular:
- `orcamento_esquadroes = orcamento_total × taxa_tatica`
- `orcamento_soltas = orcamento_total × (1 - taxa_tatica)`

**Fase 2 — Seleção Macro:** sortear `Q` Esquadrões via `WeightedRandom` com peso = `nota_sucesso` acumulada. Repetição do mesmo tipo é permitida.

**Fase 3 — Safe Budgeting:**
- 3a: calcular `custo_minimo_global` = soma dos custos mínimos de cada Esquadrão sorteado.
- 3b: se `orcamento_esquadroes < custo_minimo_global` → remover último Esquadrão e recalcular, até caber ou lista vazia.
- 3c: distribuir gordura: `gordura_por_esquadrao = sobra / len(lista_esquadroes)`.

`GDD §10.5, §14.2`

---

### F8.6 — Persona: Safe-Loop Fases 4–6

**Fase 4 — Compra Micro:** para cada slot de cada Esquadrão aprovado:
- Calcular teto de gasto atual = `orcamento_travado_restante - custo_futuro_minimo`.
- Filtrar candidatos com `custo <= teto`.
- Sortear via `WeightedRandom` com peso = `peso_tatico / custo_fixo` (custo-benefício).
- Sobra de orçamento ao fim de cada Esquadrão → acumular em `orcamento_soltas`.

**Fase 5 — Unidades Soltas:** loop guloso sobre `orcamento_soltas + transbordos` com mesma lógica de roleta. Preços permanecem congelados durante este loop.

**Fase 6 — Inflação Pós-Compra:** após encerrar toda a compra, atualizar multiplicadores de preço:
- Unidade comprada nesta horda: `multiplicador = min(1.20, multiplicador + 0.05)`.
- Unidade ignorada: `multiplicador = max(0.80, multiplicador - 0.02)`.

`GDD §10.5, §14.3`

---

### F8.7 — Intenções de Esquadrão e Processamento Diluído

Implementar as quatro Intenções de Esquadrão predefinidas:

| Intenção | TargetType | BehaviorMode | Pressão |
|----------|------------|--------------|---------|
| Corte Logístico | `GERADORES` | `IGNORAR_TUDO` | Força proteger retaguarda |
| Criadores de Atalho | Flow Field com custo baixo sobre torres | — | Abre buracos no labirinto |
| Saturação por Bifurcação | `TORRES_PROXIMAS` (flanqueadores) | — | Força distribuir fogo |
| Varredura Cega | `NUCLEO`, composição 100% Batedores | `IGNORAR_TUDO` | Esgota armadilhas |

Garantir que todas as 6 fases do Safe-Loop são executadas de forma **diluída em chunks** durante o `INTERVALO_HORDA` para não causar picos de frame (ver `ProcessadorDiluido`, `GDD §15.4.3`).

`GDD §10.6, §11.3, §15.4.3`

---

## F9 — Meta-game: Sintetizador e Progressão Permanente

**Objetivo:** Implementar o loop de progressão além da run individual, conectando desempenho em combate a desbloqueios permanentes.

**Entregável:** Sintetizador processa Núcleos em Cartas, Biblioteca de Lógica expande entre runs com base em Datasets, Relatório Pós-Jogo persiste o progresso.

---

### F9.1 — Mochila de Núcleos e Fila do Sintetizador

Implementar:
- `MochilaDeNucleos` com capacidade máxima configurável: novos drops são descartados ao atingir o limite.
- Fila FIFO do Sintetizador: processa **um Núcleo por vez** (single-thread intencional como gargalo estratégico).
- Progresso de compilação congela durante `PAUSA_TATICA` (relógio de simulação unificado).

`GDD §9.1, §9.2, §9.6`

---

### F9.2 — Compilação e Geração de Variantes

Ao concluir o processamento de um Núcleo, gerar automaticamente **três Variantes** do mesmo Componente base:

| Variante | Custo de Estabilização | Perfil |
|----------|----------------------|--------|
| Física (Blindada) | Matéria | Durabilidade e dano cinético, calor moderado |
| Mágica (Energizada) | Mana | Dano elemental e status, calor variável |
| Experimental (Protótipo) | Ouro extra ou HP da Base | Poder extremo, penalidade severa de calor |

O jogador escolhe uma e paga o custo de Estabilização. A escolha afeta o perfil térmico do Componente em todas as torres onde for instalado.

`GDD §9.2, §9.3`

---

### F9.3 — Drops Diretos de Boss e Elite

Implementar o canal de drop direto:
- `ELITE` e `BOSS` geram Cartas de Componente **já estabilizadas**, sem passar pela fila do Sintetizador.
- As Cartas vão diretamente para a `PastaDeDrivers`.
- Garante recompensas imediatas e tangíveis por vitórias contra ameaças maiores.

`GDD §9.4`

---

### F9.4 — DatasetBuffer: Coleta Silenciosa em Combate

Implementar o `DatasetBuffer` que registra dados silenciosamente durante a run:

```
mortes_por_tipo:             Map<EnemyID, int>
dano_por_tipo_de_torre:      Map<ChassisID, int>
superaquecimentos_registrados: int
tempo_sobrevivido:           float
inimigos_mortos_em_area:     int
```

Sem impacto imediato — processado apenas no Relatório Pós-Jogo.

`GDD §11.2.3`

---

### F9.5 — Biblioteca de Lógica: Progressão Permanente de Condições

Implementar a Biblioteca de Lógica como repositório **persistente entre runs**:
- Condições desbloqueadas ao atingir limites de Dataset acumulado.
- Exemplos de gatilhos de desbloqueio:

| Dado Coletado | Condição Desbloqueada |
|---------------|----------------------|
| Matou 100 Orcs | `Target: Tipo == Orc` |
| Sobreviveu 10 minutos | `Condição: Tempo > X` |
| 50 inimigos morreram em AoE | `Condição: Inimigos em área > N` |
| Torre superaqueceu 20 vezes | `Condição: Calor próprio > X%` |

`GDD §9.1`

---

### F9.6 — Relatório Pós-Jogo e Processamento de Datasets

Implementar a tela de Relatório ao fim de cada run (`VITORIA` ou `GAME_OVER`):
1. Exibir métricas coletadas pelo `DatasetBuffer`.
2. Calcular quais limites de Dataset foram atingidos nesta run ou acumulados entre runs.
3. Desbloquear condições correspondentes na Biblioteca de Lógica.
4. Persistir estado da Biblioteca para a próxima run.
5. Resetar multiplicadores de mercado da Persona (`multiplicadores = 1.0` para todos).

`GDD §11.2.3, §14.3.3`

---

## F10 — Interface e UX

**Objetivo:** Implementar toda a camada de interação com o jogador. A interface não é cosmética — é o único canal pelo qual o jogador programa e monitora seus sistemas defensivos.

**Entregável:** Editor de Entidade funcional, HUD completo com todos os inventários, feedback visual de estado e Modo Blueprint para diagnóstico de rede.

> Esta fase pode crescer **incrementalmente em paralelo com F6+**. Cada etapa abaixo pode ser implementada assim que os sistemas de backend correspondentes estiverem disponíveis.

---

### F10.1 — Editor de Entidade: Painel de Hardware

Implementar o painel de Hardware do Editor de Entidade:
- Exibição dos slots disponíveis por Chassis.
- Instalação/remoção de Cartas da `PastaDeDrivers` via arraste para slot compatível.
- Atualização em tempo real dos atributos derivados (dano, range, taxa de resfriamento) ao equipar/desequipar componentes.

`GDD §13.1.2`

---

### F10.2 — Editor de Entidade: Painel de Software (IDE)

Implementar o painel de Software:
- Criação, reordenação e remoção de Blocos de Código.
- Configuração de Condições por slot com seleção de operador (AND/OR).
- Seleção de `FiltroAlvo` por Bloco.
- Slider de timer com **feedback de custo térmico estimado em tempo real** (calor/segundo projetado).

`GDD §13.1.3, §8.3`

---

### F10.3 — Editor de Entidade: Painel de Status (Monitor)

Implementar o Monitor com leitura em tempo real:
- HP estrutural atual/máximo.
- Barra de Calor com gradiente visual (frio → quente → crítico).
- Buffer de Mana atual/máximo.
- Estado de Starvation (ícone ativo/inativo).
- Estado de Burnout.
- Timer restante até o próximo tick.

`GDD §13.1.1`

---

### F10.4 — Console da Torre e World-Space UI

Implementar o **ConsoleLog por entidade**: registro rolável dos últimos N eventos com timestamp — `GHOST_HEAT`, `FRIENDLY_FIRE`, `STARVATION`, `IDLE`, `EXECUTADO`.

Implementar **ícones de estado no espaço de mundo** (visíveis sem abrir o Editor):
- `🔗` — Starvation (escassez de mana local no buffer).
- `💀` — Burnout ativo.

`GDD §13.2.1, §13.2.2`

---

### F10.5 — Visualização de Calor nas Torres

Implementar o feedback visual progressivo de temperatura no sprite da estrutura:
- Gradiente de cor proporcional ao `calor_atual / calor_maximo`.
- Estados visuais distintos: frio (default), aquecendo, quente, crítico (pré-burnout), burnout (animação).
- Perceptível sem abrir o Editor — informação crítica de primeira linha.

`GDD §13.2.3`

---

### F10.6 — HUD Global: Barra de Recursos, Mochila e Sintetizador

Implementar as três regiões do HUD:

**Região superior:** contadores de Matéria, Ouro, Mana total (soma de buffers), Timer de sobrevivência regressivo, botão PAUSA.

**Região direita (Mochila):** grade de slots de Núcleos com contador `atual/capacidade_maxima`. Ao atingir o máximo, novos drops são descartados — incentiva processamento ativo.

**Ícone do Sintetizador:** status compacto (`Em processo: X%`, `Ocioso`, `Aguardando: N na fila`). Ao clicar, modal completo com progresso, fila e controles de fila.

`GDD §13.3.1, §13.3.2, §13.3.3`

---

### F10.7 — HUD Global: Pasta de Drivers

Implementar a faixa horizontal de Cartas na região inferior:
- Exibição de nome, tipo (`Físico`, `Mágico`, `Passivo`) e estado de cada Carta.
- Cartas instaladas marcadas como indisponíveis (sem remoção da faixa — visibilidade mantida).
- Interação de arraste → slot compatível no Editor.

`GDD §13.3.4`

---

### F10.8 — Modo Blueprint

Implementar a sobreposição visual de status energético no grid:

* **Aura Azul Neon:** Torres com o Consumo Automático de Mana ligado (`AUTO_CONSUME_ON`) e operando normalmente.
* **Pulsar Vermelho (Starving):** Torres ativas que estão com o buffer local esgotado e sem Mana disponível no Pool Global.
* **Tom Cinza Escuro (Disabled):** Torres com o Consumo Automático desligado (`AUTO_CONSUME_OFF`).

**Ativação:** automática ao entrar no modo de construção de qualquer estrutura ou por toggle manual de atalho.

**Diagnóstico de Starvation:** permite identificar instantaneamente quais torres estão sem operar por falta de energia, destacando-as visualmente com o status `STARVING` no HUD de depuração energética.

`GDD §4.4, §13.4`

---

### F10.9 — Pausa Tática: Sincronização e Hot-Reload

Implementar a Pausa Tática com congelamento **total** de todos os sistemas dependentes de tempo:

| Sistema | Comportamento em pausa |
|---------|----------------------|
| TickScheduler | Para — nenhum tick processado |
| Loop de Cooling | Para — calor não dissipa nem acumula |
| Movimentação de inimigos | Para — posições congeladas |
| Sintetizador Arcano | Para — progresso de compilação congela |
| Timer global da partida | Para |
| EventBus (eventos de UI) | Continua |
| Editor de Entidade | Continua — totalmente funcional |

Ao despausar: aplicar **Hot-Reload seguro** — novas configurações entram em vigor apenas no próximo reset de timer de cada entidade, nunca no tick em curso.

`GDD §2.3, §15.4`

---

*Fim do Plano de Implementação Macro — Arcane Firewall*
