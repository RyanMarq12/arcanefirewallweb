import { eventBus } from '../utils/EventBus';
import { Chassis, CUSTOS_CHASSIS } from './Chassis';
import type { TipoChassis } from './Chassis';
import { GameStateManager } from './GameStateManager';

export type EstadoCelula = 'EMPTY' | 'BLOCKED' | 'RESOURCE';

export interface CelulaLogica {
  x: number;
  y: number;
  estado: EstadoCelula;
  terrenoOriginal: EstadoCelula;
  entidadeId: string | null;     // ID da estrutura/torre construída nesta célula
  custoPassagem: number;         // Usado pelo pathfinding: 1.0 (EMPTY/RESOURCE), Infinity (BLOCKED)
  dirty: boolean;
}

export class GridManager {
  private static instance: GridManager | null = null;

  private cols: number;
  private rows: number;
  private cells: CelulaLogica[][] = [];
  private entidades: Map<string, Chassis> = new Map();
  private posicaoNucleo: { x: number; y: number } | null = null;
  private pontosSpawn: { x: number; y: number }[] = [];

  constructor(cols: number = 20, rows: number = 15) {
    this.cols = cols;
    this.rows = rows;
    this.initializeGrid();
    GridManager.instance = this;
  }

  public static getInstance(): GridManager | null {
    return GridManager.instance;
  }

  public getEntidades(): Map<string, Chassis> {
    return this.entidades;
  }

  private initializeGrid(): void {
    this.cells = [];
    for (let x = 0; x < this.cols; x++) {
      this.cells[x] = [];
      for (let y = 0; y < this.rows; y++) {
        this.cells[x][y] = {
          x,
          y,
          estado: 'EMPTY',
          terrenoOriginal: 'EMPTY',
          entidadeId: null,
          custoPassagem: 1.0,
          dirty: true,
        };
      }
    }
  }

  getCols(): number {
    return this.cols;
  }

  getRows(): number {
    return this.rows;
  }

  estaNoGrid(x: number, y: number): boolean {
    return x >= 0 && x < this.cols && y >= 0 && y < this.rows;
  }

  getCelula(x: number, y: number): CelulaLogica | null {
    if (this.estaNoGrid(x, y)) {
      return this.cells[x][y];
    }
    return null;
  }

  alterarEstadoCelula(
    x: number,
    y: number,
    estado: EstadoCelula,
    entidadeId: string | null = null,
    custoPassagem: number | null = null
  ): boolean {
    if (!this.estaNoGrid(x, y)) return false;

    const cell = this.cells[x][y];
    cell.estado = estado;
    cell.entidadeId = entidadeId;
    
    if (custoPassagem !== null) {
      cell.custoPassagem = custoPassagem;
    } else {
      cell.custoPassagem = estado === 'BLOCKED' ? Infinity : 1.0;
    }

    cell.dirty = true;
    eventBus.emit('GridAlterado', { x, y });
    return true;
  }

  validarConstrucao(tipo: TipoChassis, x: number, y: number): { sucesso: boolean; erro?: string } {
    if (!this.estaNoGrid(x, y)) {
      return { sucesso: false, erro: 'Coordenada fora do tabuleiro' };
    }

    const cell = this.cells[x][y];

    // Regra especial: impede construir no Núcleo ou em Spawn Points
    if (this.posicaoNucleo && x === this.posicaoNucleo.x && y === this.posicaoNucleo.y) {
      return { sucesso: false, erro: 'Não é permitido construir sobre o Núcleo' };
    }
    const ehSpawn = this.pontosSpawn.some(s => s.x === x && s.y === y);
    if (ehSpawn) {
      return { sucesso: false, erro: 'Não é permitido construir sobre os Portais de Spawn' };
    }

    // Regra universal: célula bloqueada recusa
    if (cell.estado === 'BLOCKED') {
      return { sucesso: false, erro: 'Célula já ocupada por outra estrutura' };
    }

    // Regras por categoria de Chassis (GDD §12.3.4)
    if (tipo === 'SONDA') {
      if (cell.estado !== 'RESOURCE') {
        return { sucesso: false, erro: 'Sonda requer Veio de Cristal (RESOURCE)' };
      }
    } else if (tipo === 'SOLO') {
      if (cell.estado !== 'EMPTY') {
        return { sucesso: false, erro: 'Armadilhas de Solo requerem célula vazia (EMPTY)' };
      }
    } else {
      // Baluarte, Fluxo
      if (cell.estado !== 'EMPTY') {
        return { sucesso: false, erro: 'Esta estrutura requer célula vazia (EMPTY)' };
      }
    }

    // Checagem de custo econômico (Matéria)
    const custo = CUSTOS_CHASSIS[tipo];
    const gameStore = GameStateManager.getInstance();
    if (gameStore.getMateria() < custo) {
      return { sucesso: false, erro: `Matéria insuficiente (Custo: ${custo}, Possui: ${gameStore.getMateria()})` };
    }

    return { sucesso: true };
  }

