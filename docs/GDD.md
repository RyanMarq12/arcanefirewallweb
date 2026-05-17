# **Arcane Firewall — Design & Architecture Document** {#arcane-firewall-—-design-&-architecture-document}

[**Arcane Firewall — Design & Architecture Document	1**](#arcane-firewall-—-design-&-architecture-document)

[1\. VISÃO GERAL E CONCEITO	5](#1.-visão-geral-e-conceito)

[1.1 Elevator Pitch & Premissa Narrativa	5](#1.1-elevator-pitch-&-premissa-narrativa)

[1.2 Pilares de Design	5](#1.2-pilares-de-design)

[1.3 Gênero e Público-Alvo	6](#1.3-gênero-e-público-alvo)

[1.4 Estética Visual	6](#1.4-estética-visual)

[2\. LOOP DE GAMEPLAY FUNDAMENTAL	6](#2.-loop-de-gameplay-fundamental)

[2.1 Ciclo Core (The Loop)	6](#2.1-ciclo-core-\(the-loop\))

[2.2 Ambiente e Tabuleiro (Grid Environment)	7](#2.2-ambiente-e-tabuleiro-\(grid-environment\))

[2.3 Dinâmica Temporal	8](#2.3-dinâmica-temporal)

[3\. ARQUITETURA DE ENTIDADES UNIVERSAL	8](#3.-arquitetura-de-entidades-universal)

[3.1 Modelo Dual: Hardware \+ Software	8](#3.1-modelo-dual:-hardware-+-software)

[3.2 O Ciclo de Processamento (Runtime Loop)	9](#3.2-o-ciclo-de-processamento-\(runtime-loop\))

[3.3 Agnosticismo de Alvo e Erros Lógicos	12](#3.3-agnosticismo-de-alvo-e-erros-lógicos)

[4\. SISTEMA DE RECURSOS E ECONOMIA	12](#4.-sistema-de-recursos-e-economia)

[4.1 Os Três Recursos Primários	13](#4.1-os-três-recursos-primários)

[4.2 Geração e Armazenamento de Mana	13](#4.2-geração-e-armazenamento-de-mana)

[4.3 Logística de Distribuição (Rede de Links)	14](#4.3-logística-de-distribuição-\(rede-de-links\))

[4.4 Visualização da Rede (Blueprint Mode)	14](#4.4-visualização-da-rede-\(blueprint-mode\))

[4.5 Espólios e Drops (Loot System)	15](#4.5-espólios-e-drops-\(loot-system\))

[5\. GESTÃO TÉRMICA (HEAT SYSTEM)	15](#5.-gestão-térmica-\(heat-system\))

[5.1 Geração de Calor em Bursts	16](#5.1-geração-de-calor-em-bursts)

[5.2 Resfriamento Passivo	16](#5.2-resfriamento-passivo)

[5.3 Superaquecimento e Burnout	17](#5.3-superaquecimento-e-burnout)

[5.4 Pipeline de Execução Completo (Frame Pipeline)	18](#5.4-pipeline-de-execução-completo-\(frame-pipeline\))

[6\. CATEGORIAS DE CONSTRUÇÃO (CHASSIS)	18](#6.-categorias-de-construção-\(chassis\))

[6.1 Chassis Baluarte (Ofensivo / Ativo)	18](#6.1-chassis-baluarte-\(ofensivo-/-ativo\))

[6.2 Chassis Conector (Logístico / Distribuidor)	19](#6.2-chassis-conector-\(logístico-/-distribuidor\))

[6.3 Chassis de Fluxo (Gerador de Tempo)	20](#6.3-chassis-de-fluxo-\(gerador-de-tempo\))

[6.4 Chassis de Sonda (Extrator de Veio)	20](#6.4-chassis-de-sonda-\(extrator-de-veio\))

[6.5 Chassis de Solo (Armadilha / Estático)	21](#6.5-chassis-de-solo-\(armadilha-/-estático\))

[6.6 Tabela Comparativa de Chassis	22](#6.6-tabela-comparativa-de-chassis)

[7\. COMPONENTES E ATRIBUTOS	22](#7.-componentes-e-atributos)

[7.1 Atributos Universais	23](#7.1-atributos-universais)

[7.2 Componentes de Ação Ofensivos	23](#7.2-componentes-de-ação-ofensivos)

[7.3 Componentes de Distribuição e Reparo	24](#7.3-componentes-de-distribuição-e-reparo)

[7.4 Componentes Geradores	25](#7.4-componentes-geradores)

[7.5 Componentes de Suporte — Sensores (Range)	26](#7.5-componentes-de-suporte-—-sensores-\(range\))

[7.6 Componentes de Suporte — Armazenamento (Buffers)	26](#7.6-componentes-de-suporte-—-armazenamento-\(buffers\))

[7.7 Componentes de Suporte — Refrigeração e Estrutura	27](#7.7-componentes-de-suporte-—-refrigeração-e-estrutura)

[7.8 Regras de Balanceamento Consolidadas	28](#7.8-regras-de-balanceamento-consolidadas)

[8\. SISTEMA DE INTELIGÊNCIA (BLOCOS E CONDIÇÕES)	29](#8.-sistema-de-inteligência-\(blocos-e-condições\))

[8.1 Blocos de Código	29](#8.1-blocos-de-código)

[8.2 Custo Térmico por Bloco	30](#8.2-custo-térmico-por-bloco)

[8.3 Slots de Condição	31](#8.3-slots-de-condição)

[8.4 Configuração de Target (Seletor de Alvo)	32](#8.4-configuração-de-target-\(seletor-de-alvo\))

[8.5 Pseudocódigo do Processamento de Blocos	33](#8.5-pseudocódigo-do-processamento-de-blocos)

[9\. META-GAME: SÍNTESE E FABRICAÇÃO	34](#9.-meta-game:-síntese-e-fabricação)

[9.1 A Biblioteca de Lógica (Progressão Permanente)	34](#9.1-a-biblioteca-de-lógica-\(progressão-permanente\))

[9.2 O Sintetizador Arcano (Fabricação em Run)	35](#9.2-o-sintetizador-arcano-\(fabricação-em-run\))

[9.3 Estabilização (A Escolha de Variante)	37](#9.3-estabilização-\(a-escolha-de-variante\))

[9.4 Drops Diretos (Boss Loot)	37](#9.4-drops-diretos-\(boss-loot\))

[9.5 Inventário de Componentes (Pasta de Drivers)	37](#9.5-inventário-de-componentes-\(pasta-de-drivers\))

[9.6 Núcleos Brutos (Hardware Loot)	38](#9.6-núcleos-brutos-\(hardware-loot\))

[**10\. SISTEMA DE IA DUPLA: DIRETOR & PERSONA	39**](#10.-sistema-de-ia-dupla:-diretor-&-persona)

[10.1 Arquitetura Geral	39](#10.1-arquitetura-geral)

[10.2 Papel do Diretor (Orquestrador Central)	40](#10.2-papel-do-diretor-\(orquestrador-central\))

[10.2.1 Responsabilidades	40](#10.2.1-responsabilidades)

[10.2.2 Estrutura de Dados do Pacote de Regras	40](#10.2.2-estrutura-de-dados-do-pacote-de-regras)

[10.2.3 Estrutura do Batch de Telemetria	41](#10.2.3-estrutura-do-batch-de-telemetria)

[10.3 Modos Especiais de Horda	41](#10.3-modos-especiais-de-horda)

[10.4 Camada de Comportamento da Persona	41](#10.4-camada-de-comportamento-da-persona)

[10.4.1 Os Dois Enums de Comportamento	42](#10.4.1-os-dois-enums-de-comportamento)

[10.4.2 Mecanismo de Sobrescrita (Override)	42](#10.4.2-mecanismo-de-sobrescrita-\(override\))

[10.5 Algoritmo de Compra Segura (The Safe-Loop)	42](#10.5-algoritmo-de-compra-segura-\(the-safe-loop\))

[Fase 1 — O Handshake (Recebimento das Regras)	43](#fase-1-—-o-handshake-\(recebimento-das-regras\))

[Fase 2 — Seleção Macro (Sorteio de Esquadrões)	43](#fase-2-—-seleção-macro-\(sorteio-de-esquadrões\))

[Fase 3 — Viabilidade Global e Distribuição de Verba (Safe Budgeting)	43](#fase-3-—-viabilidade-global-e-distribuição-de-verba-\(safe-budgeting\))

[Fase 4 — Compra Micro (Roleta de Custo-Benefício por Esquadrão)	44](#fase-4-—-compra-micro-\(roleta-de-custo-benefício-por-esquadrão\))

[Fase 5 — Compra de Unidades Soltas (O Ruído)	45](#fase-5-—-compra-de-unidades-soltas-\(o-ruído\))

[Fase 6 — Atualização de Mercado (Inflação Pós-Compra)	45](#fase-6-—-atualização-de-mercado-\(inflação-pós-compra\))

[10.6 Intenções de Esquadrão (Macro-Táticas)	46](#10.6-intenções-de-esquadrão-\(macro-táticas\))

[**11\. INIMIGOS E DINÂMICA DE ONDA	46**](#11.-inimigos-e-dinâmica-de-onda)

[11.1 Atributos Fixos e Tipos Imutáveis	46](#11.1-atributos-fixos-e-tipos-imutáveis)

[11.1.1 Atributos Universais de Unidade	46](#11.1.1-atributos-universais-de-unidade)

[11.1.2 Tags de Classificação	47](#11.1.2-tags-de-classificação)

[11.2 Espólios e Sistema de Drops	47](#11.2-espólios-e-sistema-de-drops)

[11.2.1 Fluxo de Drop	47](#11.2.1-fluxo-de-drop)

[11.2.2 Tabela de Drops por Categoria	48](#11.2.2-tabela-de-drops-por-categoria)

[11.2.3 Datasets (Coleta Silenciosa para Progressão Permanente)	48](#11.2.3-datasets-\(coleta-silenciosa-para-progressão-permanente\))

[11.3 Intenções de Esquadrão (Macro-Táticas)	49](#11.3-intenções-de-esquadrão-\(macro-táticas\))

[11.4 Intenções de Unidade (Micro-Comportamentos)	49](#11.4-intenções-de-unidade-\(micro-comportamentos\))

[11.4.1 Mutação por Luto (Retaliação)	49](#11.4.1-mutação-por-luto-\(retaliação\))

[11.4.2 Espalhamento por AoE (Dispersão)	50](#11.4.2-espalhamento-por-aoe-\(dispersão\))

[11.4.3 Comportamentos Padrão por Tag	50](#11.4.3-comportamentos-padrão-por-tag)

[11.5 Movimentação e Pathfinding Dinâmico	51](#11.5-movimentação-e-pathfinding-dinâmico)

[11.5.1 Flow Field Pathfinding	51](#11.5.1-flow-field-pathfinding)

[11.5.2 Movimentação Contínua (Steering Behaviours)	52](#11.5.2-movimentação-contínua-\(steering-behaviours\))

[11.5.3 Comportamento ao Bloqueio Total de Rota	52](#11.5.3-comportamento-ao-bloqueio-total-de-rota)

[11.5.4 Spawn e Distribuição de Entrada	53](#11.5.4-spawn-e-distribuição-de-entrada)

[**12\. ARQUITETURA TÉCNICA (AGNÓSTICA DE ENGINE)	53**](#12.-arquitetura-técnica-\(agnóstica-de-engine\))

[12.1 Spatial Hashing e Detecção de Proximidade	53](#12.1-spatial-hashing-e-detecção-de-proximidade)

[12.1.1 O Problema	53](#12.1.1-o-problema)

[12.1.2 Abordagem A — Cache por Evento de Zona (Torres)	54](#12.1.2-abordagem-a-—-cache-por-evento-de-zona-\(torres\))

[12.1.3 Abordagem B — Grade de Hash Espacial (Consultas Amplas)	55](#12.1.3-abordagem-b-—-grade-de-hash-espacial-\(consultas-amplas\))

[12.2 Desacoplamento Temporal (Staggered Ticks)	57](#12.2-desacoplamento-temporal-\(staggered-ticks\))

[12.2.1 O Problema	57](#12.2.1-o-problema)

[12.2.2 Arquitetura de Timer Individual	57](#12.2.2-arquitetura-de-timer-individual)

[12.2.3 Agendador por Fila de Prioridade (TickScheduler)	57](#12.2.3-agendador-por-fila-de-prioridade-\(tickscheduler\))

[12.3 Grid Manager e Separação Lógica/Visual	59](#12.3-grid-manager-e-separação-lógica/visual)

[12.3.1 Duas Camadas do Grid	59](#12.3.1-duas-camadas-do-grid)

[12.3.2 Estrutura da Célula Lógica	60](#12.3.2-estrutura-da-célula-lógica)

[12.3.3 Padrão Dirty Flag para Atualização Visual	60](#12.3.3-padrão-dirty-flag-para-atualização-visual)

[12.3.4 Validação de Construção	61](#12.3.4-validação-de-construção)

[12.4 Flow Field Pathfinding	62](#12.4-flow-field-pathfinding)

[12.4.1 Visão Geral	62](#12.4.1-visão-geral)

[12.4.2 Gerenciador de Flow Fields	62](#12.4.2-gerenciador-de-flow-fields)

[12.4.3 Política de Recalculo	63](#12.4.3-política-de-recalculo)

[12.4.4 Tratamento de Rota Bloqueada	64](#12.4.4-tratamento-de-rota-bloqueada)

[12.5 Comportamento de Enxame (Steering Behaviours)	64](#12.5-comportamento-de-enxame-\(steering-behaviours\))

[12.5.1 Modelo de Forças Combinadas	64](#12.5.1-modelo-de-forças-combinadas)

[12.5.2 Amplificação de Separação (Dispersão por AoE)	66](#12.5.2-amplificação-de-separação-\(dispersão-por-aoe\))

[12.5.3 Modo PROTEGER (Unidades de Suporte)	66](#12.5.3-modo-proteger-\(unidades-de-suporte\))

[12.6 Otimizações e Escalabilidade	67](#12.6-otimizações-e-escalabilidade)

[12.6.1 Object Pooling (Reutilização de Objetos)	67](#12.6.1-object-pooling-\(reutilização-de-objetos\))

[12.6.2 Separação de Atualização e Renderização	68](#12.6.2-separação-de-atualização-e-renderização)

[12.6.3 Comunicação por Event Bus (Desacoplamento de Sistemas)	68](#12.6.3-comunicação-por-event-bus-\(desacoplamento-de-sistemas\))

[**13\. INTERFACE E UX	69**](#13.-interface-e-ux)

[13.1 Editor de Entidade (The IDE)	70](#13.1-editor-de-entidade-\(the-ide\))

[13.1.1 Painel de Status (Monitor)	70](#13.1.1-painel-de-status-\(monitor\))

[13.1.2 Painel de Hardware (Blocos)	70](#13.1.2-painel-de-hardware-\(blocos\))

[13.1.3 Painel de Software (Lógica)	72](#13.1.3-painel-de-software-\(lógica\))

[13.2 Feedback Visual e Depuração	72](#13.2-feedback-visual-e-depuração)

[13.2.1 Console da Torre	73](#13.2.1-console-da-torre)

[13.2.2 Ícones de Estado no Mundo (World-Space UI)	74](#13.2.2-ícones-de-estado-no-mundo-\(world-space-ui\))

[13.2.3 Visualização de Calor nas Torres	74](#13.2.3-visualização-de-calor-nas-torres)

[13.3 HUD Global e Inventários	75](#13.3-hud-global-e-inventários)

[13.3.1 Barra de Recursos (Região Superior)	75](#13.3.1-barra-de-recursos-\(região-superior\))

[13.3.2 Mochila de Núcleos (Região Direita)	76](#13.3.2-mochila-de-núcleos-\(região-direita\))

[13.3.3 Sintetizador (Ícone de Status Compacto \+ Modal)	76](#13.3.3-sintetizador-\(ícone-de-status-compacto-+-modal\))

[13.3.4 Pasta de Drivers (Região Inferior — A Mão do Jogador)	77](#13.3.4-pasta-de-drivers-\(região-inferior-—-a-mão-do-jogador\))

[13.4 Modo Blueprint	78](#13.4-modo-blueprint)

[13.4.1 Ativação	78](#13.4.1-ativação)

[13.4.2 O que é Exibido	78](#13.4.2-o-que-é-exibido)

[13.4.3 Diagnóstico de Starvation	78](#13.4.3-diagnóstico-de-starvation)

[13.4.4 Implementação	79](#13.4.4-implementação)

[**14\. ALGORITMOS CHAVE (DETALHES ESTRUTURAIS)	80**](#14.-algoritmos-chave-\(detalhes-estruturais\))

[14.1 Fall-through Block Execution	80](#14.1-fall-through-block-execution)

[14.1.1 Especificação Completa	80](#14.1.1-especificação-completa)

[14.1.2 Casos de Borda Garantidos	82](#14.1.2-casos-de-borda-garantidos)

[14.1.3 Complexidade	83](#14.1.3-complexidade)

[14.2 Safe Budgeting da Persona	83](#14.2-safe-budgeting-da-persona)

[14.2.1 Invariantes Garantidos pelo Algoritmo	83](#14.2.1-invariantes-garantidos-pelo-algoritmo)

[14.2.2 Estrutura de Dados Completa	83](#14.2.2-estrutura-de-dados-completa)

[14.2.3 Função de Custo Mínimo de um Esquadrão	84](#14.2.3-função-de-custo-mínimo-de-um-esquadrão)

[14.2.4 Roleta Ponderada (Weighted Random)	84](#14.2.4-roleta-ponderada-\(weighted-random\))

[14.3 Dynamic Inflation System	85](#14.3-dynamic-inflation-system)

[14.3.1 Estado do Mercado	85](#14.3.1-estado-do-mercado)

[14.3.2 Algoritmo Completo	85](#14.3.2-algoritmo-completo)

[14.3.3 Propriedades do Sistema	86](#14.3.3-propriedades-do-sistema)

[14.4 Staggered Tick Scheduling	86](#14.4-staggered-tick-scheduling)

[14.4.1 Agendador por Min-Heap (Versão de Referência)	86](#14.4.1-agendador-por-min-heap-\(versão-de-referência\))

[14.4.2 Jitter de Inicialização	88](#14.4.2-jitter-de-inicialização)

[14.4.3 Tratamento de Timer Alterado pelo Jogador	88](#14.4.3-tratamento-de-timer-alterado-pelo-jogador)

[14.5 Spatial Query Optimization	89](#14.5-spatial-query-optimization)

[14.5.1 Escolha de Estrutura por Caso de Uso	89](#14.5.1-escolha-de-estrutura-por-caso-de-uso)

[14.5.2 Filtragem de Alvo (FilterTarget)	89](#14.5.2-filtragem-de-alvo-\(filtertarget\))

[14.5.3 Manutenção do HashSet de Range (Detecção de Entrada/Saída)	90](#14.5.3-manutenção-do-hashset-de-range-\(detecção-de-entrada/saída\))

[**15\. FLUXO PROCESSUAL E CASOS DE BORDA	91**](#15.-fluxo-processual-e-casos-de-borda)

[15.1 Geração de Mapa e Inicialização	91](#15.1-geração-de-mapa-e-inicialização)

[15.1.1 Máquina de Estados de Inicialização	91](#15.1.1-máquina-de-estados-de-inicialização)

[15.1.2 Validação de Mapa Gerado	94](#15.1.2-validação-de-mapa-gerado)

[15.2 Ciclo de Horda (Máquina de Estados Central)	94](#15.2-ciclo-de-horda-\(máquina-de-estados-central\))

[15.2.1 Estados do Jogo	94](#15.2.1-estados-do-jogo)

[15.2.2 Diagrama de Transições	95](#15.2.2-diagrama-de-transições)

[15.2.3 Processamento do INTERVALO\_HORDA	96](#15.2.3-processamento-do-intervalo_horda)

[15.2.4 Processamento do Spawn	97](#15.2.4-processamento-do-spawn)

[15.3 Tratamento de Falhas (Casos de Borda Críticos)	98](#15.3-tratamento-de-falhas-\(casos-de-borda-críticos\))

[15.3.1 Ghost Heat (Null Reference de Alvo)	98](#15.3.1-ghost-heat-\(null-reference-de-alvo\))

[15.3.2 Friendly Fire	98](#15.3.2-friendly-fire)

[15.3.3 Energy Leak (Distribuidor Mal Configurado)	99](#15.3.3-energy-leak-\(distribuidor-mal-configurado\))

[15.3.4 Starvation (Falha de Rede de Mana)	100](#15.3.4-starvation-\(falha-de-rede-de-mana\))

[15.3.5 Burnout Progressivo	101](#15.3.5-burnout-progressivo)

[15.4 Sincronização de Estado Durante a Pausa Tática	101](#15.4-sincronização-de-estado-durante-a-pausa-tática)

[15.4.1 O Que Para e O Que Continua	101](#15.4.1-o-que-para-e-o-que-continua)

[15.4.2 Hot-Reload Seguro ao Despausar	102](#15.4.2-hot-reload-seguro-ao-despausar)

[15.4.3 Diluição de Processamento Pesado (Processamento em Chunks)	103](#15.4.3-diluição-de-processamento-pesado-\(processamento-em-chunks\))

## **1\. VISÃO GERAL E CONCEITO** {#1.-visão-geral-e-conceito}

### **1.1 Elevator Pitch & Premissa Narrativa** {#1.1-elevator-pitch-&-premissa-narrativa}

Arcane Firewall é um jogo de estratégia e sobrevivência que combina Tower Defense com lógica de programação e automação. O jogador assume o papel de um engenheiro de software reencarnado em um mundo de fantasia, onde sua única arma é a estruturação lógica de sistemas defensivos autônomos.

**Premissa narrativa:** Um programador sofre um infarto aos 28 anos devido ao burnout em uma startup. Em seu pós-vida, é convocado para proteger uma nação mágica contra os exércitos do Rei Demônio. Sua magia não funciona por encantamentos verbais — funciona pela estruturação lógica de condições, recursos e comportamentos. O campo de batalha é tratado como um grid de memória; os inimigos, como bugs que tentam corromper o sistema (o Reino).

---

### **1.2 Pilares de Design** {#1.2-pilares-de-design}

**Lógica como Arma** O jogador não atira. Ele escreve as condições para que o tiro aconteça. A eficácia da defesa depende inteiramente da qualidade do "código" inserido nas torres.

**Sobrevivência Temporal** O objetivo é sobreviver por um tempo determinado, não eliminar todos os inimigos. O relógio é implacável e define o ritmo da tensão.

**Tempo Real Imutável** Não existe aceleração de tempo. Um segundo no jogo é um segundo real. O jogador pode pausar para planejar, mas a execução é sempre tempo real constante — simulando o terror de depurar um sistema em produção.

**Micro-Gestão de Espaço** O foco está em um grid limitado. Cada célula é valiosa. A otimização do espaço físico é tão importante quanto a otimização do código.

**Custo Real de Complexidade** Todo código tem um custo térmico. Condições mais granulares e timers mais curtos geram mais calor. O jogador é constantemente forçado a balancear precisão lógica contra estabilidade física da torre.

---

### **1.3 Gênero e Público-Alvo** {#1.3-gênero-e-público-alvo}

| Atributo | Definição |
| ----- | ----- |
| Gênero Primário | Tower Defense / Automation Strategy |
| Sub-Gênero | Survival temporal (resistir ao relógio, não zerar o mapa) |
| Referências de Design | Factorio (automação e logística), Zachtronics (lógica como mecânica central), Vampire Survivors (progressão de ondas e sobrevivência) |
| Público-Alvo | Programadores, estudantes de TI, desenvolvedores e entusiastas de jogos de lógica e automação |

---

### **1.4 Estética Visual** {#1.4-estética-visual}

* **Estilo:** Pixel Art retro com limitação extrema — sprites de entidades com até 8×8 pixels  
* **Perspectiva:** Top-down frontal ortogonal (não isométrica). Remete a editores de nível e IDEs antigas  
* **Paleta:** Alto contraste, fundo preto predominante (estilo terminal/IDE). Cores neon para fluxo de mana, calor e estados de erro  
* **Tema:** "Fantasia via Código" — runas parecem diagramas de fluxo; magia parece eletricidade; a interface se assemelha a um debugger de batalha

---

## **2\. LOOP DE GAMEPLAY FUNDAMENTAL** {#2.-loop-de-gameplay-fundamental}

### **2.1 Ciclo Core (The Loop)** {#2.1-ciclo-core-(the-loop)}

O jogo opera em um ciclo contínuo de cinco estados que se retroalimentam:

\[ ANÁLISE \] → \[ CONSTRUÇÃO \] → \[ PROGRAMAÇÃO \] → \[ EXECUÇÃO \] → \[ COLETA \]  
      ↑                                                               │  
      └───────────────────────────────────────────────────────────────┘

**Análise e Construção (Setup)** O jogador utiliza Matéria (recurso estrutural) para construir a infraestrutura básica via interface de construção: Torres (Chassis), Muros e Geradores. Esta etapa é determinística — o jogador sempre tem as ferramentas para criar o labirinto e estabelecer pontos de defesa. A posição de cada estrutura define o Flow Field dos inimigos.

**Programação e Configuração (Logic Injection)** O jogador acessa o interior das estruturas para configurar comportamentos em dois níveis:

* **Software:** Aplica condições lógicas da Biblioteca Global (conhecimento permanente desbloqueado progressivamente via Datasets)  
* **Hardware:** Equipa Cartas de Componente que modificam os atributos físicos da torre (dano, alcance, calor, armazenamento)

**Execução em Tempo Real (Runtime)** O tempo corre de forma imutável. As torres executam seus ciclos baseados no Timer configurado individualmente. O jogador monitora calor e fluxo de mana, intervindo apenas em emergências.

**Coleta e Engenharia (Processing Queue)** Inimigos dropam Matéria, Ouro e Núcleos Brutos. O jogador acessa o Sintetizador Arcano para processar Núcleos em novos Componentes. Este é um gargalo estratégico intencional: o processamento é single-thread (um por vez), forçando o jogador a priorizar ativamente durante o combate.

**Recompensa Direta (Boss Drop)** Chefes e Elites dropam Cartas de Componente prontas, pulando custo e tempo de fabricação.

---

### **2.2 Ambiente e Tabuleiro (Grid Environment)** {#2.2-ambiente-e-tabuleiro-(grid-environment)}

**Perspectiva e Câmera** Top-down frontal ortogonal. Câmera fixa (ou com rolagem mínima), focada na gestão densa de um espaço limitado.

**O Grid** Todo o mapa é dividido em células quadradas. Cada célula possui um estado lógico mantido em memória central:

| Estado | Descrição |
| ----- | ----- |
| `EMPTY` | Livre para construção ou passagem de inimigos |
| `BLOCKED` | Obstáculo natural permanente ou construção do jogador |
| `RESOURCE` | Veio de cristal ou sucata — requer Chassis de Extração para uso |

**Elementos do Ambiente**

* **Barreiras Naturais:** Geradas proceduralmente na inicialização do mapa. Definem choke points naturais e forçam o jogador a adaptar a defesa ao layout único de cada run  
* **Recursos Mineráveis:** Obstáculos removíveis (árvores, pedras) que geram Matéria ao serem eliminados e liberam células `BLOCKED` → `EMPTY`  
* **Veios de Cristal:** Células `RESOURCE` imutáveis de alta prioridade. Obrigam o jogador a construir Extratores exatamente sobre elas para geração rápida de Mana, criando pontos vulneráveis estratégicos que precisam ser ativamente defendidos

**Geração Procedural de Mapa** Cada mapa é gerado a partir de uma seed. O algoritmo determina na ordem:

1. Distribuição de obstáculos naturais e barreiras  
2. Posicionamento dos Veios de Cristal  
3. Definição dos pontos de spawn de inimigos (bordas do mapa)  
4. Posicionamento do Núcleo defensivo (objetivo a ser protegido)  
5. Cálculo do Flow Field inicial baseado no layout resultante

---

### **2.3 Dinâmica Temporal** {#2.3-dinâmica-temporal}

**Tempo Real Absoluto** A simulação ocorre em tempo real estrito (1:1). Não existe mecânica de acelerar o tempo. Esta decisão é intencional: simula a pressão de monitorar um sistema em produção onde erros têm consequências imediatas.

**Pausa Tática (Coding Mode)** O jogador pode pausar a simulação a qualquer momento. Durante a pausa:

* Alteração de lógica e troca de Componentes em qualquer torre  
* Gerenciamento da fila do Sintetizador  
* Análise do estado do grid e da rede de mana sem risco de Game Over imediato

Ao despausar, o comportamento de retomada segue a regra de **hot-reload seguro**: torres em mid-cycle completam o ciclo atual com os parâmetros anteriores antes de adotar as novas configurações. Isso garante que não haja execução parcial de lógica mesclada.

---

## **3\. ARQUITETURA DE ENTIDADES UNIVERSAL** {#3.-arquitetura-de-entidades-universal}

Toda entidade ativa do jogo — torre de canhão, gerador de mana, distribuidor logístico ou armadilha — opera sob o mesmo ciclo de processamento. Não há distinção de classe em nível de runtime loop. A diferença entre entidades está na configuração do seu Hardware (o que fazem) e Software (quando fazem).

---

### **3.1 Modelo Dual: Hardware \+ Software** {#3.1-modelo-dual:-hardware-+-software}

┌──────────────────────────────────────────────────────┐  
│                      ENTIDADE                        │  
├─────────────────────────┬────────────────────────────┤  
│   HARDWARE (Corpo)      │   SOFTWARE (Mente)         │  
│   Define O QUE faz      │   Define QUANDO e EM QUEM  │  
│   Chassis \+ Slots       │   Blocos \+ Condições        │  
│   Imutável em runtime   │   Configurável a qualquer  │  
│                         │   momento (com pausa)       │  
└─────────────────────────┴────────────────────────────┘

**Hardware (O Corpo — Payload)** Define a função imutável da entidade. É determinado pelo Chassis e pelos Componentes em seus slots físicos.

* Determina o tipo de ação (disparar projétil, gerar recurso, distribuir mana, reparar estrutura)  
* Define limites físicos base (HP, capacidade de armazenamento)  
* Possui número finito de slots para Componentes que alteram atributos  
* Não pode ser modificado sem destruir e reconstruir a estrutura

**Software (A Mente — Logic)** Define o gatilho da ação. Totalmente configurável pelo jogador.

* Composto por Blocos de Comportamento organizados em cascata de prioridade  
* Cada Bloco contém Condições lógicas (quantidade ilimitada por bloco)  
* Opera em Fall-through: tenta Bloco 1 → se falhar, tenta Bloco 2 → e assim sucessivamente  
* Não altera o que a torre faz; apenas decide o momento e o alvo da ação

**Exemplo de separação de responsabilidades:**

Um Sensor Espacial instalado em uma Torre de Tiro aumenta o alcance do projétil. O mesmo Sensor instalado em um Gerador permite que o Gerador detecte inimigos como dado para o Software — mas não habilita o Gerador a disparar, pois ele não possui Hardware de armas. O Chassis define o universo do possível; o Software define o que é executado dentro desse universo.

---

### **3.2 O Ciclo de Processamento (Runtime Loop)** {#3.2-o-ciclo-de-processamento-(runtime-loop)}

A lógica das entidades não é avaliada continuamente. O processamento ocorre em ticks discretos, controlados por um Timer individual configurável pelo jogador (0.5s a 10.0s). Quando o timer zera, o ciclo abaixo é executado integralmente.

**Diagrama do Ciclo:**

TIMER ZERA  
     │  
     ▼  
┌───────────┐  
│   SCAN    │  Hardware coleta dados do ambiente:  
│  (Input)  │  · Entidades no raio de alcance (via Spatial Query)  
│           │  · Status de mana do buffer local  
│           │  · HP de aliados próximos (se sensor configurado)  
│           │  → Gera Calor de Operação (fixo, sempre cobrado)  
└─────┬─────┘  
      │  
      ▼  
┌───────────┐  
│   CHECK   │  Processamento em Cascata (Fall-through):  
│  (Lógica) │  
│           │  Para cada Bloco na lista de prioridade:  
│           │    · Avalia condições com operador AND ou OR  
│           │    · Gera Calor de Software (cobrado independente do resultado)  
│           │    · Se TRUE  → avança para TARGET com este Bloco  
│           │    · Se FALSE → tenta o próximo Bloco  
│           │  
│           │  Se nenhum Bloco passar → estado IDLE (só calor residual)  
└─────┬─────┘  
      │ (bloco aprovado)  
      ▼  
┌───────────┐  
│  TARGET   │  Filtragem de Alvo:  
│ (Seleção) │  · Aplica filtro de prioridade do Bloco aprovado  
│           │    (ex: Menor HP, Mais Próximo, Mais Rápido)  
│           │  · Se alvo encontrado → avança para EXECUTE  
│           │  · Se NULL (Ghost Heat) → aborta aqui  
│           │    Calor de Software já pago; NÃO consome Mana  
│           │    NÃO gera Calor de Ativação  
└─────┬─────┘  
      │ (alvo válido)  
      ▼  
┌───────────┐  
│  EXECUTE  │  Execução da Ação:  
│  (Output) │  · Dispara o efeito do Hardware (projétil, cura, transmissão)  
│           │  · Deduz Mana do Buffer Local  
│           │  · Gera Calor de Ativação  
└─────┬─────┘  
      │  
      ▼  
RESET DO TIMER

**Pseudocódigo do Ciclo Completo:**

function OnTimerTick(entity):

    // FASE 1 — SCAN  
    nearby \= SpatialQuery(entity.position, entity.sensor\_radius)  
    entity.heat \+= entity.sensor.heat\_cost

    // FASE 2 — CHECK (Fall-through)  
    for each block in entity.active\_blocks:

        block\_heat \= sum(condition.heat\_cost for condition in block.conditions)  
        entity.heat \+= block\_heat

        condition\_result \= EvaluateConditions(  
            block.conditions,  
            block.logic\_operator,  // AND | OR  
            nearby  
        )

        if condition\_result \== FALSE:  
            continue  // tenta o próximo bloco

        // FASE 3 — TARGET  
        target \= FilterTarget(nearby, block.target\_priority)

        if target \== NULL:  
            break  // Ghost Heat — calor pago, sem ação, sem mana gasta

        // FASE 4 — EXECUTE  
        ExecuteHardwareAction(entity, target)  
        entity.mana  \-= entity.action\_mana\_cost  
        entity.heat  \+= entity.action\_heat\_cost  
        break  // apenas um Bloco é executado por tick

    // FASE 5 — RESET  
    entity.timer \= entity.timer\_config

**Tabela de Custo Térmico por Fase:**

| Fase | Calor Gerado | Condição de Cobrança |
| ----- | ----- | ----- |
| Scan | Fixo (definido pelo componente sensor) | Sempre, a cada tick |
| Check (por condição avaliada) | Variável (definido pela gema/condição) | Sempre que o Bloco é tentado |
| Execute (Ativação do Hardware) | Variável (definido pelo componente de ação) | Apenas se a ação ocorre |

**Nota de Design:** O calor de Check é cobrado mesmo quando o Bloco falha. Um jogador que empilha Blocos desnecessários ativos paga calor por todos eles a cada tick, mesmo que nenhum dispare. Isso cria um custo direto para configurações impensadas.

---

### **3.3 Agnosticismo de Alvo e Erros Lógicos** {#3.3-agnosticismo-de-alvo-e-erros-lógicos}

O sistema de mira é completamente neutro. As variáveis do Software não distinguem "aliado" de "inimigo" — elas processam apenas dados de entidades. O jogador é inteiramente responsável pela semântica das condições que configura.

**Consequências do Agnosticismo:**

| Erro de Configuração | Comportamento Resultante |
| ----- | ----- |
| `Alvo: Aliado` em Torre de Canhão | Friendly Fire — ataca estruturas do próprio jogador |
| `Alvo: Inimigo` em Distribuidor de Mana | Energy Leak — transfere mana para os inimigos |
| Condição `TRUE`, alvo desapareceu antes do Execute | Ghost Heat — calor pago, mana economizada, sem ação |
| Bloco com condição impossível mantido ativo | Calor desperdiçado a cada tick sem nenhum efeito |

**Ghost Heat (Null Reference):** Ocorre quando as Condições avaliam TRUE, mas o filtro de Target não encontra alvo válido no momento do Execute (ex: inimigo morreu no mesmo tick). A torre gera Calor de Software normalmente, mas não executa a ação e não gasta Mana. Em timers curtos com muitos Blocos ativos, isso pode causar superaquecimento sem que um único projétil tenha sido disparado — um comportamento análogo a um loop infinito consumindo CPU sem produzir output.

**Princípio de Design:**

O sistema não protege o jogador de si mesmo. Um código mal escrito tem consequências mecânicas reais e mensuráveis — desperdício de mana, superaquecimento, ataque às próprias estruturas. Erros de lógica se comportam como bugs em produção: silenciosos, custosos e de difícil diagnóstico sem as ferramentas certas.

A interface de depuração (descrita na Seção 13\) é a resposta direta a esse princípio: o jogador precisa de ferramentas para inspecionar o estado de cada entidade e identificar onde o sistema está falhando.

---

## **4\. SISTEMA DE RECURSOS E ECONOMIA** {#4.-sistema-de-recursos-e-economia}

A economia do jogo rejeita o modelo tradicional de RPG onde recursos regeneram passivamente com o tempo. Cada unidade de recurso gasta deve ter sido produzida, armazenada e transportada por estruturas físicas no grid. Se a rede de suprimentos falhar, as defesas param — independente da qualidade do código nas torres.

---

### **4.1 Os Três Recursos Primários** {#4.1-os-três-recursos-primários}

| Recurso | Natureza | Origem | Função Principal |
| ----- | ----- | ----- | ----- |
| **Matéria** | Estrutural / Hardware | Drop de inimigos, remoção de obstáculos do mapa | Construir o corpo físico de torres, muros e geradores |
| **Ouro** | Serviço / Investimento | Drop de inimigos, recompensa por ondas completas | Pagar processamento no Sintetizador; comprar upgrades globais |
| **Mana** | Energético / Combustível | Gerado exclusivamente por estruturas de produção | Combustível por disparo das torres; estabilização de componentes mágicos |

Estes três recursos nunca são intercambiáveis entre si. Matéria não constrói lógica; Ouro não alimenta torres; Mana não ergue muros.

---

### **4.2 Geração e Armazenamento de Mana** {#4.2-geração-e-armazenamento-de-mana}

A Mana é tratada como um fluido físico — análogo a eletricidade em um circuito. Ela não existe como valor global; precisa ser gerada localmente, estocada no buffer da estrutura e depois transportada.

**Dois tipos de Chassis Geradores:**

**Chassis de Sonda (Extrator de Veio)** Deve ser construído obrigatoriamente sobre células `RESOURCE` (Veios de Cristal) do grid. O componente típico utilizado neste chassis é o **Extrator de Leyline**.

* Alta taxa de geração por ciclo  
* Posição fixa — obriga o jogador a expandir a defesa para áreas potencialmente perigosas apenas para proteger a fonte energética  
* O veio se esgota após uso contínuo e demora a se regenerar naturalmente  
* **Risco crítico:** Se o jogador não desativar o Extrator após o esgotamento do veio, a estrutura continua executando seu ciclo de tick, pagando Calor de Verificação sem produzir nenhuma Mana — um desperdício térmico silencioso

**Chassis de Fluxo (Produção Passiva)** Converte "tempo" ou "matéria" em Mana (ou vice-versa) via rituais automatizados ou maquinário, sem depender de veios. Pode ser construído sobre qualquer célula `EMPTY`. O componente típico utilizado para mana neste chassis é o **Templo de Conversão**.

* Geração extremamente lenta (Trickle Charge)  
* Não depende de posição especial no grid — total liberdade de posicionamento  
* Inviável como fonte primária para defesas pesadas; serve apenas como backup ou para alimentar torres de baixíssimo consumo

---

### **4.3 Logística de Distribuição (Rede de Links)** {#4.3-logística-de-distribuição-(rede-de-links)}

Geradores não enviam Mana globalmente. Eles enchem apenas seu próprio buffer interno. Para mover essa energia até as torres que precisam dela, o jogador deve construir uma rede física de Distribuidores (através de Chassis Conector).

**Princípio do Link Logístico:** Distribuidores buscam alvos dinamicamente via filtro de software. Quando uma estrutura é construída, o jogo exibe as conexões possíveis (âncoras visuais). Durante a execução, o distribuidor mais próximo de um gerador (que seja processado primeiro) puxa a mana disponível e verifica seus alvos (targets). Se o alvo for outro distribuidor, a mana é passada adiante. Se for uma torre específica, ele a abastece. Esse fluxo gera Calor de Ativação no Distribuidor pelo esforço de bombeamento.

**Regra de Alcance:** A rede de transmissão só é válida se o raio de alcance do Distribuidor tocar simultaneamente a estrutura de origem da qual está puxando (um Gerador, ou um Distribuidor anterior na cadeia) e as estruturas de destino (uma Torre, ou o próximo Distribuidor). O jogador deve construir cadeias para cobrir grandes distâncias:

\[Gerador\] ──alcance──▶ \[Distribuidor A\] ──alcance──▶ \[Distribuidor B\] ──alcance──▶ \[Torre\]

**Falha de Rede (Starvation):** Se qualquer elo desta cadeia for destruído, as torres à frente do elo quebrado param de receber Mana. O sistema não redireciona automaticamente — o jogador precisa reparar ou replanejar o roteamento manualmente criando novos distribuidores ou modificando o software para escolher outros alvos

---

### **4.4 Visualização da Rede (Blueprint Mode)** {#4.4-visualização-da-rede-(blueprint-mode)}

As conexões de distribuição são invisíveis durante o combate normal para não poluir a visão do grid com inimigos em movimento.

**Modo Blueprint** é ativado ao selecionar um Distribuidor ou ao entrar no modo de construção. Neste modo:

* Linhas (fios de energia) são desenhadas conectando todas as estruturas dentro do raio de alcance que possuem lógica de transferência ativa  
* O jogador pode identificar visualmente gaps na rede ("por que aquela torre não recebe Mana? — o fio não chega até ela")  
* Útil para depurar casos de Starvation silenciosa

---

### **4.5 Espólios e Drops (Loot System)** {#4.5-espólios-e-drops-(loot-system)}

**Drops automáticos ao derrotar inimigos:**

| Item | Tipo | Descrição |
| ----- | ----- | ----- |
| Matéria | Recurso comum | Coletado automaticamente |
| Ouro | Recurso comum | Coletado automaticamente |
| Núcleo Bruto | Item físico (inventário) | Blueprint necessário para criar Componentes no Sintetizador |
| Carta Pronta | Item raro (Chefes/Elites) | Componente já fabricado, pula custo e tempo de processamento |

**Coleta de Dados (Datasets):** Inimigos não dropam "lógica" fisicamente. O sistema registra silenciosamente comportamento e mortes durante a partida. Esses dados são processados apenas no Relatório Pós-Jogo para desbloquear novas condições de Software na Biblioteca Global permanentemente. Este é o único vetor de progressão permanente entre runs.

---

## **5\. GESTÃO TÉRMICA (HEAT SYSTEM)** {#5.-gestão-térmica-(heat-system)}

O Calor é o subproduto direto do processamento computacional das entidades. Ele limita a ambição do jogador: código complexo e timers curtos têm um custo físico real que pode destruir a própria torre. A gestão térmica é a tradução mecânica do custo energético de software em hardware.

---

### **5.1 Geração de Calor em Bursts** {#5.1-geração-de-calor-em-bursts}

O Calor não é acumulado de forma contínua. Ele é gerado em **picos instantâneos** no exato tick em que o Timer zera. Entre os ticks, o calor apenas diminui via resfriamento passivo.

O burst térmico de um tick é a soma de três camadas:

**Camada 1 — Calor de Operação (Scan)** Custo fixo dos componentes sensores. Um sensor de longo alcance gera mais calor por simplesmente ligar e varrer o grid do que um sensor básico — independentemente de encontrar inimigos ou não. Este calor é sempre cobrado enquanto a entidade estiver ativa.

**Camada 2 — Calor de Software (Check)** Cada Condição avaliada dentro de um Bloco adiciona seu valor de calor à soma do tick. Se o Bloco 1 falha e o sistema tenta o Bloco 2, o calor das condições de ambos os blocos é cobrado. Blocos ativos desnecessários são dinheiro térmico jogado fora.

**Camada 3 — Calor de Ativação (Execute)** Cobrado apenas se a ação for efetivamente executada (Check TRUE \+ Target válido). Representa o esforço físico do Hardware ao disparar, curar ou transmitir.

**Fórmula do Burst Térmico por tick:**

burst \= calor\_sensor

      \+ soma(calor de cada condição em cada Bloco tentado)

      \+ calor\_ativacao  (apenas se Execute ocorrer)

---

### **5.2 Resfriamento Passivo** {#5.2-resfriamento-passivo}

Cada entidade possui uma **taxa de resfriamento passivo** expressa em pontos de calor removidos por segundo. Este resfriamento ocorre continuamente, independente do estado da torre.

**Equação de estado térmico entre ticks:**

calor\_atual \= max(0, calor\_atual \- (taxa\_resfriamento × tempo\_decorrido))

**A relação entre Timer e Resfriamento é o coração do balanceamento térmico:**

| Configuração | Comportamento |
| ----- | ----- |
| Timer curto (0.5s) \+ código complexo | Pouco tempo para dissipar entre bursts → superaquecimento rápido |
| Timer curto (0.5s) \+ código simples | Burst pequeno, dissipa antes do próximo tick → operação estável |
| Timer longo (5.0s) \+ código complexo | Muito tempo para dissipar → viabiliza lógica pesada sem superaquecimento |
| Timer longo (5.0s) \+ código simples | Subutiliza a capacidade térmica; pode não ser reativo o suficiente |

O jogador precisa calibrar o Timer de cada torre individualmente, considerando o somatório de calor do seu código específico e a taxa de resfriamento dos seus componentes instalados.

---

### **5.3 Superaquecimento e Burnout** {#5.3-superaquecimento-e-burnout}

Ao atingir 100% da capacidade térmica, a entidade entra em estado de **Burnout**.

**Comportamento em Burnout:**

* A torre **não para de funcionar**. Ela continua executando seus ticks normalmente  
* A cada segundo mantida em 100% de calor, a estrutura sofre dano físico direto em seu HP  
* O jogador pode deliberadamente sacrificar o HP da torre para manter uma cadência de fogo desesperada em situações críticas

**Esta decisão de design é intencional:** não existe "circuit breaker" automático. O sistema confia que o jogador tomou uma decisão consciente ao deixar a torre superaquecer — ou que cometeu um erro que terá consequências estruturais.

**Feedback Visual:** Torres aproximando-se do limite térmico emitem indicadores visuais progressivos (variação de cor, partículas de fumaça) para que o jogador possa identificar rapidamente quais estruturas precisam de intervenção sem inspecionar cada uma individualmente.

---

### **5.4 Pipeline de Execução Completo (Frame Pipeline)** {#5.4-pipeline-de-execução-completo-(frame-pipeline)}

O ciclo completo de uma entidade a cada frame/tick pode ser expresso como:

A cada frame:

    calor\_atual \-= taxa\_resfriamento × delta\_tempo

    timer\_atual \-= delta\_tempo

    se timer\_atual \<= 0:

        ExecutarTick()         // Seção 3.2

        timer\_atual \= timer\_configurado

    se calor\_atual \>= calor\_maximo:

        hp \-= dano\_burnout × delta\_tempo  // Burnout ativo

Este pipeline garante que o resfriamento sempre ocorre antes do próximo burst, e que o dano por burnout é contínuo enquanto o estado persistir.

---

## **6\. CATEGORIAS DE CONSTRUÇÃO (CHASSIS)** {#6.-categorias-de-construção-(chassis)}

O Chassis é o corpo físico de uma estrutura. Ele define sua função imutável, seus limites de slot, seu HP base e suas restrições de posicionamento. Um mesmo Chassis pode desempenhar funções radicalmente diferentes dependendo dos Componentes instalados — mas jamais pode executar uma função que seu Chassis não suporte.

Existem cinco Chassis padrão, cada um cobrindo um caso de uso fundamental:

---

### **6.1 Chassis Baluarte (Ofensivo / Ativo)** {#6.1-chassis-baluarte-(ofensivo-/-ativo)}

Corpo padrão para torres de ataque. Possui sistemas de rotação para rastrear alvos em movimento e suporte para hardware de disparo.

**Lógica de Execução:** Target-based. Busca alvos dinamicamente com base no software configurado (condições e filtros de prioridade) para disparar suas armas. 

**Slots:**

| Tipo de Slot | Quantidade | Restrição |
| ----- | ----- | ----- |
| Ação Ofensiva | 1 | Exclusivo — apenas componentes ofensivos |
| Sensor de Range | 1 | Obrigatório para o Software funcionar |
| Armazenamento | 1 | Munição ou Mana |
| Suporte (livre) | 2 | Dissipadores, Vida ou Armazenamento adicional |

**Progressão típica:** O Baluarte começa com uma Besta simples e um Baú de Madeira. No final da run, o mesmo corpo pode abrigar um Cânon de Plasma e um Banco de Mana. O Chassis não evolui — os Componentes dentro dele evoluem.

---

### **6.2 Chassis Conector (Logístico / Distribuidor)** {#6.2-chassis-conector-(logístico-/-distribuidor)}

Corpo leve focado em transmissão de energia e matéria. Baixa blindagem, alta conectividade.

**Lógica de Execução:** Target-based. Tanto pra reparos quanto pra distribuidor de mana

**Slots:**

| Tipo de Slot | Quantidade | Restrição |
| ----- | ----- | ----- |
| Ação de Distribuição | 1 | Exclusivo — apenas componentes de distribuição |
| Armazenamento | 1 | Buffer de passagem |
| Suporte (livre) | 2 | Sensores (para alcançar torres distantes) ou Dissipadores |

**Nota de design:** O alcance do componente de Distribuição instalado define o comprimento máximo do "fio" de conexão. Um Conector com sensor de longo alcance pode cobrir distâncias maiores na rede, mas paga mais Calor de Operação por isso.

---

### **6.3 Chassis de Fluxo (Gerador de Tempo)** {#6.3-chassis-de-fluxo-(gerador-de-tempo)}

Estrutura robusta e imóvel que abriga mecanismos de produção passiva (pêndulos, rituais, osciladores).

**Lógica de Execução:** No-Target (executa a ação sobre si mesmo — gera recurso diretamente no seu buffer)

**Slots:**

| Tipo de Slot | Quantidade | Restrição |
| ----- | ----- | ----- |
| Ação de Geração | 1 | Exclusivo — apenas componentes geradores |
| Armazenamento | 1 | Onde o recurso gerado é estocado |
| Suporte (livre) | 1 | — |

**Restrição de posicionamento:** Livre no grid (qualquer célula `EMPTY`). Não depende de Veios.

---

### **6.4 Chassis de Sonda (Extrator de Veio)** {#6.4-chassis-de-sonda-(extrator-de-veio)}

Chassis especializado com âncora de solo. Só pode ser construído sobre células `RESOURCE`.

**Lógica de Execução:** No-Target (extrai diretamente do tile subjacente para o próprio buffer)

**Slots:**

| Tipo de Slot | Quantidade | Restrição |
| ----- | ----- | ----- |
| Ação de Extração | 1 | Exclusivo — apenas componentes extratores |
| Armazenamento | 1 | Buffer do recurso extraído |
| Suporte (livre) | 1 | — |

**Restrição de posicionamento:** Apenas sobre células `RESOURCE`. Tentativa de construção em célula `EMPTY` ou `BLOCKED` é inválida.

**Risco operacional:** Se o Veio se esgota e o Extrator continua ativo, ele continua executando ticks e pagando Calor de Operação sem produzir nada — comportamento análogo a tentar ler de um arquivo já fechado.

---

### **6.5 Chassis de Solo (Armadilha / Estático)** {#6.5-chassis-de-solo-(armadilha-/-estático)}

Plataforma rente ao chão. Não possui sistema de rotação e não busca alvos à distância — processa apenas o que passa fisicamente sobre ele.

**Lógica de Execução:** No-Target (área de efeito fixa na própria posição)

**Slots:**

| Tipo de Slot | Quantidade | Restrição |
| ----- | ----- | ----- |
| Ação Ofensiva de Contato | 1 | Exclusivo — apenas componentes de contato/área |
| Armazenamento | 1 | — |
| Suporte (livre) | 1 | — |

**Restrição de posicionamento:** Deve ser colocado no caminho dos inimigos para ter utilidade. Pode ser construído em qualquer `EMPTY`, mas sua eficácia depende do Flow Field atual.

**Propriedade especial:** Chassis de Solo são geralmente indestrutíveis por inimigos comuns (não podem ser atacados diretamente), compensando o espaço reduzido de slots.

---

### **6.6 Tabela Comparativa de Chassis** {#6.6-tabela-comparativa-de-chassis}

| Chassis | Foco | HP Base | Slots Suporte | Restrição de Posição |
| ----- | ----- | ----- | ----- | ----- |
| Baluarte | Combate | Alto | 2 | Livre no grid |
| Conector | Distribuição | Baixo | 2 | Livre no grid |
| Fluxo | Geração lenta | Médio | 1 | Livre no grid |
| Sonda | Extração rápida | Médio | 1 | Apenas sobre Veios |
| Solo | Emboscada | Indestrutível\* | 1 | No caminho dos inimigos |

---

## **7\. COMPONENTES E ATRIBUTOS** {#7.-componentes-e-atributos}

Componentes são os módulos que definem o comportamento funcional de um Chassis. São divididos em duas categorias: **Ativos** (possuem ação própria no ciclo de tick) e **Passivos** (modificam atributos da estrutura sem gerar ação).

---

### **7.1 Atributos Universais** {#7.1-atributos-universais}

Todo componente possui obrigatoriamente os seguintes atributos:

| Atributo | Descrição |
| ----- | ----- |
| **Calor de Hardware (Burst)** | Calor gerado instantaneamente ao executar a ação com sucesso |
| **Custo de Mana** | Quantidade deduzida do buffer local por ativação |
| **Custo de Material** | (Opcional) Consumo de itens físicos por ativação (ex: flechas, sucata) |

---

### **7.2 Componentes de Ação Ofensivos** {#7.2-componentes-de-ação-ofensivos}

Realizam a função principal de dano. Instalados exclusivamente no slot de Ação Ofensiva do Chassis Baluarte ou no slot de Contato do Chassis de Solo.

**Atributos específicos:**

* **Usa Target:** Sim (Baluarte) / Não — área fixa (Solo)  
* **Tipo de Ataque:** Projétil (viaja até o alvo e colide) | Contato (efeito instantâneo/área fixa)  
* **Tipo de Impacto:** Singular (apenas alvo primário) | Área (dano em splash no ponto de impacto)  
* **Tipo de Dano:** Físico | Mágico | Híbrido  
* **Multishot:** Quantidade de projéteis por ativação

| Nome | Ataque | Impacto | Dano Fís/Mág | Projéteis | Mana | Mat. | Calor Burst |
| ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- |
| Besta de Repetição | Projétil | Singular | 10 / 0 | 1 | 0 | 1 | 2 |
| Arco de Elite | Projétil | Singular | 25 / 0 | 1 | 0 | 2 | 3 |
| Chuva de Flechas | Projétil | Área | 8 / 0 | 5 | 0 | 4 | 8 |
| Lança-Chamas Arcane | Contato | Área | 0 / 15 | 1 | 3 | 0 | 10 |
| Orbe de Plasma | Projétil | Singular | 0 / 40 | 1 | 5 | 0 | 12 |
| Metal Incandescente | Projétil | Área | 20 / 20 | 1 | 3 | 3 | 18 |
| Mina de Contato | Contato | Área | 30 / 0 | 1 | 0 | 2 | 4 |

**Nota de balanceamento:** Componentes de área (Chuva de Flechas, Lança-Chamas, Metal Incandescente) possuem os maiores Calores de Burst. Um Baluarte com Metal Incandescente em timer de 0.5s requer ao menos dois componentes de resfriamento pesado para evitar Burnout contínuo.

---

### **7.3 Componentes de Distribuição e Reparo** {#7.3-componentes-de-distribuição-e-reparo}

Instalados no slot de Ação de Distribuição do Chassis Conector. Gerenciam o fluxo de recursos entre estruturas.

**Atributos específicos:**

* **Usa Target:** Sim (busca aliados ou estruturas dentro do raio)  
* **Fonte:** Busca fontes de mana dentro do raio para puxar  
* **Tipo de Recurso:** Material | Mana | Ambos  
* **Taxa de Transferência:** Quantidade de recurso movida por ativação (define a vazão da rede)  
* **Visualização:** Gera linha visível no Modo Blueprint

| Nome | Recurso | Qtd/Vez | Mana | Mat. | Calor Burst |
| ----- | ----- | ----- | ----- | ----- | ----- |
| Bomba de Mana | Mana | 20 | 0 | 0 | 4 |
| Calha de Materiais | Material | 20 | 0 | 0 | 2 |
| Distribuidor Híbrido | Mana \+ Mat. | 10 de cada | 0 | 0 | 5 |
| Reparador Rápido | HP (Estrutura) | 25 HP | 2 | 2 | 6 |
| Nano-Soldagem | HP (Estrutura) | 60 HP | 5 | 5 | 12 |

---

### **7.4 Componentes Geradores** {#7.4-componentes-geradores}

Instalados no slot de Ação de Geração do Chassis de Fluxo ou de Sonda.

**Atributos específicos:**

* **Usa Target:** Não (auto-contido — gera diretamente no próprio buffer)  
* **Modo:** Extrator (requer célula `RESOURCE` — Chassis de Sonda) | Conversor (gera do tempo ou passivamente — Chassis de Fluxo)

| Nome | Recurso | Modo | Qtd/Tick | Calor Burst |
| ----- | ----- | ----- | ----- | ----- |
| Extrator de Leyline | Mana | Extrator (Fixo) | 15 | 2 |
| Templo de Conversão | Mana | Conversor (Lento) | 3 | 1 |
| Mina de Sucata | Material | Extrator (Fixo) | 10 | 3 |
| Sintetizador de Mat. | Material | Conversor (Lento) | 2 | 2 |
| Cunhador Real | Ouro | Conversor (Lento) | 5 | 10 |

---

### **7.5 Componentes de Suporte — Sensores (Range)** {#7.5-componentes-de-suporte-—-sensores-(range)}

Passivos. Aumentam o raio de detecção do Scan e o alcance máximo dos componentes de Ação.

**Atributos específicos:**

* **Diâmetro:** Raio de detecção em tiles  
* **Calor Adicional por Burst:** Custo fixo de processamento de imagem a cada Scan

| Nome | Diâmetro (Tiles) | Calor Adicional/Burst | Observação |
| ----- | ----- | ----- | ----- |
| Lente de Vidro | 3 | \+1 | Simples e eficiente |
| Olho de Cristal | 5 | \+3 | Padrão para defesa média |
| Grande Telescópio | 9 | \+8 | Custo de processamento alto |

**Nota:** O Grande Telescópio adiciona \+8 de calor a cada tick independentemente de a torre disparar ou não. Em timers curtos, esse custo de Scan sozinho pode causar superaquecimento.

---

### **7.6 Componentes de Suporte — Armazenamento (Buffers)** {#7.6-componentes-de-suporte-—-armazenamento-(buffers)}

Passivos. Aumentam a capacidade máxima de Mana ou Material que a estrutura pode armazenar localmente.

| Nome | Cap. Mana | Cap. Material | Calor Estático/seg |
| ----- | ----- | ----- | ----- |
| Pequeno Baú | 0 | 30 | 0 |
| Célula Energética | 30 | 0 | 0.5 |
| Câmara Estanque | 20 | 20 | 0.3 |
| Armazém de Batalha | 0 | 100 | 0 |
| Banco de Mana | 100 | 0 | 1.5 |

**Nota:** A Câmara Estanque armazena menos no total (40 unidades) do que o Banco de Mana (100), mas é a única solução eficiente para alimentar componentes híbridos como o Metal Incandescente (que consome Mana e Material) sem ocupar dois slots de armazenamento.

O Calor Estático por segundo é um custo passivo contínuo — diferente do Burst, ele é cobrado independentemente de ticks. Buffers grandes como o Banco de Mana têm um custo de manutenção constante que o jogador precisa compensar com resfriamento.

---

### **7.7 Componentes de Suporte — Refrigeração e Estrutura** {#7.7-componentes-de-suporte-—-refrigeração-e-estrutura}

Passivos. Alteram a taxa de resfriamento passivo ou o HP máximo da estrutura.

| Nome | Resfriamento/seg | Vida Adicional | Calor Estático/seg |
| ----- | ----- | ----- | ----- |
| Radiador de Ferro | −3 | 0 | 0 |
| Exaustor Mágico | −8 | 0 | 0 |
| Vaporizador Industrial | −15 | 0 | \+1 (consumo interno) |
| Reforço de Madeira | 0 | \+40 | 0 |
| Blindagem de Aço | 0 | \+120 | 0 |

**Nota:** O Vaporizador Industrial é o dissipador mais poderoso, mas gera 1 ponto de Calor Estático por segundo pelo seu próprio consumo interno. Em torres já operando próximas ao limite, adicionar um Vaporizador pode reduzir o calor de bursts, mas contribui para o calor basal entre eles — o jogador precisa calcular o balanço líquido.

---

### **7.8 Regras de Balanceamento Consolidadas** {#7.8-regras-de-balanceamento-consolidadas}

**Custo de Área vs. Timer:** Componentes de área têm Calor de Burst alto. Um Baluarte com Lança-Chamas Arcane (burst 10\) \+ Grande Telescópio (burst \+8) \= 18 pontos de calor por tick. Em timer de 0.5s, o resfriamento disponível entre ticks é 0.5s × taxa\_resfriamento. Para não entrar em Burnout, o jogador precisa de pelo menos dois Vaporizadores Industriais (−30/s), ou aumentar significativamente o timer.

**Custo de Range é sempre pago:** Sensores cobram seu calor mesmo quando não há inimigos no alcance. Uma torre com Grande Telescópio configurada com timer de 1s pagará 8 pontos de calor por tick apenas pelo Scan, seja qual for o estado do battlefield.

**Armazenamento tem custo estático:** Buffers grandes (Banco de Mana, Câmara Estanque) cobram Calor Estático contínuo por segundo. Torres com múltiplos buffers de alta capacidade precisam de dissipadores para compensar este custo basal mesmo quando estão ociosas.

**Lógica complexa é cara:** Cada condição em cada Bloco tem um calor de Check. Um Bloco com cinco condições AND paga o calor de todas as cinco em cada tentativa — mesmo que a primeira condição já seja falsa e teoricamente "interrompesse" a avaliação. O sistema não faz short-circuit evaluation por design: o custo de ter lógica complexa é sempre total.

## **8\. SISTEMA DE INTELIGÊNCIA (BLOCOS E CONDIÇÕES)** {#8.-sistema-de-inteligência-(blocos-e-condições)}

Esta seção detalha como o jogador estrutura o comportamento de cada entidade. O conjunto de Blocos e Condições configura o **Software** da entidade — a camada lógica que determina quando e em quem a ação do Hardware é executada.

---

### **8.1 Blocos de Código** {#8.1-blocos-de-código}

Blocos são as unidades de comportamento da entidade. Cada Bloco representa uma tentativa completa de ação: ele avalia suas condições, e se aprovado, seleciona um alvo e aciona o Hardware.

**Organização em cascata (Fall-through):** Os Blocos são organizados em uma lista de prioridade. A entidade os tenta em ordem, de cima para baixo:

Tick inicia

    │

    ▼

┌─────────┐  FALSE  ┌─────────┐  FALSE  ┌─────────┐

│ Bloco 1 │────────▶│ Bloco 2 │────────▶│ Bloco 3 │ ...

│ (ativo) │         │ (ativo) │         │(inativo)│

└────┬────┘         └────┬────┘         └─────────┘

     │ TRUE              │ TRUE              SKIP (desativado)

     ▼                   ▼

  Executa             Executa

  encerra tick        encerra tick

**Regras da cascata:**

* Se o Bloco **falha** (condições não satisfeitas), a entidade tenta o próximo Bloco ativo  
* Se o Bloco **passa**, a entidade executa a ação e encerra o processamento do tick — nenhum Bloco abaixo é tentado  
* Se **nenhum** Bloco passar, a entidade fica em estado `IDLE` até o próximo tick

**Desativação de Blocos:** Cada Bloco pode ser ativado ou desativado individualmente pelo jogador. Um Bloco desativado é completamente ignorado na cascata — não é verificado e não gera calor. Isso permite que o jogador desabilite comportamentos temporariamente sem precisar desmontá-los.

Exemplo com Bloco 2 desativado:

Bloco 1 (ativo)    → verifica → FALSE → tenta próximo ativo

Bloco 2 (inativo)  → SKIP (não verifica, não paga calor)

Bloco 3 (ativo)    → verifica → TRUE → executa, encerra

Bloco 4 (ativo)    → não é verificado neste tick

**Quantidade de Blocos:** O número de slots de Bloco é um atributo físico do Chassis. Slots adicionais podem ser desbloqueados via componentes de Hardware (Núcleo Adicional).

---

### **8.2 Custo Térmico por Bloco** {#8.2-custo-térmico-por-bloco}

O calor é cobrado **por Bloco verificado**, não por condição individual. A unidade de cobrança térmica é a tentativa do Bloco como um todo.

**Regra:**

| Situação | Calor Cobrado |
| ----- | ----- |
| Bloco **verificado** (independente de passar ou falhar) | Sim — soma das condições do bloco |
| Bloco **não verificado** (um bloco anterior passou) | Não |
| Bloco **desativado** (skip explícito) | Não |

**Composição do calor de um Bloco:** O calor de verificar um Bloco é determinado pelas Condições inseridas nele. Cada Condição possui um valor de calor fixo. Quando o Bloco é tentado, a soma de todas as suas Condições é aplicada — independentemente do operador lógico (AND/OR) ou do resultado.

calor\_bloco \= soma(calor de cada condição no bloco)

// Exemplo:

// Bloco A contém:

//   Condição "Inimigo no range"  → calor 1

//   Condição "HP inimigo \< 50%"  → calor 3

//   Condição "Tipo \== Orc"       → calor 2

// calor\_bloco\_A \= 1 \+ 3 \+ 2 \= 6

// Cobrado integralmente ao tentar o Bloco A, passe ou não

**Implicação estratégica:** Blocos com muitas condições ou condições pesadas são caros de verificar. Se um Bloco complexo é colocado no início da lista e falha frequentemente, ele drena calor a cada tick sem nunca executar. O jogador deve avaliar se blocos caros devem vir antes ou depois de blocos baratos na ordem de prioridade.

---

### **8.3 Slots de Condição** {#8.3-slots-de-condição}

Dentro de um Bloco, o jogador insere Condições que definem a regra para que o Bloco seja aprovado.

**Slots infinitos:** Um único Bloco pode conter quantas Condições o jogador desejar. Não há limite de quantidade — apenas o custo térmico cresce conforme mais condições são adicionadas.

**Operador Lógico (Toggle AND/OR):** Cada Bloco possui um operador global que define como as Condições se relacionam:

| Operador | Comportamento | Uso típico |
| ----- | ----- | ----- |
| **AND** `&&` | Todas as condições devem ser verdadeiras | Alta precisão, menor risco de disparo acidental |
| **OR** `||` | Basta uma condição ser verdadeira | Alta abrangência, risco de disparo em situações inesperadas |

O operador se aplica a todas as condições do Bloco — não é possível misturar AND e OR dentro do mesmo Bloco. Para lógicas complexas que exijam mistura, o jogador deve dividir a intenção em múltiplos Blocos.

---

### **8.4 Configuração de Target (Seletor de Alvo)** {#8.4-configuração-de-target-(seletor-de-alvo)}

Cada Bloco possui sua própria configuração de alvo, independente dos demais Blocos.

O Target é o filtro final aplicado após a aprovação das Condições. Ele define **qual entidade** dentro dos alvos válidos encontrados no Scan será selecionada.

**Filtros de prioridade disponíveis:**

| Filtro | Comportamento |
| ----- | ----- |
| Mais Próximo | Seleciona a entidade com menor distância euclidiana |
| Menor HP | Seleciona a entidade com menor HP absoluto |
| Mais Rápido | Seleciona a entidade com maior velocidade atual |
| Aleatório | Seleciona qualquer entidade válida sem critério |

**Falha de Target (Ghost Heat):** Se as Condições passam (TRUE), mas o filtro de alvo não encontra nenhuma entidade válida no momento do Execute (ex: o inimigo morreu no mesmo tick), a ação é abortada. O calor de verificação do Bloco já foi pago e não é estornado. A Mana e o Calor de Ativação não são cobrados.

**Agnosticismo de Alvo:** O sistema não restringe o alvo por semântica de "aliado" ou "inimigo" — qualquer entidade que satisfaça o filtro pode ser selecionada. Um Bloco com filtro `Alvo: Estrutura` em uma Torre Ofensiva resultará em Friendly Fire. O sistema executa o que está programado.

---

### **8.5 Pseudocódigo do Processamento de Blocos** {#8.5-pseudocódigo-do-processamento-de-blocos}

function ProcessBlocks(entity, scan\_results):

    for each block in entity.active\_blocks:

        if block.enabled \== FALSE:

            continue  // SKIP — sem calor, sem verificação

        // Cobra calor do bloco integralmente ao tentá-lo

        entity.heat \+= block.heat\_cost  // \= soma das condições do bloco

        // Avalia condições com o operador configurado

        if block.operator \== AND:

            passed \= all(evaluate(condition, scan\_results)

                         for condition in block.conditions)

        else:  // OR

            passed \= any(evaluate(condition, scan\_results)

                         for condition in block.conditions)

        if passed \== FALSE:

            continue  // tenta o próximo bloco ativo

        // Filtra alvo

        target \= ApplyTargetFilter(scan\_results, block.target\_filter)

        if target \== NULL:

            break  // Ghost Heat — calor pago, sem ação

        // Executa ação do Hardware

        ExecuteAction(entity, target)

        entity.mana \-= entity.action\_mana\_cost

        entity.heat \+= entity.action\_heat\_cost

        break  // encerra — apenas 1 bloco executa por tick

---

## **9\. META-GAME: SÍNTESE E FABRICAÇÃO** {#9.-meta-game:-síntese-e-fabricação}

A fabricação é o sistema pelo qual o jogador expande seu arsenal de Componentes e sua Biblioteca de Lógica ao longo de uma run e entre runs. É composto por dois subsistemas distintos com propósitos complementares: o **Sintetizador Arcano** (fabricação de Componentes durante a run) e a **Biblioteca de Lógica** (desbloqueio permanente de Condições via Datasets entre runs).

---

### **9.1 A Biblioteca de Lógica (Progressão Permanente)** {#9.1-a-biblioteca-de-lógica-(progressão-permanente)}

A Biblioteca é o único vetor de **progressão permanente** do jogo — ela persiste entre runs. Ela representa o conhecimento acumulado do protagonista sobre os inimigos que enfrentou.

**Funcionamento:** O sistema registra silenciosamente estatísticas de combate durante cada partida. Esses dados não geram feedback imediato — são processados apenas no **Relatório Pós-Jogo**, ao final da run.

**Exemplos de gatilhos de desbloqueio:**

| Dado coletado | Condição desbloqueada |
| ----- | ----- |
| Matou 100 Orcs | `Target: Orc` |
| Sobreviveu 10 minutos | `Condição: Timer > X` |
| 50 inimigos morreram em área | `Condição: Inimigos em área > N` |
| Torre superaqueceu 20 vezes | `Condição: Calor próprio > X%` |

**Estrutura de dados da Biblioteca:**

Biblioteca {

    condicoes\_disponiveis: List\<CondicaoLogica\>

    // Cada entrada é desbloqueada uma vez e fica disponível

    // em todas as runs futuras como opção de Software

}

Condições mais granulares (ex: `HP inimigo < X%`, `Tipo == Orc E HP < 40%`) exigem mais dados coletados e condições prévias desbloqueadas, formando uma progressão orgânica de sofisticação lógica.

---

### **9.2 O Sintetizador Arcano (Fabricação em Run)** {#9.2-o-sintetizador-arcano-(fabricação-em-run)}

O Sintetizador é a interface onde Núcleos Brutos — drops de inimigos — são convertidos em Cartas de Componente prontas para uso.

**Posição no loop de gameplay:** O Sintetizador opera **em paralelo com o combate**. O jogador coleta Núcleos durante as ondas e inicia processamentos durante ou entre elas. A barra de progresso avança em tempo real enquanto as torres estão defendendo.

**Gargalo intencional (Single-Thread):** O Sintetizador processa **um Núcleo por vez**. O jogador pode ter dezenas de Núcleos acumulados, mas deve escolher qual processar primeiro — e essa escolha tem custo de oportunidade real enquanto as ondas avançam.

Fila do Sintetizador:

\[Núcleo A\] ← processando (barra de progresso)

\[Núcleo B\] ← aguardando

\[Núcleo C\] ← aguardando

\[Núcleo D\] ← aguardando

**Fluxo de processamento:**

1\. Jogador seleciona Núcleo Bruto do inventário

        │

        ▼

2\. Paga taxa de ativação em Ouro

        │

        ▼

3\. Barra de progresso avança em tempo real

   (run continua, inimigos avançam)

        │

        ▼

4\. Compilação completa →

   Sistema oferece 3 Variantes para escolha

        │

        ▼

5\. Jogador escolhe 1 Variante e paga custo de Estabilização

        │

        ▼

6\. Carta de Componente adicionada à Pasta de Drivers

---

### **9.3 Estabilização (A Escolha de Variante)** {#9.3-estabilização-(a-escolha-de-variante)}

Ao concluir a compilação, o sistema gera automaticamente três versões do mesmo Componente base, cada uma com propriedades distintas. O jogador escolhe uma e paga seu custo de Estabilização.

**As três variantes:**

| Variante | Custo de Estabilização | Perfil |
| ----- | ----- | ----- |
| **Física (Blindada)** | Matéria | Foco em durabilidade e dano cinético. Calor moderado, resistência estrutural alta |
| **Mágica (Energizada)** | Mana | Foco em dano elemental e efeitos de status. Calor variável, maior potencial de controle |
| **Experimental (Protótipo)** | Ouro extra ou HP da Base | Poder extremo com penalidade severa de calor. Alto risco, alto retorno |

**Princípio de design:** A escolha de variante não é apenas estética — ela afeta o perfil térmico e de custo do Componente em todas as torres onde for instalado. Um Componente Experimental em uma torre com timer curto pode resultar em Burnout imediato. O jogador deve considerar onde pretende instalar o Componente antes de escolher a variante.

---

### **9.4 Drops Diretos (Boss Loot)** {#9.4-drops-diretos-(boss-loot)}

Além do Sintetizador, Chefes e Elites dropam **Cartas de Componente prontas** — já estabilizadas, sem custo de processamento e sem necessidade de Núcleo. Estas cartas pulam toda a fila e vão diretamente para a Pasta de Drivers.

Este mecanismo garante que vitórias contra ameaças maiores tenham recompensas imediatas e tangíveis, sem dependência da fila do Sintetizador.

---

### **9.5 Inventário de Componentes (Pasta de Drivers)** {#9.5-inventário-de-componentes-(pasta-de-drivers)}

Todas as Cartas de Componente processadas e drops diretos ficam armazenadas na **Pasta de Drivers** — o inventário de hardware disponível para instalação.

**Regras:**

* Uma Carta pode ser instalada em qualquer torre que possua um slot compatível  
* Instalar uma Carta em uma torre **remove-a** da Pasta de Drivers (não há duplicatas)  
* Se a torre é **destruída**, a Carta retorna automaticamente para a Pasta de Drivers  
* Cartas **nunca são perdidas permanentemente** — apenas ficam desocupadas ao perder a estrutura que as abrigava

**Estrutura de dados:**

PastaDeDrivers {

    cartas\_disponiveis: List\<CartaComponente\>

    // Cada carta é única (sem duplicatas do mesmo item)

    // Instalação: move carta da Pasta para slot da torre

    // Destruição de torre: move carta do slot de volta para Pasta

}

**Implicação estratégica:** Como Cartas retornam ao ser destruídas, o jogador nunca perde investimento permanentemente — apenas perde a proteção que aquela torre oferecia até reconstruir ou reposicionar a estrutura. Isso encoraja experimentação sem punição irreversível.

---

### **9.6 Núcleos Brutos (Hardware Loot)** {#9.6-núcleos-brutos-(hardware-loot)}

Núcleos Brutos são os drops intermediários de inimigos comuns. Eles não têm utilidade direta — apenas potencial.

**Estrutura de dados:**

MochilaDeNucleos {

    nucleos: List\<NucleosBruto\>

    // Cada Núcleo ocupa espaço físico no inventário

    // Capacidade máxima definida por upgrade de base

}

**Decisão de gestão:** O jogador frequentemente terá mais Núcleos do que pode processar no tempo disponível de uma run. Escolher qual processar (e quando pausar para fazê-lo) é uma decisão estratégica contínua — especialmente em ondas densas onde o tempo de processamento é longo e a atenção ao campo é crítica.

# **10\. SISTEMA DE IA DUPLA: DIRETOR & PERSONA** {#10.-sistema-de-ia-dupla:-diretor-&-persona}

## **10.1 Arquitetura Geral** {#10.1-arquitetura-geral}

O sistema de ameaça do jogo é gerenciado por dois agentes distintos que se comunicam exclusivamente através de **pacotes de dados restritos e imutáveis**. Nenhum agente acessa diretamente o estado interno do outro — toda comunicação é mediada por eventos e structs bem definidos.

┌───────────────────────────────────────────────────────────────────┐  
│                        SISTEMA DE AMEAÇA                          │  
│                                                                   │  
│   ┌─────────────────────┐        ┌──────────────────────────┐    │  
│   │      DIRETOR        │        │         PERSONA          │    │  
│   │  (Orquestrador)     │──────▶ │  (Inteligência Tática)   │    │  
│   │                     │ Pacote │                          │    │  
│   │  \- Pacing           │ de     │  \- Seleção de Esquadrões │    │  
│   │  \- Economia Global  │ Regras │  \- Compra de Unidades    │    │  
│   │  \- RNG de Drops     │        │  \- Inflação de Mercado   │    │  
│   │  \- Buffer de Dados  │◀────── │                          │    │  
│   └─────────────────────┘ Dados  └──────────────────────────┘    │  
│                           de                                      │  
│                           Performance                             │  
└───────────────────────────────────────────────────────────────────┘

**Princípio de isolamento:** O Diretor não decide quais unidades spawnar. A Persona não controla o ritmo do jogo. Cada agente é responsável por exatamente um domínio — essa separação garante que a dificuldade possa escalar de forma ortogonal (o Diretor aumenta o orçamento; a Persona distribui melhor esse orçamento com base no histórico).

---

## **10.2 Papel do Diretor (Orquestrador Central)** {#10.2-papel-do-diretor-(orquestrador-central)}

O Diretor é o **Event Manager** central do jogo. Ele conecta sistemas isolados e garante o escalonamento da dificuldade sem tomar nenhuma decisão tática.

### **10.2.1 Responsabilidades** {#10.2.1-responsabilidades}

**Gestor de Relógio e Escalonamento**

* Lê o cronômetro da partida e o número sequencial da horda atual  
* Calcula a injeção de **Pontos de Ameaça** com base em uma curva de dificuldade configurável por designers  
* Transfere esses pontos como orçamento inviolável para a Persona no início de cada intervalo de horda

**Árbitro de Modificadores (Mutators)**

* Lê as regras do mapa atual (ex: `NOITE_LONGA`, `TEMPESTADE_ARCANA`)  
* Injeta bônus fixos na economia da Persona ou altera a velocidade das transições de horda  
* Os modificadores são definidos em tabela externa e não alteram o código dos agentes

**Croupier de RNG (Loot do Jogador)**

* Escuta o evento `OnEnemyDeath(EnemyData data)`  
* Com base no tipo da unidade morta, executa o cálculo de drop (RNG ponderado por tabela de loot)  
* Aplica **Diminishing Returns**: se muitas unidades morrerem no mesmo intervalo de tempo, a taxa de drop efetiva decresce por uma função de decaimento configurável — evitando que explosões de AoE gerem avalanche de recursos  
* Envia o resultado do drop diretamente para o inventário do jogador via evento

**Guardião do Buffer de Informação**

* Intercepta os dados de telemetria das mortes (qual unidade morreu, em qual tick, por qual torre)  
* Armazena esses dados em uma **lista privada interna** (o Buffer)  
* **Não repassa dados à Persona em tempo real** — apenas dispara o evento `OnBatchRelease` ao fim de cada horda ou em intervalos pré-determinados  
* Este isolamento impede que a Persona reaja a eventos individuais mid-horda, preservando a integridade do ciclo de aprendizado

### **10.2.2 Estrutura de Dados do Pacote de Regras** {#10.2.2-estrutura-de-dados-do-pacote-de-regras}

PacoteDeRegras {  
    orcamento\_total:          int        // Pontos de Ameaça totais da horda  
    taxa\_tatica:              float      // % destinada a Esquadrões (ex: 0.70 \= 70%)  
    min\_esquadroes:           int        // Mínimo de Esquadrões que a Persona DEVE comprar  
    max\_esquadroes:           int        // Máximo permitido  
    tabela\_precos:            Map\<EnemyID, float\>  // Preços com inflação já aplicada (Read-Only)  
    modificadores\_especiais:  List\<Modificador\>    // Restrições ou bônus para esta horda  
}

### **10.2.3 Estrutura do Batch de Telemetria** {#10.2.3-estrutura-do-batch-de-telemetria}

BatchDeTelemetria {  
    mortes\_por\_tipo:   Map\<EnemyID, int\>    // Quantas unidades de cada tipo morreram  
    sucessos\_por\_tipo: Map\<EnemyID, bool\>   // O esquadrão que continha esta unidade chegou ao núcleo?  
    horda\_numero:      int  
}

---

## **10.3 Modos Especiais de Horda** {#10.3-modos-especiais-de-horda}

O Diretor pode sobrescrever o comportamento padrão de compra da Persona através de modificadores de horda. Estes overrides são definidos no `PacoteDeRegras.modificadores_especiais` e têm precedência sobre a lógica autônoma da Persona.

| Modo | Restrição | Objetivo de Design |
| ----- | ----- | ----- |
| **Onda de Assédio** (Harass Wave) | `taxa_tatica = 0.0` — proibido comprar Esquadrões | Força 100% do orçamento em Unidades Soltas. Testa exclusivamente DPS de área e controle de multidão do jogador |
| **Onda Tática** (Assault Wave) | Compras restritas a Esquadrões de Elite; orçamento aumentado em bônus fixo | Testa resiliência a ameaças singulares e coordenadas. Pressiona defesas estruturais |
| **Onda Kamikazes** | Modificador econômico: Custo de Batedores cai 90%, demais sobem 500% | Força a Persona a adquirir massivamente unidades rápidas e baratas (pelo algoritmo de orçamento) para ativar armadilhas e esgotar timers. Serve como limpador de caminho para a próxima horda |

---

## **10.4 Camada de Comportamento da Persona** {#10.4-camada-de-comportamento-da-persona}

A Persona não cria estratégias do zero. Ela **combina intenções pré-definidas** manipulando os parâmetros de instanciação de cada unidade no momento do spawn — uma injeção de diretivas que sobrescreve o comportamento padrão da unidade.

### **10.4.1 Os Dois Enums de Comportamento** {#10.4.1-os-dois-enums-de-comportamento}

Cada unidade possui dois parâmetros de comportamento configuráveis no momento da instanciação:

**TargetType** — Define *o quê* a unidade persegue:

* `NUCLEO` — O objetivo central do mapa (alvo padrão)  
* `GERADORES` — Estruturas de produção de Mana do jogador  
* `TORRES_PROXIMAS` — A torre ofensiva mais próxima  
* `TORRES_AFASTADAS` — Torres na retaguarda (para flanqueamento)  
* `ALIADO_MAIS_FORTE` — Unidade aliada de maior HP (para protetores)

**BehaviorMode** — Define *como* a unidade se move:

* `IGNORAR_TUDO` — Segue o Flow Field ignorando alvos secundários e estruturas, mas respeita a separação do enxame para não se sobrepor  
* `DESTRUIR_BLOQUEIOS` — Se o caminho fechar, ataca o obstáculo até abrir  
* `PROTEGER` — Mimetiza a velocidade e posição do alvo linkado  
* `EVASIVO` — Prioriza rotas secundárias com menor DPS registrado

### **10.4.2 Mecanismo de Sobrescrita (Override)** {#10.4.2-mecanismo-de-sobrescrita-(override)}

// Comportamento padrão (Unidade Solta)  
Orc.nasce\_com(target=NUCLEO, mode=DESTRUIR\_BLOQUEIOS)

// Comportamento de Esquadrão (injetado pela Persona no Spawn)  
Esquadrao.ao\_instanciar(orc):  
    orc.SetDirectives(target=GERADORES, mode=IGNORAR\_TUDO)  
    // O mesmo Orc agora é um sabotador logístico

O `SetDirectives()` é chamado uma única vez no spawn. Após isso, a unidade não recebe mais comandos da Persona — ela executa suas diretivas autonomamente com base no Flow Field.

---

## **10.5 Algoritmo de Compra Segura (The Safe-Loop)** {#10.5-algoritmo-de-compra-segura-(the-safe-loop)}

O processo de compra da Persona é dividido em **seis fases sequenciais**. Para evitar picos de processamento, essas fases são executadas de forma **diluída no tempo** durante o intervalo entre hordas — o processamento é fragmentado em múltiplos frames ou ticks lógicos, garantindo que nenhum frame individual carregue todo o custo computacional.

**Regra crítica:** Os preços na tabela de mercado são **congelados (Read-Only)** durante todo o loop de compra. A inflação só é aplicada na Fase 6, após o encerramento da compra.

---

### **Fase 1 — O Handshake (Recebimento das Regras)** {#fase-1-—-o-handshake-(recebimento-das-regras)}

A Persona recebe e valida o `PacoteDeRegras` do Diretor. A partir deste momento, os valores são imutáveis para este ciclo.

orcamento\_esquadroes  \= orcamento\_total × taxa\_tatica  
orcamento\_soltas      \= orcamento\_total × (1 \- taxa\_tatica)

---

### **Fase 2 — Seleção Macro (Sorteio de Esquadrões)** {#fase-2-—-seleção-macro-(sorteio-de-esquadrões)}

A Persona decide **quais táticas** vai usar, baseando-se exclusivamente no **histórico de performance** — sem considerar preços ainda.

1. **Define a quantidade** de Esquadrões (`Q`), escolhendo um valor dentro de `[min_esquadroes, max_esquadroes]`  
2. **Sorteia os Esquadrões** usando roleta ponderada (Weighted Random) onde o peso de cada Esquadrão é sua `nota_de_sucesso` acumulada do BatchDeTelemetria

// Weighted Random (alias method ou simples normalização)  
peso\_total \= soma(esquadrao.nota\_sucesso para cada esquadrao disponivel)  
para cada sorteio:  
    r \= random(0, peso\_total)  
    acumulado \= 0  
    para cada esquadrao:  
        acumulado \+= esquadrao.nota\_sucesso  
        se acumulado \>= r → selecionar este esquadrao; break

**Resultado da Fase 2:** Lista de Q Esquadrões sorteados (pode haver repetição do mesmo tipo).

---

### **Fase 3 — Viabilidade Global e Distribuição de Verba (Safe Budgeting)** {#fase-3-—-viabilidade-global-e-distribuição-de-verba-(safe-budgeting)}

Garante que o orçamento seja suficiente antes de qualquer compra real.

**3a. Cálculo do Custo Mínimo Global:** Para cada Esquadrão sorteado, calcula-se o custo de preencher todos os seus slots com as unidades mais baratas que satisfazem as Tags requeridas.

custo\_minimo\_global \= soma(custo\_minimo(esquadrao) para cada esquadrao na lista)

**3b. Checagem de Falência:**

se orcamento\_esquadroes \< custo\_minimo\_global:  
    remover o último esquadrao da lista  
    recalcular custo\_minimo\_global  
    repetir até caber no orçamento ou lista vazia

**3c. Distribuição de Gordura:**

sobra \= orcamento\_esquadroes \- custo\_minimo\_global  
gordura\_por\_esquadrao \= sobra / len(lista\_esquadroes)

para cada esquadrao:  
    esquadrao.orcamento\_travado \= custo\_minimo(esquadrao) \+ gordura\_por\_esquadrao

**Resultado da Fase 3:** Cada Esquadrão recebe um orçamento rígido e isolado.

---

### **Fase 4 — Compra Micro (Roleta de Custo-Benefício por Esquadrão)** {#fase-4-—-compra-micro-(roleta-de-custo-benefício-por-esquadrão)}

Para cada Esquadrão aprovado, a Persona preenche seus **slots de Tag** um a um.

Para cada slot a preencher:

// 1\. Previsão de custo dos slots restantes  
slots\_restantes \= slots\_do\_esquadrao \- slots\_ja\_preenchidos  
custo\_futuro\_minimo \= soma(unidade\_mais\_barata\_com\_tag(slot) para slot em slots\_restantes)

// 2\. Teto de gasto atual  
teto\_atual \= orcamento\_travado\_restante \- custo\_futuro\_minimo

// 3\. Filtro de candidatos válidos  
candidatos \= \[u para u em unidades\_com\_tag(slot\_atual) se u.custo \<= teto\_atual\]

// 4\. Cálculo de utilidade e sorteio viciado  
para cada candidato:  
    candidato.utilidade \= candidato.peso\_tatico / candidato.custo\_fixo

unidade\_escolhida \= weighted\_random(candidatos, peso=utilidade)

// 5\. Dedução  
orcamento\_travado\_restante \-= unidade\_escolhida.custo  
adicionar(unidade\_escolhida, lista\_spawn\_do\_esquadrao)

**Transbordo:** Ao final de cada Esquadrão, qualquer saldo restante do `orcamento_travado` é somado ao `orcamento_soltas`.

---

### **Fase 5 — Compra de Unidades Soltas (O Ruído)** {#fase-5-—-compra-de-unidades-soltas-(o-ruído)}

O orçamento restante (original de soltas \+ transbordos da Fase 4\) é gasto em loop guloso:

dinheiro \= orcamento\_soltas \+ soma(transbordos)

enquanto dinheiro \>= custo\_unidade\_mais\_barata:  
    candidatos \= \[u para u em todas\_unidades se u.custo \<= dinheiro\]  
      
    para cada candidato:  
        candidato.utilidade \= candidato.peso\_tatico / candidato.custo\_fixo  
      
    unidade \= weighted\_random(candidatos, peso=utilidade)  
    dinheiro \-= unidade.custo  
    adicionar(unidade, lista\_spawn\_soltas)  
    // Nota: preços permanecem congelados — comprar a mesma unidade  
    // várias vezes aqui não a encarece durante este loop

---

### **Fase 6 — Atualização de Mercado (Inflação Pós-Compra)** {#fase-6-—-atualização-de-mercado-(inflação-pós-compra)}

Apenas após o encerramento completo da compra o mercado reage para **a próxima horda**.

INFLACAO\_POSITIVA  \= \+0.05  // por unidade comprada nesta horda  
INFLACAO\_NEGATIVA  \= \-0.02  // por unidade ignorada nesta horda  
TETO\_MULTIPLICADOR \= 1.20   // máximo de 20% mais caro  
PISO\_MULTIPLICADOR \= 0.80   // máximo de 20% de desconto

para cada unidade no catalogo:  
    se unidade foi comprada nesta horda:  
        unidade.multiplicador\_preco \= min(TETO, unidade.multiplicador\_preco \+ INFLACAO\_POSITIVA)  
    senao:  
        unidade.multiplicador\_preco \= max(PISO, unidade.multiplicador\_preco \+ INFLACAO\_NEGATIVA)

// Preços na tabela do próximo PacoteDeRegras \= custo\_base × multiplicador\_preco

Após a Fase 6, o Diretor sinaliza o início do spawn consumindo as listas `lista_spawn_do_esquadrao` e `lista_spawn_soltas` geradas nas fases anteriores.

---

## **10.6 Intenções de Esquadrão (Macro-Táticas)** {#10.6-intenções-de-esquadrão-(macro-táticas)}

Esquadrões são **conjuntos de unidades instanciadas com diretivas compartilhadas**. A diferença entre um Orc solitário e um Orc de esquadrão não está no sprite nem nos atributos — está nas diretivas injetadas pelo Manager do Esquadrão no momento do spawn.

| Intenção | Mecânica | Pressão Exercida |
| ----- | ----- | ----- |
| **Corte Logístico** | `target=GERADORES`, `mode=IGNORAR_TUDO` — lê Flow Field cujo alvo são estruturas de suporte nas bordas | Força o jogador a proteger a retaguarda; defesas voltadas para o núcleo ficam expostas |
| **Criadores de Atalho** | Flow Field com custo artificialmente baixo sobre torres — o esquadrão marcha direto para as paredes mais robustas | Abre buracos no labirinto para hordas subsequentes; testa a resiliência estrutural |
| **Saturação por Bifurcação** | Esquadrão dividido: unidades rápidas flanqueiam (`target=TORRES_PROXIMAS`) para consumir cooldowns; Tanks avançam pela rota principal | Força o jogador a distribuir fogo; testa se as torres têm lógica de prioridade de alvo adequada |
| **Varredura Cega** | Composição 100% Batedores rápidos, `mode=IGNORAR_TUDO` — objetivo: pisar em armadilhas e consumir cargas | Esgota armadilhas de uso limitado; limpa o campo para a horda pesada seguinte |

---

# **11\. INIMIGOS E DINÂMICA DE ONDA** {#11.-inimigos-e-dinâmica-de-onda}

## **11.1 Atributos Fixos e Tipos Imutáveis** {#11.1-atributos-fixos-e-tipos-imutáveis}

Inimigos são **instâncias de tipos fixos** definidos em tabelas de dados. Seus atributos base não escalam individualmente — a dificuldade aumenta pela composição e densidade da horda, não por inflar os números de uma mesma unidade.

### **11.1.1 Atributos Universais de Unidade** {#11.1.1-atributos-universais-de-unidade}

EnemyData {  
    id:                 EnemyID        // Identificador único do tipo  
    hp\_base:            int            // Vida máxima  
    velocidade:         float          // Deslocamento em células por segundo  
    dano\_ao\_nucleo:     int            // HP subtraído do núcleo ao chegar  
    dano\_estrutural:    int            // Dano por ataque a muros/torres (se DestruirBloqueios)  
    custo\_invoker:      int            // Custo em Pontos de Ameaça para a Persona comprar  
    peso\_tatico\_base:   float          // Peso inicial na roleta da Persona (modificado pelo histórico)  
    tags:               List\<Tag\>      // \[TANK, DANO, BATEDOR, SUPORTE, ELITE, BOSS\]  
    loot\_table:         LootTable      // Tabela de drops ao morrer  
    target\_padrao:      TargetType     // Comportamento padrão quando Unidade Solta  
    mode\_padrao:        BehaviorMode   // Comportamento padrão quando Unidade Solta  
}

### **11.1.2 Tags de Classificação** {#11.1.2-tags-de-classificação}

Tags definem quais slots de Esquadrão a unidade pode preencher e influenciam como a Persona a seleciona:

| Tag | Perfil Geral |
| ----- | ----- |
| `BATEDOR` | Alta velocidade, baixo HP. Custo baixo. Enche slots de flanqueamento |
| `DANO` | DPS elevado, HP moderado. Principal fonte de pressão direta |
| `TANK` | HP muito alto, velocidade baixa. Âncora de Esquadrões de ruptura |
| `SUPORTE` | Buffa aliados próximos (velocidade, resistência). Custo médio |
| `ELITE` | Atributos elevados em múltiplos parâmetros. Drop raro de Carta Pronta |
| `BOSS` | Evento único por horda. Drop garantido de Carta Pronta de alta raridade |

---

## **11.2 Espólios e Sistema de Drops** {#11.2-espólios-e-sistema-de-drops}

### **11.2.1 Fluxo de Drop** {#11.2.1-fluxo-de-drop}

Todo drop é processado pelo **Diretor** via `OnEnemyDeath`. O jogador nunca coleta manualmente — os recursos são adicionados ao inventário automaticamente.

OnEnemyDeath(unidade):  
    // 1\. Recursos básicos (sempre dropam)  
    jogador.materia \+= unidade.loot\_table.materia\_base  
    jogador.ouro    \+= unidade.loot\_table.ouro\_base

    // 2\. Núcleos Brutos (RNG ponderado pela tabela da unidade)  
    se random() \< unidade.loot\_table.chance\_nucleo:  
        se len(jogador.mochila\_nucleos) \< jogador.capacidade\_mochila:  
            jogador.mochila\_nucleos.append(NucleoBruto(origem=unidade.id))

    // 3\. Carta Pronta (apenas ELITE e BOSS, drop garantido)  
    se ELITE in unidade.tags ou BOSS in unidade.tags:  
        jogador.pasta\_drivers.append(gerar\_carta\_pronta(unidade.tier))

    // 4\. Diminishing Returns (anti-avalanche de AoE)  
    diretor.registrar\_morte\_no\_intervalo(unidade)  
    // O Diretor aplica fator de decaimento se muitas mortes ocorreram  
    // no mesmo intervalo de tempo — Núcleos extras são suprimidos

### **11.2.2 Tabela de Drops por Categoria** {#11.2.2-tabela-de-drops-por-categoria}

| Categoria | Matéria | Ouro | Núcleo Bruto | Carta Pronta |
| ----- | ----- | ----- | ----- | ----- |
| Batedor | Baixo | Baixo | Raro | Nunca |
| Dano | Médio | Médio | Incomum | Nunca |
| Tank | Alto | Médio | Comum | Nunca |
| Suporte | Baixo | Alto | Incomum | Nunca |
| Elite | Alto | Alto | Garantido | Garantido (baixa raridade) |
| Boss | Muito alto | Muito alto | Garantido (múltiplos) | Garantido (alta raridade) |

### **11.2.3 Datasets (Coleta Silenciosa para Progressão Permanente)** {#11.2.3-datasets-(coleta-silenciosa-para-progressão-permanente)}

Independentemente do drop de recursos, o sistema registra dados de comportamento que alimentam a **Biblioteca de Lógica** entre runs. Esses dados não têm impacto imediato — são processados apenas no Relatório Pós-Jogo.

DatasetBuffer {  
    mortes\_por\_tipo:             Map\<EnemyID, int\>  
    dano\_por\_tipo\_de\_torre:      Map\<ChassisID, int\>  
    superaquecimentos\_registrados: int  
    tempo\_sobrevivido:           float  // segundos  
    inimigos\_mortos\_em\_area:     int  
}

Exemplos de gatilhos de desbloqueio de Condição na Biblioteca:

| Dado Coletado | Condição Desbloqueada |
| ----- | ----- |
| Matou 100 Orcs | `Target: Tipo == Orc` |
| Sobreviveu 10 minutos | `Condição: Tempo > X` |
| 50 inimigos morreram em área AoE | `Condição: Inimigos em área > N` |
| Torre superaqueceu 20 vezes | `Condição: Calor próprio > X%` |

---

## **11.3 Intenções de Esquadrão (Macro-Táticas)** {#11.3-intenções-de-esquadrão-(macro-táticas)}

*(Ver também Seção 10.6 — Intenções de Esquadrão são definidas pela Persona e injetadas nas unidades via SetDirectives no momento do spawn.)*

Um **Esquadrão** é uma estrutura de dados que agrupa unidades relacionadas com uma tática compartilhada. Ele não existe como entidade em runtime — após o spawn, as unidades operam individualmente com suas diretivas injetadas.

Esquadrao {  
    id:              EsquadraoID  
    slots:           List\<Tag\>          // Tags necessárias para cada vaga  
    target\_override: TargetType         // Injetado em todas as unidades  
    mode\_override:   BehaviorMode       // Injetado em todas as unidades  
    flow\_field\_id:   FlowFieldID        // Qual mapa de navegação usar  
    nota\_sucesso:    float              // Atualizada pelo BatchDeTelemetria  
}

**Critério de Sucesso de um Esquadrão:** Pelo menos uma de suas unidades atingiu o objetivo definido pelo seu `target_override` (chegou ao núcleo, destruiu um gerador, etc.) dentro do tempo de vida da horda. Este booleano é o insumo principal para o peso na roleta da Fase 2 do Safe-Loop.

---

## **11.4 Intenções de Unidade (Micro-Comportamentos)** {#11.4-intenções-de-unidade-(micro-comportamentos)}

Micro-comportamentos são **reações automáticas** ativadas por condições específicas do ambiente de combate. São atributos do tipo de unidade — a Persona não os controla em tempo real; ela apenas seleciona unidades que possuem determinadas tags de reação.

### **11.4.1 Mutação por Luto (Retaliação)** {#11.4.1-mutação-por-luto-(retaliação)}

**Gatilho:** Um `TANK` ou `ELITE` do mesmo grupo é eliminado em um único burst de dano (morte instantânea relativa ao HP máximo — ex: dano recebido \> 80% do HP máximo).

**Comportamento:**

OnAliadoEliteEliminado(unidade\_reagindo, torre\_responsavel):  
    unidade\_reagindo.target\_temporario \= torre\_responsavel  
    unidade\_reagindo.mode\_temporario   \= TORRES\_PROXIMAS  
    unidade\_reagindo.timer\_retaliacao  \= 5.0  // segundos  
    // Após o timer: retorna ao target e mode originais

**Impacto de design:** Força o jogador a gerenciar qual torre "executa" os inimigos — matar tanques muito rápido com uma única torre focal pode concentrar retaliação sobre ela.

### **11.4.2 Espalhamento por AoE (Dispersão)** {#11.4.2-espalhamento-por-aoe-(dispersão)}

**Gatilho:** A unidade sofre qualquer dano classificado como `AREA`.

**Comportamento:**

OnDanoArea(unidade):  
    unidade.fator\_separacao\_vetorial \*= MULTIPLICADOR\_DISPERSAO  // ex: ×3.0  
    agendar\_retorno\_ao\_normal(delay=2.0)  
    // Durante o delay, a unidade se afasta das demais usando  
    // a força de separação do algoritmo de Steering (ver 12.5)

**Impacto de design:** Torna torres de AoE menos eficientes contra grupos que aprenderam a se dispersar; recompensa o uso combinado de torres singulares de alta precisão.

### **11.4.3 Comportamentos Padrão por Tag** {#11.4.3-comportamentos-padrão-por-tag}

| Tag | target\_padrao | mode\_padrao | Comportamento resultante |
| ----- | ----- | ----- | ----- |
| `BATEDOR` | `NUCLEO` | `IGNORAR_TUDO` | Corre pelo Flow Field ignorando colaterais, mas desviando de aliados |
| `DANO` | `NUCLEO` | `DESTRUIR_BLOQUEIOS` | Avança; se bloqueado, destrói o obstáculo |
| `TANK` | `NUCLEO` | `DESTRUIR_BLOQUEIOS` | Igual ao Dano, mas com HP muito maior como pára-raios |
| `SUPORTE` | `ALIADO_MAIS_FORTE` | `PROTEGER` | Persegue o aliado de maior HP; aplica buff por proximidade |

---

## **11.5 Movimentação e Pathfinding Dinâmico** {#11.5-movimentação-e-pathfinding-dinâmico}

### **11.5.1 Flow Field Pathfinding** {#11.5.1-flow-field-pathfinding}

O pathfinding dos inimigos usa **Flow Fields** — mapas de vetores pré-calculados que indicam a direção ótima a partir de cada célula do grid em direção a um objetivo. Este método é preferível ao A\* individual por unidade porque o custo de cálculo é pago **uma vez por objetivo**, independentemente do número de inimigos seguindo aquele objetivo.

FlowField {  
    objetivo:     Vector2Int           // Célula alvo (ex: posição do Núcleo)  
    vetores:      Map\<Vector2Int, Vector2\>  // Direção ótima por célula  
    // Construído via BFS (Dijkstra simplificado) do objetivo para fora  
}

**Construção do Flow Field:**

function ConstruirFlowField(objetivo, grid):  
    fila \= FilaCircular()  
    fila.enfileirar(objetivo, custo=0)  
      
    enquanto fila não vazia:  
        celula\_atual, custo\_atual \= fila.desenfileirar()  
          
        para cada vizinho de celula\_atual:  
            se vizinho.estado \== BLOCKED: continuar  
            custo\_vizinho \= custo\_atual \+ vizinho.custo\_de\_passagem  
            // custo\_de\_passagem é alto para torres (Intenção Criadores de Atalho)  
            // mas BLOCKED para muros normais  
              
            se custo\_vizinho \< melhor\_custo\_registrado\[vizinho\]:  
                melhor\_custo\_registrado\[vizinho\] \= custo\_vizinho  
                vetores\[vizinho\] \= direcao\_de(vizinho → celula\_atual)  
                fila.enfileirar(vizinho, custo\_vizinho)  
      
    retornar FlowField(vetores)

**Recalculo:** O Flow Field é recalculado **apenas quando o grid muda** (construção, destruição de estrutura, mudança de estado de célula). Durante o combate, as unidades apenas amostram o vetor da célula onde estão — operação O(1) por unidade por frame.

**Flow Fields Múltiplos:** Cada `target_override` de Esquadrão referencia um Flow Field diferente. O Gerenciador de Flow Fields mantém um mapa ativo por objetivo registrado, reusando cálculos quando múltiplos esquadrões têm o mesmo alvo.

GerenciadorFlowFields {  
    campos\_ativos: Map\<TargetType, FlowField\>  
      
    function obter\_vetor(target, posicao\_unidade):  
        campo \= campos\_ativos\[target\]  
        celula \= grid.celula\_em(posicao\_unidade)  
        retornar campo.vetores\[celula\]  
}

### **11.5.2 Movimentação Contínua (Steering Behaviours)** {#11.5.2-movimentação-contínua-(steering-behaviours)}

Apesar do pathfinding ser em grid, a **movimentação das unidades é contínua** (posição em coordenadas de mundo, não snap para células). O Flow Field fornece a direção macro; um sistema de **Steering** gerencia a física local:

function AtualizarMovimento(unidade, delta\_tempo):  
    // 1\. Direção macro do Flow Field  
    direcao\_campo \= GerenciadorFlowFields.obter\_vetor(unidade.target, unidade.posicao)  
      
    // 2\. Comportamento de Separação (evitar sobreposição com aliados)  
    forca\_separacao \= Vector2.zero  
    para cada aliado em unidade.aliados\_proximos:  
        forca\_separacao \+= (unidade.posicao \- aliado.posicao).normalizado / distancia  
    forca\_separacao \*= unidade.fator\_separacao\_vetorial  // ampliado em Dispersão  
      
    // 3\. Direção final combinada  
    direcao\_final \= (direcao\_campo \+ forca\_separacao).normalizado  
      
    // 4\. Aplicação de movimento  
    unidade.posicao \+= direcao\_final \* unidade.velocidade \* delta\_tempo

### **11.5.3 Comportamento ao Bloqueio Total de Rota** {#11.5.3-comportamento-ao-bloqueio-total-de-rota}

Se o jogador construir muros que bloqueiam completamente todos os caminhos até o objetivo, unidades com `BehaviorMode.DESTRUIR_BLOQUEIOS` reagem:

function AvaliarBloqueio(unidade):  
    vetor\_campo \= GerenciadorFlowFields.obter\_vetor(unidade.target, unidade.posicao)  
      
    // Se o vetor do campo for nulo (célula sem rota válida):  
    se vetor\_campo \== Vector2.zero:  
        estrutura\_alvo \= encontrar\_estrutura\_destrutivel\_mais\_proxima(unidade.posicao)  
        se estrutura\_alvo \!= null:  
            unidade.atacar(estrutura\_alvo)  
           // Ao destruir a estrutura: grid.set\_estado(celula, celula.terreno\_original)   
            // → dispara recalculo do Flow Field

**Nota de design:** Muros nunca tornam o grid inviolável — apenas aumentam o custo para o inimigo. A pressão sobre as estruturas defensivas físicas é sempre real e mensurável em HP de muro.

### **11.5.4 Spawn e Distribuição de Entrada** {#11.5.4-spawn-e-distribuição-de-entrada}

SpawnConfig {  
    pontos\_de\_spawn:   List\<Vector2Int\>  // Bordas do mapa definidas na geração procedural  
    ordem\_de\_spawn:    List\<SpawnEntry\>  // Sequência gerada nas Fases 4 e 5 do Safe-Loop  
    intervalo\_base:    float             // Delay entre instanciações consecutivas (segundos)  
}

SpawnEntry {  
    unidade\_id:       EnemyID  
    ponto\_de\_spawn:   int                // Índice em pontos\_de\_spawn  
    target\_override:  TargetType  
    mode\_override:    BehaviorMode  
    delay\_acumulado:  float              // Offset do início da horda  
}

A distribuição entre múltiplos pontos de spawn é decidida pela Persona durante a geração das listas (Fases 4 e 5). Esquadrões de flanqueamento (`Saturação por Bifurcação`) instanciam metade das unidades em um ponto de spawn e metade em outro, oposto — coordenação que existe apenas nos dados de spawn, não em comunicação em runtime entre as unidades.

# **12\. ARQUITETURA TÉCNICA (AGNÓSTICA DE ENGINE)** {#12.-arquitetura-técnica-(agnóstica-de-engine)}

Esta seção descreve as soluções de engenharia que sustentam a simulação. Todos os algoritmos são descritos em termos de estruturas de dados e lógica matemática — sem referência a componentes ou APIs de engines específicas.

---

## **12.1 Spatial Hashing e Detecção de Proximidade** {#12.1-spatial-hashing-e-detecção-de-proximidade}

### **12.1.1 O Problema** {#12.1.1-o-problema}

Torres precisam saber quais inimigos estão dentro do seu raio de alcance a cada tick. A abordagem ingênua — iterar sobre todos os inimigos vivos e medir a distância — tem complexidade **O(T × E)** por tick, onde T é o número de torres e E o número de inimigos. Em hordas densas, este custo é inaceitável.

São utilizadas duas abordagens complementares, escolhidas conforme o caso de uso:

---

### **12.1.2 Abordagem A — Cache por Evento de Zona (Torres)** {#12.1.2-abordagem-a-—-cache-por-evento-de-zona-(torres)}

Cada torre mantém internamente um **conjunto sem duplicatas** (`HashSet<EntityID>`) de entidades que estão atualmente dentro do seu raio de detecção. Este conjunto é atualizado de forma **reativa** — apenas quando uma entidade entra ou sai da zona — e não é consultado a cada frame.

// Estrutura interna da torre

Torre {

    raio\_deteccao:    float

    entidades\_no\_range: HashSet\<EntityID\>   // mantido sempre atualizado

    posicao:          Vector2

}

// Chamado uma vez quando um inimigo entra no raio da torre

function OnEntradaNoRaio(torre, entidade):

    torre.entidades\_no\_range.adicionar(entidade.id)

    entidade.OnMorte.registrar(callback=OnMorteNoRaio(torre, entidade.id))

// Chamado quando um inimigo sai do raio da torre

function OnSaidaDoRaio(torre, entidade\_id):

    torre.entidades\_no\_range.remover(entidade\_id)

// Chamado quando um inimigo morre (independente de ter saído do raio)

function OnMorteNoRaio(torre, entidade\_id):

    torre.entidades\_no\_range.remover(entidade\_id)

**Custo no tick:** Quando a fase SCAN é executada, a torre já possui a lista pronta. A iteração é sobre um conjunto pré-filtrado — não sobre todos os inimigos do mapa. O custo de manutenção (entrada/saída de zona) é pago no evento, não no tick.

**Integridade:** O uso de um conjunto sem duplicatas garante que eventos duplicados (mesma entidade entrando duas vezes por inconsistência física) não corrompam a lista.

---

### **12.1.3 Abordagem B — Grade de Hash Espacial (Consultas Amplas)** {#12.1.3-abordagem-b-—-grade-de-hash-espacial-(consultas-amplas)}

Para consultas que não pertencem a uma torre específica — como o Diretor verificando densidade de inimigos em uma região, ou a IA calculando concentração de ameaças — é utilizada uma **Grade de Hash Espacial** que divide o espaço de mundo em células lógicas de tamanho fixo.

GradeHashEspacial {

    tamanho\_celula: float                       // ex: 4.0 unidades de mundo

    buckets:        Map\<(int, int), List\<EntityID\>\>

    function \_hash(posicao: Vector2) → (int, int):

        return (

            floor(posicao.x / tamanho\_celula),

            floor(posicao.y / tamanho\_celula)

        )

    function registrar(entidade):

        chave \= \_hash(entidade.posicao)

        buckets\[chave\].adicionar(entidade.id)

        entidade.chave\_hash\_atual \= chave          // cache para remoção eficiente

    function atualizar\_posicao(entidade, nova\_posicao):

        nova\_chave \= \_hash(nova\_posicao)

        se nova\_chave \!= entidade.chave\_hash\_atual:

            buckets\[entidade.chave\_hash\_atual\].remover(entidade.id)

            buckets\[nova\_chave\].adicionar(entidade.id)

            entidade.chave\_hash\_atual \= nova\_chave

    function remover(entidade):

        buckets\[entidade.chave\_hash\_atual\].remover(entidade.id)

    function query\_raio(centro: Vector2, raio: float) → List\<EntityID\>:

        resultado \= \[\]

        raio\_em\_celulas \= ceil(raio / tamanho\_celula)

        chave\_centro \= \_hash(centro)

        para bx em \[chave\_centro.x \- raio\_em\_celulas .. chave\_centro.x \+ raio\_em\_celulas\]:

            para by em \[chave\_centro.y \- raio\_em\_celulas .. chave\_centro.y \+ raio\_em\_celulas\]:

                para cada id em buckets\[(bx, by)\]:

                    entidade \= repositorio.obter(id)

                    se distancia\_euclidiana(centro, entidade.posicao) \<= raio:

                        resultado.adicionar(id)

        return resultado

}

**Complexidade da query:** O(K) onde K é o número de entidades nos buckets inspecionados — tipicamente muito menor que o total de entidades no mapa.

**Atualização de posição:** Inimigos em movimento atualizam sua chave a cada frame. O custo de reavaliação é O(1) e só ocorre quando a entidade cruza o limite de uma célula da grade.

**Escolha do `tamanho_celula`:** Deve ser próximo ao maior raio de consulta esperado. Uma célula muito pequena fragmenta demais os buckets; uma célula muito grande torna o filtro grosseiro ineficiente.

---

## **12.2 Desacoplamento Temporal (Staggered Ticks)** {#12.2-desacoplamento-temporal-(staggered-ticks)}

### **12.2.1 O Problema** {#12.2.1-o-problema}

Se todas as torres executam seu ciclo de tick no mesmo frame do loop principal, e esse frame coincide com uma horda densa de inimigos processando pathfinding, o custo computacional concentrado causa picos de CPU perceptíveis.

### **12.2.2 Arquitetura de Timer Individual** {#12.2.2-arquitetura-de-timer-individual}

Cada entidade ativa possui seu próprio contador regressivo (`timer_restante`). O loop principal apenas decrementa esse contador. O tick pesado só ocorre quando o contador zera — e como diferentes entidades têm timers configurados em valores distintos (ou foram criadas em momentos diferentes), seus ticks naturalmente se distribuem ao longo do tempo.

// Loop principal (executa a cada frame)

function AtualizarEntidades(delta\_tempo: float):

    para cada entidade em entidades\_ativas:

        entidade.timer\_restante \-= delta\_tempo

        se entidade.timer\_restante \<= 0:

            entidade.ExecutarTick()

            entidade.timer\_restante \+= entidade.timer\_configurado

            // Nota: soma ao invés de atribuir — compensa overshoot

            // (ex: timer=1.0s, overshoot de 0.02s → próximo tick em 0.98s)

**Nota sobre o overshoot:** Usar `+= timer_configurado` (soma ao restante negativo) em vez de `= timer_configurado` (atribuição) preserva a precisão temporal acumulada ao longo de muitos ticks.

### **12.2.3 Agendador por Fila de Prioridade (TickScheduler)** {#12.2.3-agendador-por-fila-de-prioridade-(tickscheduler)}

Para maior controle sobre a distribuição, o sistema pode usar um **agendador explícito** baseado em uma fila de prioridade mínima (min-heap), onde a chave de prioridade é o timestamp do próximo tick de cada entidade.

TickScheduler {

    fila: MinHeap\<(float tempo\_proximo\_tick, EntityID id)\>

    function agendar(entidade, tempo\_atual):

        fila.inserir((tempo\_atual \+ entidade.timer\_configurado, entidade.id))

    function processar(tempo\_atual: float, limite\_por\_frame: int):

        processados \= 0

        enquanto fila não vazia

              E fila.peek().tempo \<= tempo\_atual

              E processados \< limite\_por\_frame:

            (tempo\_agendado, id) \= fila.extrair\_min()

            entidade \= repositorio.obter(id)

            se entidade.ativa:

                entidade.ExecutarTick()

                fila.inserir((tempo\_atual \+ entidade.timer\_configurado, id))

            // Entidades destruídas simplesmente não são reinseridas

            processados \+= 1

}

**`limite_por_frame`** é um parâmetro de designer que define o orçamento máximo de ticks processados por frame. Se a fila acumular mais ticks do que o limite, o excesso é processado nos frames seguintes — introduzindo delay mínimo, mas evitando picos.

**Complexidade:** Inserção e extração no min-heap são O(log N). Para N entidades ativas, processar M ticks por frame custa O(M log N) — bem comportado mesmo com centenas de entidades.

---

## **12.3 Grid Manager e Separação Lógica/Visual** {#12.3-grid-manager-e-separação-lógica/visual}

### **12.3.1 Duas Camadas do Grid** {#12.3.1-duas-camadas-do-grid}

O grid possui duas representações completamente separadas. Nunca há leitura cruzada em tempo de execução — a camada visual lê da lógica, mas nunca escreve nela.

┌──────────────────────────────────────────────────────────┐

│                    GRID MANAGER                          │

│                                                          │

│  ┌─────────────────────┐    ┌──────────────────────────┐ │

│  │   CAMADA LÓGICA     │    │    CAMADA VISUAL          │ │

│  │                     │───▶│                          │ │

│  │ CelulaLogica\[\]\[\]    │    │ Sprites / Tiles          │ │

│  │ \- estado: Enum      │    │ Atualiza apenas quando   │ │

│  │ \- entidade\_id: ?ID  │    │ a lógica muda (dirty)    │ │

│  │ \- custo\_passagem    │    │                          │ │

│  └─────────────────────┘    └──────────────────────────┘ │

│           ▲                                               │

│           │ Leitura por:                                  │

│           │ \- Flow Field Builder                          │

│           │ \- Validador de Construção                     │

│           │ \- Spatial Query                               │

└──────────────────────────────────────────────────────────┘

### **12.3.2 Estrutura da Célula Lógica** {#12.3.2-estrutura-da-célula-lógica}

CelulaLogica {

    coordenada:        (int, int)         // posição no grid

    estado:            EstadoCelula       // EMPTY | BLOCKED | RESOURCE

    entidade\_id:       EntityID | null    // qual estrutura ocupa esta célula

    custo\_passagem:    float              // para o Flow Field (default 1.0; muros \= infinito)

    dirty:             bool               // flag para notificar a camada visual

}

enum EstadoCelula:

    EMPTY     // livre para construção e passagem

    BLOCKED   // obstáculo ou construção — inimigos não passam (mas atacam se DestruirBloqueios)

    RESOURCE  // Veio de Cristal — livre para passagem, mas só Chassis Sonda pode construir aqui

### **12.3.3 Padrão Dirty Flag para Atualização Visual** {#12.3.3-padrão-dirty-flag-para-atualização-visual}

A camada visual não inspeciona o estado do grid a cada frame. Em vez disso, usa o padrão **Dirty Flag**:

function AlterarEstadoCelula(coordenada, novo\_estado, nova\_entidade\_id):

    celula \= grid\_logico\[coordenada\]

    celula.estado       \= novo\_estado

    celula.entidade\_id  \= nova\_entidade\_id

    celula.dirty        \= true

    // Notifica sistemas dependentes

    EventBus.disparar(GridAlterado, coordenada)

    // Flow Field Manager escuta GridAlterado e agenda recalculo

// Loop visual (executa a cada frame de renderização)

function AtualizarVisuais():

    para cada celula em celulas\_dirty:

        renderizador.atualizar\_tile(celula.coordenada, celula.estado, celula.entidade\_id)

        celula.dirty \= false

    limpar\_lista\_dirty()

Este padrão garante que o custo de atualização visual seja proporcional ao número de células que **mudaram**, não ao tamanho total do grid.

**Regra de Restauração de Célula:** Quando qualquer construção, torre ou obstáculo for destruído (seja por ataques inimigos ou pelo próprio jogador), o Grid Manager nunca deve resetar a célula cegamente para EMPTY. A função de destruição aplica celula.estado \= celula.terreno\_original. Isso garante que se um Extrator for destruído, a célula reverterá para RESOURCE, mantendo o Veio de Cristal intacto para regeneração. 

### **12.3.4 Validação de Construção** {#12.3.4-validação-de-construção}

Antes de confirmar qualquer construção, o Grid Manager executa a validação:

function ValidarConstrucao(chassis\_tipo, coordenada) → ResultadoValidacao:

    celula \= grid\_logico\[coordenada\]

    // Regra universal

    se celula.estado \== BLOCKED:

        return FALHA("Célula ocupada")

    // Regra específica do Chassis de Sonda

    se chassis\_tipo \== SONDA:

        se celula.estado \!= RESOURCE:

            return FALHA("Sonda requer Veio de Cristal")

        return OK

    // Regra para Chassis de Solo

    se chassis\_tipo \== SOLO:

        se celula.estado \!= EMPTY:

            return FALHA("Armadilha requer célula vazia")

        return OK  // armadilhas não bloqueiam passagem de inimigos

    // Todos os demais chassis

    se celula.estado \== EMPTY:

        return OK

    return FALHA("Tipo incompatível com estado da célula")

---

## **12.4 Flow Field Pathfinding** {#12.4-flow-field-pathfinding}

### **12.4.1 Visão Geral** {#12.4.1-visão-geral}

O Flow Field é um mapa de vetores pré-calculado que cobre todo o grid. Cada célula armazena a direção ótima para alcançar um objetivo específico. Inimigos amostram este mapa em O(1) por frame — independentemente do número de unidades seguindo o mesmo objetivo.

**Referência:** A construção do Flow Field foi descrita algoritmicamente na Seção 11.5.1. Esta seção detalha a gestão de múltiplos campos e a política de recalculo.

### **12.4.2 Gerenciador de Flow Fields** {#12.4.2-gerenciador-de-flow-fields}

GerenciadorFlowFields {

    campos\_ativos:     Map\<TargetType, FlowField\>

    campos\_sujos:      Set\<TargetType\>             // marcados para recalculo

    fila\_recalculo:    Queue\<TargetType\>            // processada no intervalo de horda

    // Chamado pelo EventBus ao receber GridAlterado

    function OnGridAlterado(coordenada):

        para cada (target, campo) em campos\_ativos:

            se coordenada afeta o caminho deste campo:

                campos\_sujos.adicionar(target)

    // Executa recalculo adiado (durante intervalo de horda ou pausa)

    function ProcessarRecalculos():

        para cada target em campos\_sujos:

            objetivo \= resolver\_posicao(target)

            campos\_ativos\[target\] \= ConstruirFlowField(objetivo, grid\_logico)

        campos\_sujos.limpar()

    function ObterVetor(target, posicao\_mundo) → Vector2:

        celula \= mundo\_para\_grid(posicao\_mundo)

        retornar campos\_ativos\[target\].vetores\[celula\]

}

### **12.4.3 Política de Recalculo** {#12.4.3-política-de-recalculo}

O recalculo é majoritariamente **adiado**, não imediato. Quando o grid muda (construção, destruição), o campo é marcado como sujo (`dirty`). O processamento efetivo ocorre:

1. **Durante o intervalo entre hordas** — janela de tempo ideal, sem inimigos em movimento  
2. **Durante a Pausa Tática** — o jogador pausou; processamento sem custo perceptível  
3. **Em budget parcial** — se a mudança de grid ocorrer no meio da horda, o algoritmo processa N células por frame até completar, limitando o custo por frame
4. **Recálculo Urgente (Flush Imediato)** — Se uma estrutura for destruída por inimigos (ex: rompimento de muro com horda aglomerada), o recálculo do Flow Field é forçado e executado integralmente no mesmo frame. Isso impede que os inimigos continuem presos agindo sob o Flow Field desatualizado diante de uma passagem recém-aberta.

O recalculo parcial funciona porque o BFS do Flow Field é intrinsecamente iterativo: a fila pode ser pausada e retomada sem invalidar o resultado parcial já calculado, desde que o grid não mude novamente durante o processo.

### **12.4.4 Tratamento de Rota Bloqueada** {#12.4.4-tratamento-de-rota-bloqueada}

Quando todas as rotas até o objetivo estão bloqueadas (`BLOCKED` por muros em todos os caminhos), o campo resultante conterá `Vector2.zero` nas células sem rota válida. A unidade interpreta este vetor da seguinte forma:

function ObterDirecaoMovimento(unidade) → Vector2:

    vetor \= GerenciadorFlowFields.ObterVetor(unidade.target, unidade.posicao)

    se vetor \== Vector2.zero:

        // Sem rota disponível

        se unidade.mode \== DESTRUIR\_BLOQUEIOS:

            alvo \= EncontrarEstruturaMaisProxima(unidade.posicao, tipo=DESTRUTIVEL)

            se alvo \!= null:

                return (alvo.posicao \- unidade.posicao).normalizado

        // IGNORAR\_TUDO sem rota → fica parado

        return Vector2.zero

    return vetor

---

## **12.5 Comportamento de Enxame (Steering Behaviours)** {#12.5-comportamento-de-enxame-(steering-behaviours)}

### **12.5.1 Modelo de Forças Combinadas** {#12.5.1-modelo-de-forças-combinadas}

A movimentação de cada inimigo resulta da soma ponderada de três forças de steering. O Flow Field fornece a direção macro; as forças locais gerenciam a interação entre unidades no espaço contínuo.

function CalcularVelocidade(unidade, delta\_tempo) → Vector2:

    // Força 1: Campo direcional (macro — pathfinding)

    forca\_campo \= GerenciadorFlowFields.ObterVetor(unidade.target, unidade.posicao)

    peso\_campo  \= 1.0

    // Força 2: Separação (evitar sobreposição com aliados)

    forca\_separacao \= Vector2.zero

    aliados\_proximos \= GradeHash.query\_raio(unidade.posicao, raio=unidade.raio\_separacao)

    para cada aliado em aliados\_proximos:

        delta \= unidade.posicao \- aliado.posicao

        distancia \= delta.magnitude

        se distancia \> 0:

            forca\_separacao \+= delta.normalizado \* (1.0 / distancia)

    forca\_separacao \*= unidade.fator\_separacao       // amplificado em dispersão AoE

    peso\_separacao   \= 0.4

    // Força 3: Coesão com o grupo (opcional — usado por SUPORTE e Esquadrões)

    forca\_coesao \= Vector2.zero

    se unidade.esquadrao\_id \!= null:

        centro\_esquadrao \= CalcularCentroEsquadrao(unidade.esquadrao\_id)

        forca\_coesao \= (centro\_esquadrao \- unidade.posicao).normalizado

    peso\_coesao \= 0.2

    // Combinação ponderada e normalização

    direcao\_final \= (forca\_campo   \* peso\_campo

                  \+  forca\_separacao \* peso\_separacao

                  \+  forca\_coesao  \* peso\_coesao).normalizado

    return direcao\_final \* unidade.velocidade

### **12.5.2 Amplificação de Separação (Dispersão por AoE)** {#12.5.2-amplificação-de-separação-(dispersão-por-aoe)}

Ao receber dano de área, o `fator_separacao` da unidade é temporariamente amplificado:

function OnDanoArea(unidade):

    unidade.fator\_separacao \= unidade.fator\_separacao\_base \* MULTIPLICADOR\_DISPERSAO

    AgendarReset(unidade, campo="fator\_separacao",

                 valor=unidade.fator\_separacao\_base,

                 delay=DURACAO\_DISPERSAO\_SEGUNDOS)

O amplificador temporal faz com que a força de separação domine sobre a força do campo, espalhando o grupo de forma reactiva. Após o delay, a separação retorna ao valor base e o grupo naturalmente se reconsolida conforme o Flow Field.

### **12.5.3 Modo PROTEGER (Unidades de Suporte)** {#12.5.3-modo-proteger-(unidades-de-suporte)}

Unidades com `BehaviorMode.PROTEGER` substituem a força do campo pela força de perseguição ao aliado-alvo:

se unidade.mode \== PROTEGER:

    aliado\_alvo \= repositorio.obter(unidade.aliado\_linkado\_id)

    se aliado\_alvo \== null ou aliado\_alvo.morto:

        unidade.mode \= unidade.mode\_padrao   // fallback ao comportamento padrão

        return CalcularVelocidade(unidade, delta\_tempo)

    forca\_campo \= (aliado\_alvo.posicao \- unidade.posicao).normalizado

    // Reduz velocidade para não ultrapassar o aliado

    distancia\_ao\_aliado \= distancia(unidade.posicao, aliado\_alvo.posicao)

    fator\_velocidade \= min(1.0, distancia\_ao\_aliado / DISTANCIA\_IDEAL\_PROTECAO)

    return forca\_campo \* unidade.velocidade \* fator\_velocidade

---

## **12.6 Otimizações e Escalabilidade** {#12.6-otimizações-e-escalabilidade}

### **12.6.1 Object Pooling (Reutilização de Objetos)** {#12.6.1-object-pooling-(reutilização-de-objetos)}

Instanciar e destruir objetos frequentemente (projéteis, inimigos, efeitos visuais) gera picos de alocação de memória e trabalho de coleta de lixo. O **Object Pool** pré-aloca um número fixo de objetos e os recicla.

ObjectPool\<T\> {

    disponiveis: Stack\<T\>

    em\_uso:      Set\<T\>

    fabrica:     function() → T

    function Obter() → T:

        se disponiveis vazio:

            objeto \= fabrica()      // cria novo apenas se pool esgotado

        senao:

            objeto \= disponiveis.pop()

        objeto.Resetar()

        em\_uso.adicionar(objeto)

        return objeto

    function Devolver(objeto: T):

        objeto.Desativar()

        em\_uso.remover(objeto)

        disponiveis.push(objeto)

}

Objetos gerenciados por pool: projéteis, partículas de calor, ícones de erro no mundo, instâncias de inimigos.

**Nota de sizing:** O pool deve ser pré-alocado com tamanho suficiente para o pico esperado (ex: máximo de projéteis simultâneos na tela) para evitar instanciações em runtime durante o combate.

### **12.6.2 Separação de Atualização e Renderização** {#12.6.2-separação-de-atualização-e-renderização}

A simulação lógica (timers, ticks, pathfinding, calor) não deve ser acoplada à taxa de quadros de renderização. A simulação roda em seu próprio passo de tempo fixo (`fixed_delta`), enquanto a renderização interpola entre estados para suavizar a exibição:

// Acumulador de tempo fixo

acumulador \+= delta\_tempo\_real

enquanto acumulador \>= PASSO\_FIXO:

    AtualizarSimulacao(PASSO\_FIXO)

    acumulador \-= PASSO\_FIXO

// Renderização usa fator de interpolação para posição suave

alpha \= acumulador / PASSO\_FIXO

RenderizarFrame(alpha)

Isso garante que inimigos em movimento apareçam suaves em altas taxas de quadros, enquanto a lógica de simulação permanece determinística e independente do FPS.

### **12.6.3 Comunicação por Event Bus (Desacoplamento de Sistemas)** {#12.6.3-comunicação-por-event-bus-(desacoplamento-de-sistemas)}

Sistemas isolados comunicam-se exclusivamente através de um barramento de eventos central. Nenhum sistema mantém referência direta a outro.

EventBus {

    listeners: Map\<EventType, List\<Callback\>\>

    function registrar(tipo, callback):

        listeners\[tipo\].adicionar(callback)

    function disparar(tipo, dados):

        para cada callback em listeners\[tipo\]:

            callback(dados)

}

// Eventos principais do sistema:

// GridAlterado(coordenada)

// EntidadeMorreu(entity\_id, posicao)

// EntidadeEntrandoNoRaio(torre\_id, entidade\_id)

// EntidadeSaindoDoRaio(torre\_id, entidade\_id)

// TickExecutado(entity\_id, resultado)

// HordaEncerrada(numero\_horda, batch\_telemetria)

// ManaInsuficiente(torre\_id)

// BurnoutIniciado(torre\_id)

Este padrão permite que, por exemplo, a destruição de um inimigo (`EntidadeMorreu`) notifique simultaneamente: o Grid Manager, o sistema de drops do Diretor, o dataset buffer, e todas as torres que tinham esse inimigo em seu HashSet de range — sem que nenhum desses sistemas conheça os demais diretamente.

---

# **13\. INTERFACE E UX** {#13.-interface-e-ux}

---

## **13.1 Editor de Entidade (The IDE)** {#13.1-editor-de-entidade-(the-ide)}

Ao selecionar qualquer estrutura ativa no grid, a **janela de inspeção** desta entidade é aberta. Esta janela é o principal ambiente de "programação" do jogador — o equivalente a um IDE de depuração em tempo real.

A janela é composta por três painéis laterais independentes, todos acessíveis sem fechar a janela ou pausar o jogo (a menos que o jogador pause manualmente).

### **13.1.1 Painel de Status (Monitor)** {#13.1.1-painel-de-status-(monitor)}

Exibe o estado em tempo real da entidade. Atualizado a cada frame.

┌──────────────────────────────────────────┐

│  \[TORRE A\] — Chassis Baluarte           │

│  ─────────────────────────────────────  │

│  HP:    ████████░░  80 / 100            │

│  MANA:  █████░░░░░  50 / 100            │

│  CALOR: ███████░░░  70%  ⚠              │

│  ─────────────────────────────────────  │

│  TIMER: \[━━━━━━━|   \] 1.2s / 2.0s      │

│                  ↕ (slider)             │

│  \[0.5s ─────────────────── 10.0s\]      │

└──────────────────────────────────────────┘

**Campos:**

* **HP** — barra com valor atual/máximo. Pisca em vermelho quando em Burnout  
* **MANA** — nível do buffer local. Ícone de alerta quando abaixo do custo de um disparo  
* **CALOR** — barra de gradiente (verde → amarelo → laranja → vermelho). Exibe percentual numérico  
* **TIMER** — barra de progresso regressiva. O slider abaixo permite ajuste em tempo real (aplica no próximo tick)

### **13.1.2 Painel de Hardware (Blocos)** {#13.1.2-painel-de-hardware-(blocos)}

Lista os **Blocos de Comportamento** da entidade na ordem de execução (cascata fall-through).

┌──────────────────────────────────────────┐

│  BLOCOS DE COMPORTAMENTO                │

│  ─────────────────────────────────────  │

│  \[●\] BLOCO 1  \[AND\] Custo: 6🌡           │

│      └─ \[Inimigo no range\]    \[1🌡\]      │

│      └─ \[HP \< 50%\]            \[3🌡\]      │

│      └─ \[Tipo \== Orc\]         \[2🌡\]      │

│         Target: \[Menor HP ▾\]            │

│  ─────────────────────────────────────  │

│  \[●\] BLOCO 2  \[OR\]  Custo: 3🌡           │

│      └─ \[Inimigo no range\]    \[1🌡\]      │

│      └─ \[Calor \< 50%\]         \[2🌡\]      │

│         Target: \[Mais Próximo ▾\]        │

│  ─────────────────────────────────────  │

│  \[○\] BLOCO 3  \[AND\] Custo: 0🌡  INATIVO │

│  ─────────────────────────────────────  │

│  \[+ Adicionar Bloco\]                    │

└──────────────────────────────────────────┘

**Interações:**

* **\[●\] / \[○\]** — toggle de ativação do bloco. Blocos inativos são visualmente acinzentados e não geram calor  
* **\[AND\] / \[OR\]** — toggle do operador lógico do bloco  
* **Custo: N🌡** — previsão de calor cobrado a cada tentativa deste bloco (soma das condições). Atualizado em tempo real ao adicionar/remover condições  
* **\[+ Adicionar Bloco\]** — cria novo bloco vazio abaixo dos existentes  
* **Arrastar blocos** — reordena a prioridade da cascata

### **13.1.3 Painel de Software (Lógica)** {#13.1.3-painel-de-software-(lógica)}

Exibido ao selecionar um Bloco específico. Mostra as **Condições** encaixadas naquele bloco.

┌──────────────────────────────────────────┐

│  BLOCO 1 — Condições (AND)              │

│  ─────────────────────────────────────  │

│  ┌────────────────────┐  \[🌡1\]  \[✕\]    │

│  │  Inimigo no range  │                 │

│  └────────────────────┘                 │

│  ┌────────────────────┐  \[🌡3\]  \[✕\]    │

│  │   HP inimigo \< 50% │                 │

│  └────────────────────┘                 │

│  ┌────────────────────┐  \[🌡2\]  \[✕\]    │

│  │   Tipo \== Orc      │                 │

│  └────────────────────┘                 │

│                                         │

│  \[🌡 Custo total do Bloco: 6\]           │

│                                         │

│  \[+ Encaixar Condição da Biblioteca\]    │

└──────────────────────────────────────────┘

**Encaixar Condição:** abre a **Biblioteca Global** filtrada pelas condições desbloqueadas pelo jogador. Cada condição exibe seu custo térmico antes da seleção — o jogador pode avaliar o impacto antes de confirmar.

**Custo total do Bloco:** atualizado dinamicamente. Permite que o jogador veja o impacto térmico acumulado antes de salvar.

---

## **13.2 Feedback Visual e Depuração** {#13.2-feedback-visual-e-depuração}

### **13.2.1 Console da Torre** {#13.2.1-console-da-torre}

Cada entidade mantém um **log circular** das últimas N ações (N configurável, padrão: 10 entradas). Exibido no painel de Status ao inspecionar a torre.

ConsoleLog {

    entradas: CircularBuffer\<LogEntry\>   // sobrescreve a mais antiga quando cheio

    function registrar(tipo, dados):

        entrada \= LogEntry(

            tick:    tick\_atual,

            tipo:    tipo,           // OK | IDLE | GHOST\_HEAT | NO\_MANA | FRIENDLY\_FIRE | ERROR

            dados:   dados

        )

        entradas.inserir(entrada)

}

**Exemplos de entradas no console:**

| Tipo | Exibição |
| ----- | ----- |
| `OK` | `Tick 450: Scan ✓ → Target: Orc_07 → Disparado` |
| `IDLE` | `Tick 451: Nenhum bloco aprovado → IDLE` |
| `GHOST_HEAT` | `Tick 452: Check TRUE → Alvo destruído antes do Execute` |
| `NO_MANA` | `Tick 453: Check TRUE → Mana insuficiente (0/5) → Abortado` |
| `FRIENDLY_FIRE` | `Tick 454: ⚠ Execute → Alvo: Torre_B (aliado!) → Disparado` |

### **13.2.2 Ícones de Estado no Mundo (World-Space UI)** {#13.2.2-ícones-de-estado-no-mundo-(world-space-ui)}

Ícones temporários flutuantes aparecem **sobre a torre no mapa**, visíveis sem abrir o painel de inspeção. Permitem triagem rápida durante o combate.

| Ícone | Condição | Duração |
| ----- | ----- | ----- |
| 🌡 (vermelho pulsante) | Calor ≥ 80% | Permanente enquanto ativo |
| 💀 | Burnout ativo (HP sofrendo dano) | Permanente enquanto ativo |
| ❌ | Erro lógico (Friendly Fire, loop impossível) | 3 segundos |
| ⚡ | Mana insuficiente para disparar | Permanente enquanto ativo |
| ⏸ | IDLE (nenhum bloco aprovado no último tick) | 2 segundos |
| 🔗 | Desconectado da rede de mana (Starvation) | Permanente enquanto ativo |

### **13.2.3 Visualização de Calor nas Torres** {#13.2.3-visualização-de-calor-nas-torres}

O gradiente visual de calor é mapeado diretamente sobre o sprite da torre como uma sobreposição de cor:

function CalcularCorCalor(percentual\_calor: float) → Color:

    se percentual\_calor \< 0.5:

        return lerp(COR\_FRIA, COR\_QUENTE, percentual\_calor \* 2.0)

        // Azul/verde → Amarelo

    senao:

        return lerp(COR\_QUENTE, COR\_CRITICA, (percentual\_calor \- 0.5) \* 2.0)

        // Amarelo → Vermelho

// COR\_FRIA    \= verde/azul (operação normal)

// COR\_QUENTE  \= amarelo/laranja (atenção)

// COR\_CRITICA \= vermelho intenso \+ partículas de fumaça (burnout iminente)

Partículas de fumaça são emitidas em escala progressiva a partir de 70% de calor. A intensidade da emissão é função linear do calor entre 70% e 100%.

---

## **13.3 HUD Global e Inventários** {#13.3-hud-global-e-inventários}

O HUD global é dividido em quatro regiões fixas que não sobrepõem o grid de jogo.

### **13.3.1 Barra de Recursos (Região Superior)** {#13.3.1-barra-de-recursos-(região-superior)}

┌────────────────────────────────────────────────────────┐

│  ⚙ Matéria: 240   💰 Ouro: 1.450   ✨ Mana: 180/500  │

│  ⏱ 14:32 restantes               \[PAUSA\]              │

└────────────────────────────────────────────────────────┘

* **Matéria / Ouro:** contadores simples (sem máximo)  
* **Mana:** exibe estoque total disponível (soma de todos os buffers de geradores conectados à rede do jogador)  
* **Timer:** contagem regressiva do tempo de sobrevivência da run  
* **PAUSA:** ativa o Modo de Codificação (ver Seção 2.3 do documento principal)

### **13.3.2 Mochila de Núcleos (Região Direita)** {#13.3.2-mochila-de-núcleos-(região-direita)}

Grade de slots representando os Núcleos Brutos coletados, aguardando processamento no Sintetizador.

┌───────────────────────────┐

│  NÚCLEOS BRUTOS  \[8/15\]  │

│  ┌───┬───┬───┬───┬───┐   │

│  │ N │ N │ N │ N │ N │   │

│  ├───┼───┼───┼───┼───┤   │

│  │ N │ N │ N │   │   │   │

│  └───┴───┴───┴───┴───┘   │

│  \[Abrir Sintetizador ▸\]  │

└───────────────────────────┘

O número entre colchetes mostra `atual/capacidade_maxima`. Ao atingir o máximo, novos drops de Núcleos são descartados — incentivando o jogador a processar o backlog.

### **13.3.3 Sintetizador (Ícone de Status Compacto \+ Modal)** {#13.3.3-sintetizador-(ícone-de-status-compacto-+-modal)}

No HUD, o Sintetizador aparece como um ícone de status que exibe o progresso atual:

\[🔬 Em processo: ████░░░░ 52%\]   // processando

\[🔬 Ocioso\]                       // fila vazia

\[🔬 Aguardando: 4 na fila\]        // processando \+ fila

Ao clicar, abre o modal completo:

┌─────────────────────────────────────────────┐

│         SINTETIZADOR ARCANO                 │

│  ─────────────────────────────────────────  │

│  COMPILANDO:  Núcleo de Orc Blindado        │

│  \[████████████░░░░░░\] 62%  \~12s restantes   │

│  Taxa de ativação paga: 200 Ouro            │

│  ─────────────────────────────────────────  │

│  FILA (3):                                  │

│  1\. Núcleo de Goblin Batedor                │

│  2\. Núcleo de Slime Mágico                  │

│  3\. Núcleo de Orc Blindado                  │

│  ─────────────────────────────────────────  │

│  \[Adicionar à fila ▸\] \[Cancelar processo\]   │

└─────────────────────────────────────────────┘

### **13.3.4 Pasta de Drivers (Região Inferior — A Mão do Jogador)** {#13.3.4-pasta-de-drivers-(região-inferior-—-a-mão-do-jogador)}

Faixa horizontal exibindo todas as Cartas de Componente disponíveis para instalação.

┌──────────────────────────────────────────────────────────────┐

│  PASTA DE DRIVERS                                            │

│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐   │

│  │ Besta│ │ Olho │ │Banco │ │Exaus-│ │Bomba │ │ Orbe │   │

│  │ Rept │ │Crist │ │ Mana │ │  tor │ │ Mana │ │Plasma│   │

│  │\[Físi\]│ │\[Pass\]│ │\[Pass\]│ │\[Pass\]│ │\[Dist\]│ │\[Mág\] │   │

│  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘   │

└──────────────────────────────────────────────────────────────┘

**Etiquetas de tipo:** `[Físi]` \= Ação Ofensiva Física, `[Pass]` \= Suporte Passivo, `[Dist]` \= Distribuição, `[Mág]` \= Ação Mágica.

**Instalação:** O jogador arrasta uma Carta para o slot compatível na janela de inspeção de uma torre. O sistema valida a compatibilidade de slot antes de aceitar. A carta desaparece da Pasta ao ser instalada.

**Retorno:** Torres destruídas retornam automaticamente as cartas à Pasta via evento `EntidadeMorreu`.

---

## **13.4 Modo Blueprint** {#13.4-modo-blueprint}

### **13.4.1 Ativação** {#13.4.1-ativação}

O Modo Blueprint é ativado automaticamente ao:

* Selecionar qualquer Chassis Conector (Distribuidor) no grid  
* Entrar no modo de construção de qualquer estrutura logística  
* Pressionar a tecla de atalho dedicada (toggle manual)

### **13.4.2 O que é Exibido** {#13.4.2-o-que-é-exibido}

Sobre o grid normal, o Modo Blueprint renderiza uma camada de sobreposição:

\[Gerador A\] ─── link ativo ───▶ \[Distribuidor 1\] ─── link ativo ───▶ \[Torre X\]

                                        │

                                        └── link ativo ───▶ \[Torre Y\]

                                        

\[Gerador B\] ─ ─ ─ link inativo ─ ─ ─▶ \[Distribuidor 2\]   ← sem alvo configurado

**Representação visual dos links:**

* **Linha sólida \+ cor da Mana** — link ativo com fluxo confirmado (ambas as estruturas dentro do raio de alcance)  
* **Linha tracejada \+ cinza** — link configurado mas fora do alcance (gap na rede)  
* **Linha vermelha** — link configurado mas estrutura de destino destruída

### **13.4.3 Diagnóstico de Starvation** {#13.4.3-diagnóstico-de-starvation}

O Modo Blueprint é a ferramenta primária para diagnosticar falhas de rede. Ao selecionar uma torre que exibe o ícone 🔗 (Starvation), o Blueprint destaca em vermelho o ponto exato da cadeia onde o link está quebrado — eliminando a necessidade de inspeção manual estrutura por estrutura.

### **13.4.4 Implementação** {#13.4.4-implementação}

ModoBlueprintRenderer {

    function RenderizarLinks():

        para cada distribuidor em estruturas\_ativas(tipo=CONECTOR):

            config \= distribuidor.software.obter\_config\_distribuicao()

            se config \== null: continuar

            // Link da fonte (Gerador → Distribuidor)

            fonte \= config.estrutura\_fonte

            se fonte \!= null:

                dentro\_do\_alcance \= distancia(distribuidor.posicao, fonte.posicao)

                                    \<= distribuidor.raio\_alcance

                cor \= COR\_ATIVO se dentro\_do\_alcance senao COR\_INATIVO

                DesenharLinha(fonte.posicao, distribuidor.posicao, cor)

            // Link do destino (Distribuidor → Torre)

            destino \= config.estrutura\_destino

            se destino \!= null:

                dentro\_do\_alcance \= distancia(distribuidor.posicao, destino.posicao)

                                    \<= distribuidor.raio\_alcance

                cor \= COR\_ATIVO se dentro\_do\_alcance senao COR\_INATIVO

                DesenharLinha(distribuidor.posicao, destino.posicao, cor)

            senao:

                DesenharIconeAlerta(distribuidor.posicao)  // sem destino configurado

}

---

# **14\. ALGORITMOS CHAVE (DETALHES ESTRUTURAIS)** {#14.-algoritmos-chave-(detalhes-estruturais)}

Esta seção consolida a especificação completa dos algoritmos centrais do jogo — com ênfase em casos de borda, invariantes garantidos e análise de complexidade. Para contexto de design, consultar as seções referenciadas.

---

## **14.1 Fall-through Block Execution** {#14.1-fall-through-block-execution}

**Contexto de design:** Seção 8 (Blocos e Condições) e Seção 3.2 (Ciclo de Processamento)

### **14.1.1 Especificação Completa** {#14.1.1-especificação-completa}

function ExecutarBlocos(entidade) → ResultadoTick:

    // PRÉ-CONDIÇÃO: entidade.timer\_restante \<= 0

    // INVARIANTE: no máximo 1 bloco executa por chamada desta função

    para cada bloco em entidade.blocos ordenados por prioridade:

        // Regra 1: Blocos inativos são completamente ignorados

        se bloco.ativo \== false:

            continuar   // sem calor, sem verificação

        // Regra 2: Calor de verificação é cobrado ANTES da avaliação

        // Não há estorno se o bloco falhar ou o alvo sumir

        entidade.calor \+= bloco.custo\_calorico\_total

        // custo\_calorico\_total \= soma(condicao.calor para cada condicao em bloco.condicoes)

        // Regra 3: Avaliação com operador configurado

        se bloco.operador \== AND:

            aprovado \= todos(avaliar(c, entidade.entidades\_no\_range)

                            para c em bloco.condicoes)

        senao:  // OR

            aprovado \= qualquer(avaliar(c, entidade.entidades\_no\_range)

                               para c em bloco.condicoes)

        // Regra 4: Bloco sem condições retorna TRUE automaticamente

        se bloco.condicoes vazio:

            aprovado \= true

        se aprovado \== false:

            continuar   // tenta o próximo bloco ativo

        // Regra 5: Filtragem de alvo (apenas para hardware Target-Based)

        se entidade.hardware.requer\_alvo:

            alvo \= FiltrarAlvo(entidade.entidades\_no\_range, bloco.filtro\_alvo)

            // Ghost Heat: alvo some entre Check e Execute

            se alvo \== null:

                // Calor de Check JÁ FOI cobrado — não há estorno

                // Mana NÃO é deduzida

                // Calor de Ativação NÃO é cobrado

                return ResultadoTick.GHOST\_HEAT

            // Regra 6: Execução — cobrada apenas aqui

            ExecutarAcaoHardware(entidade, alvo)

            entidade.mana  \-= entidade.hardware.custo\_mana

            entidade.calor \+= entidade.hardware.custo\_calorico\_ativacao

            return ResultadoTick.EXECUTADO(alvo)

        senao:  // hardware No-Target (geradores, armadilhas de área)

            ExecutarAcaoHardware(entidade, alvo=null)

            entidade.mana  \-= entidade.hardware.custo\_mana

            entidade.calor \+= entidade.hardware.custo\_calorico\_ativacao

            return ResultadoTick.EXECUTADO(null)

    // Nenhum bloco passou

    return ResultadoTick.IDLE

### **14.1.2 Casos de Borda Garantidos** {#14.1.2-casos-de-borda-garantidos}

| Cenário | Comportamento Garantido |
| ----- | ----- |
| Todos os blocos inativos | Retorna IDLE sem gerar nenhum calor |
| Bloco com 0 condições | Aprovado automaticamente (always-fire) |
| Mana insuficiente no Execute | **Não tratado aqui** — hardware deve checar antes de executar e retornar `NO_MANA` se insuficiente |
| Alvo é aliado | Executa normalmente (Friendly Fire intencional — ver 3.3) |
| `entidades_no_range` vazio | Condições dependentes de inimigo retornam false; bloco falha limpo |
| Dois blocos aprovam no mesmo tick | Impossível por design: `break` implícito no `return` do primeiro aprovado |

### **14.1.3 Complexidade** {#14.1.3-complexidade}

* **Pior caso:** O(B × C) onde B \= número de blocos ativos, C \= número médio de condições por bloco  
* **Caso médio:** O(B\_até\_aprovação × C) — para quando o primeiro bloco aprova cedo  
* **Nota:** não há short-circuit evaluation por design (ver Seção 7.8 do documento principal). Mesmo com operador AND, todas as condições do bloco são cobradas termicamente.

---

## **14.2 Safe Budgeting da Persona** {#14.2-safe-budgeting-da-persona}

**Contexto de design:** Seção 10.5 (Algoritmo de Compra Segura — 6 Fases)

### **14.2.1 Invariantes Garantidos pelo Algoritmo** {#14.2.1-invariantes-garantidos-pelo-algoritmo}

1. **Nunca gasta mais do que o orçamento:** cada fase deduz de saldos isolados antes de avançar  
2. **Nunca viola o mínimo de esquadrões:** a checagem de falência (Fase 3b) garante retrocesso até satisfazer o mínimo ou esvaziar a lista  
3. **Nunca trava em loop infinito:** a checagem de falência só remove esquadrões e a lista tem tamanho finito  
4. **Preços congelados durante o loop:** a inflação (Fase 6\) é aplicada apenas após o encerramento de todas as compras

### **14.2.2 Estrutura de Dados Completa** {#14.2.2-estrutura-de-dados-completa}

EstadoCompra {

    orcamento\_esquadroes:   int

    orcamento\_soltas:       int

    lista\_esquadroes:       List\<Esquadrao\>

    orcamentos\_travados:    Map\<EsquadraoID, int\>

    listas\_spawn:           Map\<EsquadraoID, List\<EnemyID\>\>

    lista\_spawn\_soltas:     List\<EnemyID\>

    transbordo\_acumulado:   int     // sobras das compras micro

}

### **14.2.3 Função de Custo Mínimo de um Esquadrão** {#14.2.3-função-de-custo-mínimo-de-um-esquadrão}

function CustoMinimoEsquadrao(esquadrao, tabela\_precos) → int:

    custo\_total \= 0

    para cada tag em esquadrao.slots:

        candidatos \= \[u para u em catalogo se tag in u.tags\]

        custo\_minimo\_tag \= min(tabela\_precos\[u.id\] para u em candidatos)

        custo\_total \+= custo\_minimo\_tag

    return custo\_total

### **14.2.4 Roleta Ponderada (Weighted Random)** {#14.2.4-roleta-ponderada-(weighted-random)}

Usada nas Fases 2, 4 e 5\. Implementação por normalização linear:

function WeightedRandom(candidatos, campo\_peso) → Candidato:

    // Pré-condição: candidatos não vazio

    total \= soma(candidato\[campo\_peso\] para cada candidato)

    r \= random\_uniforme(0.0, total)

    acumulado \= 0.0

    para cada candidato em candidatos:

        acumulado \+= candidato\[campo\_peso\]

        se acumulado \>= r:

            return candidato

    return candidatos\[-1\]  // fallback para float imprecisão

**Complexidade:** O(N) por sorteio onde N \= número de candidatos.

---

## **14.3 Dynamic Inflation System** {#14.3-dynamic-inflation-system}

**Contexto de design:** Seção 10.5 Fase 6

### **14.3.1 Estado do Mercado** {#14.3.1-estado-do-mercado}

EstadoMercado {

    multiplicadores:  Map\<EnemyID, float\>   // inicializados em 1.0

    compras\_rodada:   Set\<EnemyID\>          // quais foram comprados nesta horda

}

### **14.3.2 Algoritmo Completo** {#14.3.2-algoritmo-completo}

INFLACAO\_POSITIVA  \= 0.05

INFLACAO\_NEGATIVA  \= 0.02

TETO               \= 1.20

PISO               \= 0.80

function AtualizarMercado(estado\_mercado, catalogo):

    para cada unidade em catalogo:

        mult\_atual \= estado\_mercado.multiplicadores\[unidade.id\]

        se unidade.id in estado\_mercado.compras\_rodada:

            novo\_mult \= min(TETO, mult\_atual \+ INFLACAO\_POSITIVA)

        senao:

            novo\_mult \= max(PISO, mult\_atual \+ INFLACAO\_NEGATIVA)

        estado\_mercado.multiplicadores\[unidade.id\] \= novo\_mult

    estado\_mercado.compras\_rodada.limpar()

function PrecoEfetivo(unidade\_id, estado\_mercado) → int:

    return round(custo\_base\[unidade\_id\] \* estado\_mercado.multiplicadores\[unidade\_id\])

### **14.3.3 Propriedades do Sistema** {#14.3.3-propriedades-do-sistema}

* **Convergência natural:** Unidades nunca compradas convergem para 80% do preço base (piso). Unidades sempre compradas convergem para 120% (teto). O sistema é auto-regulante  
* **Memória:** O multiplicador persiste entre hordas — o mercado lembra do histórico de compra  
* **Reset entre runs:** Os multiplicadores são zerados (voltam a 1.0) no início de cada run nova

---

## **14.4 Staggered Tick Scheduling** {#14.4-staggered-tick-scheduling}

**Contexto de design:** Seção 12.2

### **14.4.1 Agendador por Min-Heap (Versão de Referência)** {#14.4.1-agendador-por-min-heap-(versão-de-referência)}

// Estrutura do item no heap

TickItem {

    tempo\_proximo\_tick: float    // chave de ordenação

    entidade\_id:        EntityID

}

// Heap ordenado por tempo\_proximo\_tick crescente

TickScheduler {

    heap:       MinHeap\<TickItem\>

    repositorio: Map\<EntityID, Entidade\>

    function Registrar(entidade, tempo\_atual):

        // Distribui ticks iniciais com jitter para evitar sincronização

        jitter \= random\_uniforme(0.0, entidade.timer\_configurado)

        heap.inserir(TickItem(

            tempo\_proximo\_tick \= tempo\_atual \+ jitter,

            entidade\_id        \= entidade.id

        ))

    function Desregistrar(entidade\_id):

        // Não remove do heap — apenas marca como inativa

        // O item será descartado quando extraído

        repositorio.obter(entidade\_id).ativa \= false

    function Processar(tempo\_atual, limite\_por\_frame):

        processados \= 0

        enquanto heap não vazio

              E heap.peek().tempo\_proximo\_tick \<= tempo\_atual

              E processados \< limite\_por\_frame:

            item \= heap.extrair\_min()

            entidade \= repositorio.obter(item.entidade\_id)

            se entidade \== null ou entidade.ativa \== false:

                continuar   // descarta silenciosamente entidades destruídas

            entidade.ExecutarTick()

            // Reagenda para o próximo tick

            heap.inserir(TickItem(

                tempo\_proximo\_tick \= item.tempo\_proximo\_tick \+ entidade.timer\_configurado,

                entidade\_id        \= item.entidade\_id

            ))

            processados \+= 1

}

### **14.4.2 Jitter de Inicialização** {#14.4.2-jitter-de-inicialização}

O `jitter` no registro inicial é crítico. Sem ele, todas as entidades criadas no mesmo frame teriam seus primeiros ticks sincronizados — anulando o benefício do escalonamento. O jitter distribui os primeiros ticks uniformemente ao longo de um período de `timer_configurado`.

### **14.4.3 Tratamento de Timer Alterado pelo Jogador** {#14.4.3-tratamento-de-timer-alterado-pelo-jogador}

Quando o jogador altera o timer via slider durante a Pausa Tática, o agendador não re-insere o item imediatamente. A alteração é salva na entidade e aplicada apenas no próximo reagendamento (após o tick atual completar):

function AlterarTimer(entidade, novo\_timer):

    entidade.timer\_configurado \= novo\_timer

    // O heap ainda contém o item antigo com o tempo antigo

    // No próximo Processar(), ao reagendar: usa entidade.timer\_configurado atualizado

    // Isso garante hot-reload seguro (ver Seção 2.3 do documento principal)

---

## **14.5 Spatial Query Optimization** {#14.5-spatial-query-optimization}

**Contexto de design:** Seção 12.1

### **14.5.1 Escolha de Estrutura por Caso de Uso** {#14.5.1-escolha-de-estrutura-por-caso-de-uso}

| Caso de Uso | Estrutura Recomendada | Justificativa |
| ----- | ----- | ----- |
| Torres verificando alcance | Cache por evento (HashSet local) | Custo O(1) no tick; atualização reativa |
| Diretor consultando densidade de área | Grade de Hash Espacial | Consulta ampla e irregular |
| Alvo mais próximo (filtro de Target) | Iteração sobre HashSet local pré-filtrado | Conjunto já é pequeno pós-filtro de range |
| Pathfinding (Flow Field build) | BFS sobre grid lógico | Grid fixo, custo pago uma vez |

### **14.5.2 Filtragem de Alvo (FilterTarget)** {#14.5.2-filtragem-de-alvo-(filtertarget)}

function FiltrarAlvo(candidatos: Set\<EntityID\>, filtro: FiltroAlvo) → EntityID | null:

    se candidatos vazio:

        return null

    lista \= \[repositorio.obter(id) para id em candidatos se repositorio.obter(id) \!= null\]

    se lista vazio:

        return null

    senao se filtro \== MAIS\_PROXIMO:

        return min(lista, chave=lambda e: e.distancia\_ao\_atirador)

    senao se filtro \== MENOR\_HP:

        return min(lista, chave=lambda e: e.hp\_atual)

    senao se filtro \== MAIS\_RAPIDO:

        return max(lista, chave=lambda e: e.velocidade\_atual)

    senao se filtro \== ALEATORIO:

        return lista\[random\_inteiro(0, len(lista) \- 1)\]

    return null   // filtro desconhecido — falha segura

**Complexidade:** O(K) onde K \= tamanho do HashSet local da torre. K é tipicamente pequeno (\< 20 entidades) para raios de alcance médios.

### **14.5.3 Manutenção do HashSet de Range (Detecção de Entrada/Saída)** {#14.5.3-manutenção-do-hashset-de-range-(detecção-de-entrada/saída)}

A zona de detecção de cada torre é representada como um círculo lógico. A verificação de entrada/saída é executada pelo **sistema de colisão lógico** — não pelo loop de ticks:

SistemaDeteccaoZonas {

    // Executado a cada passo de simulação (não por tick de torre)

    function Atualizar(entidades\_moveis, torres):

        para cada entidade em entidades\_moveis:

            para cada torre em torres\_proximas(entidade.posicao):

                estava\_dentro \= torre.entidades\_no\_range.contem(entidade.id)

                esta\_dentro   \= distancia(entidade.posicao, torre.posicao)

                                \<= torre.raio\_deteccao

                se estava\_dentro e não esta\_dentro:

                    OnSaidaDoRaio(torre, entidade.id)

                se não estava\_dentro e esta\_dentro:

                    OnEntradaNoRaio(torre, entidade)

}

A otimização de `torres_proximas(posicao)` usa a própria Grade de Hash Espacial com as torres registradas — evitando verificar todas as torres para cada inimigo.

---

# **15\. FLUXO PROCESSUAL E CASOS DE BORDA** {#15.-fluxo-processual-e-casos-de-borda}

---

## **15.1 Geração de Mapa e Inicialização** {#15.1-geração-de-mapa-e-inicialização}

### **15.1.1 Máquina de Estados de Inicialização** {#15.1.1-máquina-de-estados-de-inicialização}

SEED

  │

  ▼

┌───────────────────────────────────────────────────────────┐

│  1\. GERAÇÃO DE OBSTÁCULOS NATURAIS                        │

│     Algoritmo: Cellular Automata ou ruído Perlin          │

│     Resultado: células BLOCKED distribuídas no grid       │

│     Restrição: não pode bloquear todas as rotas entre     │

│                os pontos de spawn e o núcleo              │

└───────────────────────┬───────────────────────────────────┘

                        │

                        ▼

┌───────────────────────────────────────────────────────────┐

│  2\. POSICIONAMENTO DE VEIOS DE CRISTAL                    │

│     Regra: células RESOURCE não podem estar adjacentes    │

│            a menos de D\_MIN tiles do núcleo               │

│     (força o jogador a expandir a defesa)                 │

└───────────────────────┬───────────────────────────────────┘

                        │

                        ▼

┌───────────────────────────────────────────────────────────┐

│  3\. DEFINIÇÃO DE PONTOS DE SPAWN                          │

│     Posicionados nas bordas do mapa                       │

│     Verificação: existe pelo menos uma rota válida        │

│                  de cada spawn até o núcleo               │

│     (se não: regenerar com nova seed derivada)            │

└───────────────────────┬───────────────────────────────────┘

                        │

                        ▼

┌───────────────────────────────────────────────────────────┐

│  4\. POSICIONAMENTO DO NÚCLEO                              │

│     Colocado em posição central ou designada por bioma    │

│     Nunca adjacente a bordas ou pontos de spawn           │

└───────────────────────┬───────────────────────────────────┘

                        │

                        ▼

┌───────────────────────────────────────────────────────────┐

│  5\. CÁLCULO DOS FLOW FIELDS INICIAIS                      │

│     Para cada TargetType relevante no mapa:               │

│     \- NUCLEO → Flow Field padrão                          │

│     \- GERADORES → não calculado ainda (não há geradores)  │

│     Resultado: GerenciadorFlowFields populado             │

└───────────────────────┬───────────────────────────────────┘

                        │

                        ▼

┌───────────────────────────────────────────────────────────┐

│  6\. INICIALIZAÇÃO DOS SISTEMAS                            │

│     \- TickScheduler criado e vazio                        │

│     \- GradeHashEspacial inicializada                      │

│     \- EventBus com listeners registrados                  │

│     \- ConsoleLog de cada entidade vazio                   │

│     \- EstadoMercado: todos os multiplicadores \= 1.0       │

└───────────────────────┬───────────────────────────────────┘

                        │

                        ▼

               FASE\_CONSTRUÇÃO\_INICIAL

### **15.1.2 Validação de Mapa Gerado** {#15.1.2-validação-de-mapa-gerado}

function ValidarMapa(grid, pontos\_spawn, posicao\_nucleo) → bool:

    para cada ponto em pontos\_spawn:

        rota \= BFS(ponto, posicao\_nucleo, grid)

        se rota \== null:

            return false   // mapa inválido — sem rota

    return true

// Se inválido: gerar nova seed \= hash(seed\_original \+ tentativa\_numero)

// Máximo de tentativas antes de fallback para mapa default: 10

---

## **15.2 Ciclo de Horda (Máquina de Estados Central)** {#15.2-ciclo-de-horda-(máquina-de-estados-central)}

### **15.2.1 Estados do Jogo** {#15.2.1-estados-do-jogo}

enum EstadoJogo:

    INICIALIZANDO

    FASE\_CONSTRUCAO      // jogador constrói livremente antes da primeira horda

    FASE\_COMBATE         // horda ativa, inimigos no grid

    PAUSA\_TATICA         // simulação suspensa pelo jogador

    INTERVALO\_HORDA      // entre hordas, Persona processando compras

    GAME\_OVER            // núcleo destruído

    VITORIA              // tempo de sobrevivência esgotado

### **15.2.2 Diagrama de Transições** {#15.2.2-diagrama-de-transições}

INICIALIZANDO

      │ inicialização concluída

      ▼

FASE\_CONSTRUCAO ────────────────── \[jogador pressiona Iniciar / timer esgota\]

      │                                             │

      │ \[jogador pressiona Iniciar\]                 │

      ▼                                             ▼

FASE\_COMBATE ◀──────────────── INTERVALO\_HORDA

      │    │                         ▲

      │    │ \[jogador pausa\]          │ \[última unidade da horda morta

      │    ▼                         │  OU timer da horda esgotado\]

      │  PAUSA\_TATICA                │

      │    │ \[jogador despausa\]       │

      │    └─────────────────────────┘

      │

      ├── \[HP do núcleo \<= 0\]

      │         ▼

      │      GAME\_OVER

      │

      └── \[timer de sobrevivência \<= 0\]

                ▼

             VITORIA

### **15.2.3 Processamento do INTERVALO\_HORDA** {#15.2.3-processamento-do-intervalo_horda}

function EntrarIntervaloHorda(numero\_horda, batch\_telemetria):

    // 1\. Enviar dados à Persona

    Persona.OnBatchRelease(batch\_telemetria)

    // 2\. Atualizar pesos táticos com base em sucesso/falha

    Persona.AtualizarPesosTaticos(batch\_telemetria)

    // 3\. Processar Flow Fields sujos (adiados do combate)

    GerenciadorFlowFields.ProcessarRecalculos()

    // 4\. Calcular orçamento da próxima horda

    orcamento \= Diretor.CalcularOrcamento(numero\_horda \+ 1\)

    // 5\. Executar Safe-Loop da Persona (diluído em frames)

    //    Cada fase roda em chunks para não travar o frame

    AgendadorIntervalo.Iniciar(\[

        Fase1\_Handshake(orcamento),

        Fase2\_SorteioEsquadroes(),

        Fase3\_SafeBudgeting(),

        Fase4\_CompraMicro(),

        Fase5\_UnidadesSoltas(),

        Fase6\_AtualizarMercado(),

        IniciarSpawn()

    \])

### **15.2.4 Processamento do Spawn** {#15.2.4-processamento-do-spawn}

function IniciarSpawn(listas\_spawn):

    // Constrói a fila de spawn ordenada por delay acumulado

    fila\_spawn \= ordenar(

        listas\_spawn.esquadroes \+ listas\_spawn.soltas,

        chave=lambda entry: entry.delay\_acumulado

    )

    tempo\_inicio\_horda \= tempo\_atual

    para cada entry em fila\_spawn:

        AgendarSpawnEm(

            tempo \= tempo\_inicio\_horda \+ entry.delay\_acumulado,

            callback \= lambda: InstanciarInimigo(entry)

        )

function InstanciarInimigo(entry):

    inimigo \= pool\_inimigos.Obter()

    inimigo.Configurar(entry.unidade\_id)

    inimigo.SetDirectives(entry.target\_override, entry.mode\_override)

    inimigo.posicao \= pontos\_spawn\[entry.ponto\_de\_spawn\]

    GradeHash.registrar(inimigo)

    TickScheduler.Registrar(inimigo, tempo\_atual)   // apenas se o inimigo tiver lógica de tick

    SistemaDeteccaoZonas.registrar(inimigo)

---

## **15.3 Tratamento de Falhas (Casos de Borda Críticos)** {#15.3-tratamento-de-falhas-(casos-de-borda-críticos)}

### **15.3.1 Ghost Heat (Null Reference de Alvo)** {#15.3.1-ghost-heat-(null-reference-de-alvo)}

**Cenário:** As condições do Bloco são avaliadas como TRUE, mas no momento do Execute o alvo não existe mais (morreu no mesmo tick, em outro processo do frame).

// Após FiltrarAlvo retornar null após Check=TRUE:

function TratarGhostHeat(entidade, bloco):

    // Calor do Check JÁ FOI aplicado em entidade.calor

    // Não há estorno — este é o custo do Ghost Heat

    entidade.console\_log.registrar(GHOST\_HEAT, {

        bloco\_id: bloco.id,

        calor\_perdido: bloco.custo\_calorico\_total

    })

    EventBus.disparar(GhostHeatOcorreu, {entidade\_id: entidade.id})

    // NÃO deduz mana

    // NÃO aplica calor de ativação

    // NÃO instancia projétil

    return ResultadoTick.GHOST\_HEAT

**Diagnóstico:** O padrão de Ghost Heat frequente em uma torre indica que seu timer está desalinhado com a velocidade dos inimigos — eles morrem antes do próximo Execute. Solução: timer mais curto, ou reordenar a prioridade dos blocos.

### **15.3.2 Friendly Fire** {#15.3.2-friendly-fire}

**Cenário:** Uma torre ofensiva seleciona uma estrutura aliada como alvo devido a configuração incorreta do filtro de Target.

// Não há verificação semântica de "aliado/inimigo" no sistema

// O hardware executa sobre qualquer entidade que passe no filtro

function ExecutarAcaoHardware(entidade\_atirando, alvo):

    // Se alvo for uma estrutura do jogador:

    se alvo.tipo \== ESTRUTURA\_JOGADOR:

        entidade\_atirando.console\_log.registrar(FRIENDLY\_FIRE, {alvo\_id: alvo.id})

        EventBus.disparar(FriendlyFireOcorreu, {

            atirante: entidade\_atirando.id,

            alvo:     alvo.id

        })

    // Aplica dano normalmente — sem exceção

    alvo.hp \-= entidade\_atirando.hardware.dano\_calculado

    // Mana e calor de ativação são cobrados normalmente

**Prevenção:** O sistema não oferece proteção automática. O jogador deve garantir que filtros de Target não incluam estruturas aliadas — ou usar condições específicas (`Tipo == INIMIGO`) para restringir o escopo.

### **15.3.3 Energy Leak (Distribuidor Mal Configurado)** {#15.3.3-energy-leak-(distribuidor-mal-configurado)}

**Cenário:** Um Distribuidor de Mana tem como alvo configurado uma unidade inimiga (agnosticismo de alvo — ver Seção 3.3).

function ExecutarDistribuicao(distribuidor, alvo):

    se alvo.tipo \== INIMIGO:

        distribuidor.console\_log.registrar(ENERGY\_LEAK, {alvo\_id: alvo.id})

        EventBus.disparar(EnergyLeakOcorreu, {distribuidor\_id: distribuidor.id})

    // Transfere Mana normalmente para o alvo — seja ele quem for

    volume \= min(distribuidor.taxa\_transferencia, distribuidor.buffer\_mana\_atual)

    distribuidor.buffer\_mana\_atual \-= volume

    alvo.buffer\_mana\_atual \+= volume   // inimigo recebe Mana (sem efeito mecânico atual)

    // Calor de ativação cobrado normalmente

**Nota de design:** Mana transferida a inimigos não produz efeito mecânico na versão base (inimigos não têm sistema de mana). O dano é econômico: o jogador perde Mana sem benefício defensivo.

### **15.3.4 Starvation (Falha de Rede de Mana)** {#15.3.4-starvation-(falha-de-rede-de-mana)}

**Cenário:** Um elo da cadeia de Distribuidores é destruído, cortando o fluxo de Mana para torres à frente.

function OnEstruturaDestruida(estrutura\_id):

    // Notifica todas as torres que dependem desta estrutura

    para cada distribuidor em distribuidores\_dependentes(estrutura\_id):

        distribuidor.link\_ativo \= false

        distribuidor.console\_log.registrar(LINK\_QUEBRADO)

    // Marca torres à frente do elo quebrado

    torres\_afetadas \= PropagnarStarvation(estrutura\_id)

    para cada torre em torres\_afetadas:

        torre.starvation \= true

        EventBus.disparar(StarvationIniciada, {torre\_id: torre.id})

        // Ícone 🔗 ativado na torre (ver Seção 13.2.2)

    // Reagenda recalculo de Flow Fields (se a estrutura era um bloqueio)

    GerenciadorFlowFields.OnGridAlterado(estrutura\_id.coordenada)

**Recuperação:** O sistema não redireciona automaticamente. O jogador deve reconstruir o elo quebrado ou re-rotear a rede via Modo Blueprint.

### **15.3.5 Burnout Progressivo** {#15.3.5-burnout-progressivo}

// Executado no loop principal, fora do sistema de ticks

function ProcessarBurnout(entidade, delta\_tempo):

    se entidade.calor \>= entidade.calor\_maximo:

        dano\_por\_segundo \= DANO\_BURNOUT\_BASE  // constante configurável por designer

        entidade.hp \-= dano\_por\_segundo \* delta\_tempo

        se entidade.hp \<= 0:

            DestruirEntidade(entidade)

            return

        // Feedback visual progressivo (ver Seção 13.2.3)

        // Ícone 💀 ativado enquanto em burnout

**Decisão de design:** A torre não desliga automaticamente ao entrar em burnout. O jogador pode deliberadamente aceitar o dano em HP como trade-off por manter a cadência de fogo em situações críticas.

---

## **15.4 Sincronização de Estado Durante a Pausa Tática** {#15.4-sincronização-de-estado-durante-a-pausa-tática}

### **15.4.1 O Que Para e O Que Continua** {#15.4.1-o-que-para-e-o-que-continua}

| Sistema | Comportamento em Pausa |
| ----- | ----- |
| TickScheduler | **Para** — nenhum tick é processado |
| Loop de Cooling | **Para** — calor não dissipa (nem acumula) |
| Inimigos (movimentação) | **Para** — posições congeladas |
| EventBus | **Continua** — eventos de UI podem ser disparados |
| Editor de Entidade | **Continua** — jogador pode modificar blocos e timers |
| Sintetizador Arcano | **Para** — progresso de compilação congela acompanhando a simulação |

**Nota sobre a Pausa Tática:** Todos os sistemas dependentes de tempo, incluindo a compilação do Sintetizador e o timer global da partida, utilizam o mesmo relógio da simulação (`TimeScale`). Quando o jogo é pausado, absolutamente todo o progresso de tempo do jogo para simultaneamente.

### **15.4.2 Hot-Reload Seguro ao Despausar** {#15.4.2-hot-reload-seguro-ao-despausar}

Alterações feitas durante a pausa (novo bloco, novo timer, novo componente) não são aplicadas imediatamente ao despausar. Cada entidade completa seu ciclo atual com os parâmetros anteriores, e as novas configurações entram em vigor no próximo reset de timer:

function Despausar():

    para cada entidade em entidades\_ativas:

        // Não reinicia o timer — continua de onde parou

        // Não aplica novas configurações até o próximo tick

        entidade.configuracao\_pendente \= entidade.configuracao\_nova

        // configuracao\_pendente é lida no reset do timer, não no tick atual

function OnResetTimer(entidade):

    se entidade.configuracao\_pendente \!= null:

        entidade.configuracao\_atual   \= entidade.configuracao\_pendente

        entidade.configuracao\_pendente \= null

    entidade.timer\_restante \= entidade.timer\_configurado

### **15.4.3 Diluição de Processamento Pesado (Processamento em Chunks)** {#15.4.3-diluição-de-processamento-pesado-(processamento-em-chunks)}

Operações computacionalmente pesadas executadas no INTERVALO\_HORDA são fragmentadas para não causar picos perceptíveis no frame de transição. A técnica é um **loop incremental com orçamento por frame**:

ProcessadorDiluido {

    fases:          Queue\<Fase\>          // lista de etapas a executar

    fase\_atual:     Fase | null

    orcamento:      float                // segundos de CPU por frame (ex: 0.002s \= 2ms)

    function Atualizar(delta\_tempo):

        tempo\_inicio \= timer\_preciso()

        enquanto fases não vazia e (timer\_preciso() \- tempo\_inicio) \< orcamento:

            se fase\_atual \== null:

                fase\_atual \= fases.desenfileirar()

            continua \= fase\_atual.ExecutarChunk()

            se não continua:   // fase completou

                fase\_atual \= null

    function Concluido() → bool:

        return fases vazio e fase\_atual \== null

}

Cada `Fase` implementa `ExecutarChunk()` que processa uma quantidade limitada de trabalho e retorna `true` se ainda há trabalho restante, `false` se completou. O `ProcessadorDiluido` garante que nunca gasta mais do que `orcamento` segundos por frame.

**Aplicações:** Construção do Flow Field, Safe-Loop da Persona (Fases 3-5), Atualização de Mercado (Fase 6), cálculo de pesos táticos pós-horda.
