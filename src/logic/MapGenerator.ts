import { GridManager } from './GridManager';
import type { EstadoCelula } from './GridManager';

// Gerador de Números Pseudoaleatórios Mulberry32 (GDD §15.1.1)
export class Mulberry32 {
  private state: number;

  constructor(seed: number) {
    this.state = seed >>> 0;
  }

  // Retorna um float entre 0.0 e 1.0 (exclusivo)
  next(): number {
    let t = (this.state += 0x6D2B79F5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  // Retorna um inteiro no intervalo [min, max]
  nextInt(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }
}

// Algoritmo Simples de Conversão de String para Hash de 32 bits (DJB2)
function stringToHash(str: string): number {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) + hash) + str.charCodeAt(i);
    hash = hash & hash; // Converte para inteiro de 32 bits
  }
  return hash >>> 0;
}

export class MapGenerator {
  private cols: number = 20;
  private rows: number = 15;
  private fillPercent: number = 45;
  private iterations: number = 4;
  private resourceCount: number = 6;
  
  // Coordenadas Fixas de Design
  private posicaoNucleo = { x: 10, y: 7 };
  private pontosSpawn = [
    { x: 0, y: 7 },   // Spawn Oeste
    { x: 19, y: 7 },  // Spawn Leste
    { x: 10, y: 0 }   // Spawn Norte
  ];

  constructor(cols: number = 20, rows: number = 15) {
    this.cols = cols;
    this.rows = rows;
  }

  // Gera um mapa procedural determinístico no GridManager informado
  gerar(grid: GridManager, seedInput: string | number): void {
    const seedBase = typeof seedInput === 'string' ? stringToHash(seedInput) : seedInput;
    let tentativa = 0;
    let sucesso = false;
    let gridVirtual: EstadoCelula[][] = [];

    console.log(`[MapGenerator] Iniciando geração procedural. Seed base: ${seedBase}`);

    while (tentativa < 10 && !sucesso) {
      const seedDerivada = (seedBase + tentativa * 1234567) >>> 0;
      const rng = new Mulberry32(seedDerivada);
      
      console.log(`[MapGenerator] Tentativa ${tentativa + 1}/10 com Seed Derivada: ${seedDerivada}`);

      // Passo 2: Ruído Aleatório Inicial
      gridVirtual = this.gerarRuidoInicial(rng);

      // Passo 3: Suavização Orgânica (Autômatos Celulares)
      gridVirtual = this.suavizarGrid(gridVirtual);

      // Passo 4: Verificação de Acessibilidade (BFS)
      if (this.validarCaminhosBFS(gridVirtual)) {
        sucesso = true;
        console.log(`[MapGenerator] Sucesso! Mapa validado na tentativa ${tentativa + 1}.`);
      } else {
        tentativa++;
      }
    }

    const rngFinal = new Mulberry32((seedBase + tentativa * 1234567) >>> 0);

    // Fallback se falhar todas as 10 tentativas
    if (!sucesso) {
      console.warn('[MapGenerator] Falha em todas as 10 tentativas de geração procedural. Usando Fallback Seguro.');
      gridVirtual = this.gerarGridFallback();
    }

    // Passo 5: Distribuição de Recursos (Veios de Cristal)
    this.distribuirRecursos(gridVirtual, rngFinal);

    // Passo 6: Integração Lógica e gravação no GridManager
    this.aplicarGrid(grid, gridVirtual);
  }