  construirChassis(tipo: TipoChassis, x: number, y: number): boolean {
    const validacao = this.validarConstrucao(tipo, x, y);
    if (!validacao.sucesso) {
      console.warn(`[GridManager] Falha na construção: ${validacao.erro}`);
      return false;
    }

    const custo = CUSTOS_CHASSIS[tipo];
    const gameStore = GameStateManager.getInstance();
    const debitoSucesso = gameStore.gastarRecursos(custo, 0, 0);
    if (!debitoSucesso) return false;

    // Instancia o Chassis físico/lógico
    const entityId = `${tipo.toLowerCase()}_${x}_${y}`;
    const chassis = new Chassis(entityId, tipo, x, y);
    this.entidades.set(`${x},${y}`, chassis);

    // Atualiza célula logicamente
    const cell = this.cells[x][y];
    cell.entidadeId = entityId;

    if (tipo === 'SOLO') {
      // Armadilhas não bloqueiam a passagem
      cell.estado = 'EMPTY';
      cell.custoPassagem = 1.0;
    } else {
      // Demais Chassis bloqueiam a passagem
      cell.estado = 'BLOCKED';
      cell.custoPassagem = Infinity;
    }

    cell.dirty = true;
    console.log(`[GridManager] Chassis ${tipo} construído em (${x}, ${y}) por ${custo} Matéria.`);
    
    eventBus.emit('GridAlterado', { x, y });
    return true;
  }

  // Restauração de célula (GDD §12.3.3) - ao destruir qualquer estrutura, reverte para o estado de terreno original
  destruirEstrutura(x: number, y: number): boolean {
    if (!this.estaNoGrid(x, y)) return false;

    const key = `${x},${y}`;
    const cell = this.cells[x][y];

    // Impede destruir o Núcleo principal
    if (this.posicaoNucleo && x === this.posicaoNucleo.x && y === this.posicaoNucleo.y) {
      console.warn('[GridManager] Rejeitado desmantelar o Núcleo.');
      return false;
    }

    const entity = this.entidades.get(key);
    if (!entity) {
      console.log('[GridManager] Nenhuma entidade encontrada para destruir em:', x, y);
      return false;
    }

    // Remove do banco de entidades
    this.entidades.delete(key);

    // Restaura o terreno natural original
    cell.estado = cell.terrenoOriginal;
    cell.entidadeId = null;
    cell.custoPassagem = cell.terrenoOriginal === 'BLOCKED' ? Infinity : 1.0;
    cell.dirty = true;

    console.log(`[GridManager] Estrutura ${entity.id} desmantelada. Reembolso: 0 Matéria.`);
    
    eventBus.emit('GridAlterado', { x, y });
    // Notifica reatividade do HUD
    eventBus.emit('RecursosAlterados', {
      materia: 0,
      ouro: 0,
      mana: 0
    });
    return true;
  }

  // Define o terreno base da célula (usado no pipeline de geração procedural)
  definirTerrenoOriginal(x: number, y: number, estado: EstadoCelula): boolean {
    if (!this.estaNoGrid(x, y)) return false;

    const cell = this.cells[x][y];
    cell.terrenoOriginal = estado;
    cell.estado = estado;
    cell.custoPassagem = estado === 'BLOCKED' ? Infinity : 1.0;
    cell.dirty = true;
    return true;
  }

  getCelulasDirty(): CelulaLogica[] {
    const dirtyCells: CelulaLogica[] = [];
    for (let x = 0; x < this.cols; x++) {
      for (let y = 0; y < this.rows; y++) {
        if (this.cells[x][y].dirty) {
          dirtyCells.push(this.cells[x][y]);
        }
      }
    }
    return dirtyCells;
  }

  limparDirtyFlags(): void {
    for (let x = 0; x < this.cols; x++) {
      for (let y = 0; y < this.rows; y++) {
        this.cells[x][y].dirty = false;
      }
    }
  }

  getPosicaoNucleo(): { x: number; y: number } | null {
    return this.posicaoNucleo;
  }

  setPosicaoNucleo(x: number, y: number): void {
    if (this.estaNoGrid(x, y)) {
      this.posicaoNucleo = { x, y };

      // Bootstrap da entidade CORE (Núcleo) com buffer de 100 max e 69 inicial
      const coreEntity = new Chassis('core_node', 'CORE', x, y);
      this.entidades.set(`${x},${y}`, coreEntity);

      const cell = this.cells[x][y];
      cell.estado = 'BLOCKED';
      cell.entidadeId = 'core_node';
      cell.custoPassagem = Infinity;
      cell.dirty = true;
    }
  }

  getPontosSpawn(): { x: number; y: number }[] {
    return this.pontosSpawn;
  }

  setPontosSpawn(pontos: { x: number; y: number }[]): void {
    this.pontosSpawn = pontos.filter(p => this.estaNoGrid(p.x, p.y));
  }
}
