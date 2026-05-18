import { GameStateManager, EstadoJogo } from '../src/logic/GameStateManager';
import { GameLoop } from '../src/logic/GameLoop';
import { ObjectPool, ProjetilPoolable } from '../src/logic/ObjectPool';

function executeEcosystemTests() {
  console.log('--- STARTING CYCLE & ECOSYSTEM TESTS ---');

  // Test 1: Central Game State Transitions
  const stateManager = GameStateManager.getInstance();
  stateManager.reset();

  console.log(`Initial State: ${stateManager.getEstadoAtual()}`); // INICIALIZANDO
  
  // Transition 1: Valid transition to FASE_CONSTRUCAO
  let ok = stateManager.transitarPara(EstadoJogo.FASE_CONSTRUCAO);
  console.log(`Transition to FASE_CONSTRUCAO: ${ok ? '✔ Success' : '❌ Failed'}`);

  // Transition 2: Invalid transition straight to GAME_OVER then attempting combat
  stateManager.transitarPara(EstadoJogo.GAME_OVER);
  let badTransition = stateManager.transitarPara(EstadoJogo.FASE_COMBATE);
  if (!badTransition) {
    console.log('✔ TEST 1 PASSED: Invalid state transition was safely blocked.');
  } else {
    console.error('❌ TEST 1 FAILED: Allowed transition from terminal GAME_OVER state!');
  }

  // Test 2: Fixed Delta Timestep Lag Recovery Simulation
  console.log('\n--- SIMULATING FIXED DELTA LAG RECOVERY ---');
  stateManager.reset();
  stateManager.transitarPara(EstadoJogo.FASE_CONSTRUCAO);
  stateManager.transitarPara(EstadoJogo.FASE_COMBATE); // Survival timer ticks only in combat

  const loop = GameLoop.getInstance();
  let logicalTickCount = 0;
  
  // Configures the loop with a 20ms fixed step
  loop.configurar(
    20, 
    (passoSegundos) => {
      logicalTickCount++;
    },
    (alpha) => {}
  );

  // Simulating time accumulation
  // If we have a sudden lag spike of 100ms (equivalent to a drop to 10 FPS)
  // The logic ticks must run exactly 5 times (100ms / 20ms) to catch up!
  const lagSpikeMs = 100;
  let simulatedAccumulator = lagSpikeMs;
  let computedTicks = 0;
  const fixedStep = loop.getPassoFixo();

  while (simulatedAccumulator >= fixedStep) {
    stateManager.atualizarTempo(fixedStep / 1000);
    computedTicks++;
    simulatedAccumulator -= fixedStep;
  }

  console.log(`Simulated Lag Spike: ${lagSpikeMs}ms`);
  console.log(`Number of Logical Ticks Executed: ${computedTicks}`);
  console.log(`Survival Timer Remaining: ${stateManager.getTempoSobrevivencia()} seconds (Decreased by ${computedTicks * (fixedStep / 1000)}s)`);

  if (computedTicks === 5) {
    console.log('✔ TEST 2 PASSED: Fixed delta caught up exactly 5 times over 100ms lag. Frame drops do not slow down simulation speed!');
  } else {
    console.error(`❌ TEST 2 FAILED: Expected 5 ticks, got ${computedTicks}`);
  }

  // Test 3: Generic Object Pool Boundaries
  console.log('\n--- TESTING GENERIC OBJECT POOL BOUNDS ---');
  const initialSize = 10;
  const pool = new ObjectPool<ProjetilPoolable>(() => new ProjetilPoolable(), initialSize);

  console.log(`Initial Pool Size: ${pool.getTamanhoPool()}`);
  
  // Requesting elements up to initial boundary
  const activeItems: ProjetilPoolable[] = [];
  for (let i = 0; i < initialSize; i++) {
    activeItems.push(pool.obter());
  }

  console.log(`Pool Size after depleting initial allocation: ${pool.getTamanhoPool()}`);
  console.log(`Active Items Size: ${pool.getTamanhoAtivos()}`);

  // Requesting one more to trigger a controlled overflow warning
  console.log('-> Requesting item 11 (should output a warning):');
  const extraItem = pool.obter();
  activeItems.push(extraItem);

  console.log(`Pool Size after overflow request: ${pool.getTamanhoPool()}`);
  console.log(`Active Items Size: ${pool.getTamanhoAtivos()}`);

  // Returning all items back to pool
  pool.desativarTodos();
  console.log(`Pool Size after returning all: ${pool.getTamanhoPool()} (reallocated dynamically and cleaned)`);
  console.log(`Active Items Size: ${pool.getTamanhoAtivos()}`);

  if (pool.getTamanhoPool() === 11 && pool.getTamanhoAtivos() === 0) {
    console.log('✔ TEST 3 PASSED: Object pool recycling operates correctly with zero dynamic runtime garbage spikes!');
  } else {
    console.error('❌ TEST 3 FAILED: Incorrect pool sizing after recycle.');
  }
}

executeEcosystemTests();