  // Passo 2: Inicializa o grid com ruído, bordas invioláveis e espaço do núcleo
  private gerarRuidoInicial(rng: Mulberry32): EstadoCelula[][] {
    const grid: EstadoCelula[][] = [];
    
    for (let x = 0; x < this.cols; x++) {
      grid[x] = [];
      for (let y = 0; y < this.rows; y++) {
        // Regra de Borda Inviolável (Borda = BLOCKED, exceto spawns)
        const ehBorda = x === 0 || x === this.cols - 1 || y === 0 || y === this.rows - 1;
        const ehSpawn = this.pontosSpawn.some(p => p.x === x && p.y === y);

        if (ehBorda) {
          grid[x][y] = ehSpawn ? 'EMPTY' : 'BLOCKED';
          continue;
        }

        // Regra do Núcleo Inviolável (Núcleo e seus 8 vizinhos = EMPTY)
        const naZonaNucleo = Math.abs(x - this.posicaoNucleo.x) <= 1 && Math.abs(y - this.posicaoNucleo.y) <= 1;
        if (naZonaNucleo) {
          grid[x][y] = 'EMPTY';
          continue;
        }

        // Preenchimento com base no Fill Percent (45%)
        const chance = rng.nextInt(0, 99);
        grid[x][y] = chance < this.fillPercent ? 'BLOCKED' : 'EMPTY';
      }
    }
    return grid;
  }

  // Passo 3: Suavização por Autômatos Celulares
  private suavizarGrid(gridAtual: EstadoCelula[][]): EstadoCelula[][] {
    let grid = this.clonarGrid(gridAtual);

    for (let iter = 0; iter < this.iterations; iter++) {
      const cloneLeitura = this.clonarGrid(grid);

      for (let x = 1; x < this.cols - 1; x++) {
        for (let y = 1; y < this.rows - 1; y++) {
          // Protege a zona do Núcleo e os spawns da suavização para evitar obstrução
          const naZonaNucleo = Math.abs(x - this.posicaoNucleo.x) <= 1 && Math.abs(y - this.posicaoNucleo.y) <= 1;
          const ehSpawn = this.pontosSpawn.some(p => p.x === x && p.y === y);
          if (naZonaNucleo || ehSpawn) {
            continue;
          }

          const vizinhosParedes = this.contarVizinhosParedes(cloneLeitura, x, y);

          // Regra de transição clássica (limiar >= 5)
          if (vizinhosParedes >= 5) {
            grid[x][y] = 'BLOCKED';
          } else {
            grid[x][y] = 'EMPTY';
          }
        }
      }
    }
    return grid;
  }

  // Conta quantas das 8 células vizinhas imediatas são BLOCKED
  private contarVizinhosParedes(grid: EstadoCelula[][], cellX: number, cellY: number): number {
    let paredes = 0;
    for (let x = cellX - 1; x <= cellX + 1; x++) {
      for (let y = cellY - 1; y <= cellY + 1; y++) {
        if (x === cellX && y === cellY) continue;
        
        // Células fora do grid contam como parede
        if (x < 0 || x >= this.cols || y < 0 || y >= this.rows) {
          paredes++;
        } else if (grid[x][y] === 'BLOCKED') {
          paredes++;
        }
      }
    }
    return paredes;
  }

  // Passo 4: Validação de Acessibilidade com BFS
  private validarCaminhosBFS(grid: EstadoCelula[][]): boolean {
    // Para cada ponto de spawn, verifica se existe rota livre de obstáculos até o Núcleo
    for (const spawn of this.pontosSpawn) {
      if (!this.existeRotaBFS(grid, spawn, this.posicaoNucleo)) {
        return false;
      }
    }
    return true;
  }

  // BFS para checar conectividade entre dois pontos
  private existeRotaBFS(grid: EstadoCelula[][], inicio: { x: number; y: number }, destino: { x: number; y: number }): boolean {
    const fila: { x: number; y: number }[] = [ { ...inicio } ];
    const visitados = new Set<string>();
    visitados.add(`${inicio.x},${inicio.y}`);

    const dirs = [
      { x: 0, y: -1 }, // Cima
      { x: 0, y: 1 },  // Baixo
      { x: -1, y: 0 }, // Esquerda
      { x: 1, y: 0 }   // Direita
    ];

    while (fila.length > 0) {
      const atual = fila.shift()!;

      if (atual.x === destino.x && atual.y === destino.y) {
        return true;
      }

      for (const dir of dirs) {
        const nx = atual.x + dir.x;
        const ny = atual.y + dir.y;
        const chave = `${nx},${ny}`;

        if (nx >= 0 && nx < this.cols && ny >= 0 && ny < this.rows) {
          if (!visitados.has(chave) && grid[nx][ny] !== 'BLOCKED') {
            visitados.add(chave);
            fila.push({ x: nx, y: ny });
          }
        }
      }
    }

    return false;
  }

