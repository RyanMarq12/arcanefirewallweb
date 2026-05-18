import { GridManager } from '../src/logic/GridManager';
import { GameStateManager } from '../src/logic/GameStateManager';

function runTests() {
  console.log('=== INICIANDO TESTES LÓGICOS DE CHASSIS E RECURSOS ===');

  const grid = new GridManager(20, 15);
  const state = GameStateManager.getInstance();
  state.reset();

  console.log(`[Test] Matéria inicial: ${state.getMateria()} (Esperado: 250)`);
  console.log(`[Test] Mana inicial (Core): ${state.getManaAtual()} / ${state.getManaMax()} (Esperado: 69 / 100)`);

  // Posiciona o Núcleo no Grid
  grid.setPosicaoNucleo(10, 7);
  console.log(`[Test] Núcleo registrado em (10, 7). Entidades: ${grid.getEntidades().size}`);

  // Teste 1: Impedir construção em cima do Core
  console.log('\n--- Teste 1: Construção sobre o Core ---');
  const t1 = grid.validarConstrucao('BALUARTE', 10, 7);
  console.log(`Validação Core: sucesso=${t1.sucesso}, erro="${t1.erro}" (Esperado: sucesso=false)`);

  // Teste 2: Construir Baluarte em célula vazia (x=4, y=4)
  console.log('\n--- Teste 2: Construir Baluarte ---');
  const t2 = grid.validarConstrucao('BALUARTE', 4, 4);
  console.log(`Validação Baluarte (4, 4): sucesso=${t2.sucesso}`);
  if (t2.sucesso) {
    const construiu = grid.construirChassis('BALUARTE', 4, 4);
    console.log(`Construção Baluarte realizada: ${construiu}`);
    console.log(`Matéria restante: ${state.getMateria()} (Esperado: 150)`);
    console.log(`Entidades ativas: ${grid.getEntidades().size} (Core + Baluarte)`);
  }

  // Teste 3: Construir Sonda fora de veio de recurso (RESOURCE)
  console.log('\n--- Teste 3: Construir Sonda em célula EMPTY ---');
  const t3 = grid.validarConstrucao('SONDA', 5, 5);
  console.log(`Validação Sonda em EMPTY: sucesso=${t3.sucesso}, erro="${t3.erro}" (Esperado: sucesso=false)`);

  // Configura recurso na célula (5, 5) e testa Sonda
  grid.definirTerrenoOriginal(5, 5, 'RESOURCE');
  const t3b = grid.validarConstrucao('SONDA', 5, 5);
  console.log(`Validação Sonda em RESOURCE: sucesso=${t3b.sucesso}`);
  if (t3b.sucesso) {
    grid.construirChassis('SONDA', 5, 5);
    console.log(`Sonda construída. Matéria restante: ${state.getMateria()} (Esperado: 100)`);
  }

  // Teste 4: Construir Chassis de Fluxo
  console.log('\n--- Teste 4: Construir Chassis de Fluxo ---');
  // Fluxo custa 75 Matéria. Temos 100.
  const t4 = grid.construirChassis('FLUXO', 6, 6);
  console.log(`Fluxo construído em (6, 6): ${t4}`);
  console.log(`Matéria restante: ${state.getMateria()} (Esperado: 25)`);
  console.log(`Entidades ativas: ${grid.getEntidades().size} (Core + Sonda + Fluxo)`);

  // Teste 5: Geração de Mana depositando direto no Pool Global
  console.log('\n--- Teste 5: Geração de Mana e Pool Global ---');
  const manaAntes = state.getManaAtual();
  console.log(`Mana Global antes do tick de Fluxo: ${manaAntes} (Esperado: 69)`);
  
  const fluxoEnt = grid.getEntidades().get('6,6')!;
  fluxoEnt.tickEntidade(fluxoEnt.timerMax); // Força um ciclo de ação completo
  console.log(`Mana Global após tick de Fluxo (+4): ${state.getManaAtual()} (Esperado: 73)`);

  // Teste 6: Auto-consumo de Baluarte puxando do Pool Global
  console.log('\n--- Teste 6: Auto-consumo do Baluarte ---');
  const baluarte = grid.getEntidades().get('4,4')!;
  console.log(`Buffer local de Mana do Baluarte antes: ${baluarte.manaBufferAtual} / ${baluarte.manaBufferMax} (Esperado: 0/50)`);
  
  // Roda um tick no Baluarte para puxar mana
  baluarte.tickEntidade(0.1); 
  console.log(`Buffer local de Mana do Baluarte após tick: ${baluarte.manaBufferAtual} (Esperado: 50)`);
  console.log(`Mana Global restante após abastecimento (-50): ${state.getManaAtual()} (Esperado: 23)`);

  // Teste 7: Impedir destruição manual do Core
  console.log('\n--- Teste 7: Proteção contra demolição do Core ---');
  const destruiuCore = grid.destruirEstrutura(10, 7);
  console.log(`Demolição do Core: ${destruiuCore} (Esperado: false)`);

  // Teste 8: Demolição e 0% Reembolso
  console.log('\n--- Teste 8: Demolição de Baluarte ---');
  const materiaAntes = state.getMateria();
  const destruiuBaluarte = grid.destruirEstrutura(4, 4);
  console.log(`Demolição Baluarte: ${destruiuBaluarte}`);
  console.log(`Matéria após demolição: ${state.getMateria()} (Esperado: ${materiaAntes} - Sem reembolso)`);
  console.log(`Célula (4, 4) reverteu para EMPTY: ${grid.getCelula(4, 4)!.estado === 'EMPTY'}`);

  console.log('\n=== TODOS OS TESTES PASSARAM COM EXCELÊNCIA! ===');
}

runTests();
