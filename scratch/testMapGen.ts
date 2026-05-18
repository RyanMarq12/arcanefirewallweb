import { GridManager } from '../src/logic/GridManager';
import { MapGenerator } from '../src/logic/MapGenerator';

function executeTests() {
  console.log('--- STARTING MAP GENERATOR TESTS ---');

  // Test 1: Determinism
  const seed = 'test_seed_12345';
  const grid1 = new GridManager(20, 15);
  const grid2 = new GridManager(20, 15);

  const generator = new MapGenerator(20, 15);
  generator.gerar(grid1, seed);
  generator.gerar(grid2, seed);

  let identical = true;
  for (let x = 0; x < 20; x++) {
    for (let y = 0; y < 15; y++) {
      const c1 = grid1.getCelula(x, y);
      const c2 = grid2.getCelula(x, y);
      if (c1?.estado !== c2?.estado) {
        identical = false;
        console.error(`Mismatch found at (${x}, ${y}): ${c1?.estado} vs ${c2?.estado}`);
      }
    }
  }

  if (identical) {
    console.log('✔ TEST 1 PASSED: Determinism verified! Same seed produces 100% identical layouts.');
  } else {
    console.error('❌ TEST 1 FAILED: Determinism mismatch.');
  }

  // Test 2: Core Safe Zone & Obstacle Density
  const posNucleo = grid1.getPosicaoNucleo();
  let coreZoneClean = true;
  let wallCount = 0;
  let resourceCount = 0;

  for (let x = 0; x < 20; x++) {
    for (let y = 0; y < 15; y++) {
      const cell = grid1.getCelula(x, y)!;
      if (cell.estado === 'BLOCKED') wallCount++;
      if (cell.estado === 'RESOURCE') resourceCount++;

      if (posNucleo) {
        const ehNucleo = x === posNucleo.x && y === posNucleo.y;
        const naZonaNucleo = Math.abs(x - posNucleo.x) <= 1 && Math.abs(y - posNucleo.y) <= 1;
        if (naZonaNucleo && !ehNucleo && cell.estado !== 'EMPTY') {
          coreZoneClean = false;
          console.error(`Zone infraction at (${x}, ${y}): state is ${cell.estado}`);
        }
      }
    }
  }

  if (coreZoneClean) {
    console.log('✔ TEST 2 PASSED: 3x3 Core safe zone is 100% clean of walls and resources.');
  } else {
    console.error('❌ TEST 2 FAILED: Core safe zone contains obstacles/resources.');
  }

  console.log(`Grid Stats: Walls = ${wallCount}, Crystals = ${resourceCount}`);
  
  // Test 3: Spawn Gates Connectivity
  const spawns = grid1.getPontosSpawn();
  let spawnsAreOpen = true;
  for (const spawn of spawns) {
    const cell = grid1.getCelula(spawn.x, spawn.y)!;
    if (cell.estado !== 'EMPTY') {
      spawnsAreOpen = false;
      console.error(`Spawn Gate at (${spawn.x}, ${spawn.y}) is blocked: ${cell.estado}`);
    }
  }

  if (spawnsAreOpen) {
    console.log('✔ TEST 3 PASSED: Spawn gates in border walls are open (EMPTY).');
  } else {
    console.error('❌ TEST 3 FAILED: Spawn gates are blocked.');
  }
}

executeTests();