  // Passo 5: Distribuição de Recursos (Veios de Cristal)
  private distribuirRecursos(grid: EstadoCelula[][], rng: Mulberry32): void {
    const celulasVaziasDisponiveis: { x: number; y: number }[] = [];

    for (let x = 1; x < this.cols - 1; x++) {
      for (let y = 1; y < this.rows - 1; y++) {
        // Exclui a zona de segurança 3x3 do Núcleo
        const naZonaNucleo = Math.abs(x - this.posicaoNucleo.x) <= 1 && Math.abs(y - this.posicaoNucleo.y) <= 1;
        
        if (grid[x][y] === 'EMPTY' && !naZonaNucleo) {
          celulasVaziasDisponiveis.push({ x, y });
        }
      }
    }

    console.log(`[MapGenerator] Células vazias qualificadas para veios de cristal: ${celulasVaziasDisponiveis.length}`);

    // Seleciona exatamente resourceCount (6) de forma pseudoaleatória usando semente
    let veiosInseridos = 0;
    const maxVeios = Math.min(this.resourceCount, celulasVaziasDisponiveis.length);

    while (veiosInseridos < maxVeios) {
      const idx = rng.nextInt(0, celulasVaziasDisponiveis.length - 1);
      const coord = celulasVaziasDisponiveis.splice(idx, 1)[0];
      grid[coord.x][coord.y] = 'RESOURCE';
      veiosInseridos++;
    }

    console.log(`[MapGenerator] Veios de cristal distribuídos: ${veiosInseridos}`);
  }

  // Passo 6: Gravação lógica no GridManager real
  private aplicarGrid(gridManager: GridManager, gridVirtual: EstadoCelula[][]): void {
    for (let x = 0; x < this.cols; x++) {
      for (let y = 0; y < this.rows; y++) {
        gridManager.definirTerrenoOriginal(x, y, gridVirtual[x][y]);
      }
    }
    
    // Configura metadados
    gridManager.setPosicaoNucleo(this.posicaoNucleo.x, this.posicaoNucleo.y);
    gridManager.setPontosSpawn(this.pontosSpawn);
    
    // Limpa todas as dirty flags decorrentes da inicialização de terreno
    gridManager.limparDirtyFlags();
  }

  // Grid predefinido simples e totalmente livre de bloqueio caso BFS procedural falhe 10x
  private gerarGridFallback(): EstadoCelula[][] {
    const grid: EstadoCelula[][] = [];
    for (let x = 0; x < this.cols; x++) {
      grid[x] = [];
      for (let y = 0; y < this.rows; y++) {
        const ehBorda = x === 0 || x === this.cols - 1 || y === 0 || y === this.rows - 1;
        const ehSpawn = this.pontosSpawn.some(p => p.x === x && p.y === y);

        if (ehBorda) {
          grid[x][y] = ehSpawn ? 'EMPTY' : 'BLOCKED';
        } else {
          // Coloca alguns obstáculos fixos nas extremidades diagonais que garantidamente deixam o centro livre
          if (
            (x === 4 && y === 4) || (x === 4 && y === 5) ||
            (x === 15 && y === 9) || (x === 15 && y === 10)
          ) {
            grid[x][y] = 'BLOCKED';
          } else {
            grid[x][y] = 'EMPTY';
          }
        }
      }
    }
    return grid;
  }

  private clonarGrid(origem: EstadoCelula[][]): EstadoCelula[][] {
    const copia: EstadoCelula[][] = [];
    for (let x = 0; x < this.cols; x++) {
      copia[x] = [...origem[x]];
    }
    return copia;
  }
}
