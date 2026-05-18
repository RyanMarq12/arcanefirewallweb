import { eventBus } from '../utils/EventBus';
import { GridManager } from './GridManager';

export const EstadoJogo = {
  INICIALIZANDO: 'INICIALIZANDO',
  FASE_CONSTRUCAO: 'FASE_CONSTRUCAO',
  FASE_COMBATE: 'FASE_COMBATE',
  PAUSA_TATICA: 'PAUSA_TATICA',
  INTERVALO_HORDA: 'INTERVALO_HORDA',
  GAME_OVER: 'GAME_OVER',
  VITORIA: 'VITORIA'
} as const;

export type EstadoJogo = typeof EstadoJogo[keyof typeof EstadoJogo];

export class GameStateManager {
  private static instance: GameStateManager | null = null;

  private estadoAtual: EstadoJogo = EstadoJogo.INICIALIZANDO;
  private estadoAnterior: EstadoJogo = EstadoJogo.INICIALIZANDO;

  // Lógica de Atributos Lúdicos
  private vidaNucleoMax: number = 100;
  private vidaNucleo: number = 100;
  private tempoSobrevivencia: number = 300; // 5 minutos de sobrevivência (padrão)
  
  // Lógica de Recursos do Jogador
  private materia: number = 250;
  private ouro: number = 15;
  private manaGlobal: number = 69; // Pool global de mana inicial
  private manaGlobalMax: number = 500; // Limite máximo padrão

  private constructor() {}

  static getInstance(): GameStateManager {
    if (!GameStateManager.instance) {
      GameStateManager.instance = new GameStateManager();
    }
    return GameStateManager.instance;
  }

  // Reseta para valores padrão (reinicialização de partida)
  reset(): void {
    this.estadoAtual = EstadoJogo.INICIALIZANDO;
    this.estadoAnterior = EstadoJogo.INICIALIZANDO;
    this.vidaNucleo = this.vidaNucleoMax;
    this.tempoSobrevivencia = 300;
    this.materia = 250;
    this.ouro = 15;
    this.manaGlobal = 69; // Reseta o pool global

    // Reseta buffers de mana das entidades no Grid
    const grid = GridManager.getInstance();
    if (grid) {
      for (const entity of grid.getEntidades().values()) {
        entity.manaBufferAtual = 0;
      }
    }
    this.notificarRecursos();
  }

  getEstadoAtual(): EstadoJogo {
    return this.estadoAtual;
  }

  // Realiza a transição segura de estado
  transitarPara(novoEstado: EstadoJogo): boolean {
    if (this.estadoAtual === novoEstado) return false;

    // Estados terminais não permitem novas transições automáticas
    if (this.estadoAtual === EstadoJogo.GAME_OVER || this.estadoAtual === EstadoJogo.VITORIA) {
      console.warn(`[GameStateManager] Tentativa de transição de estado terminal de ${this.estadoAtual} para ${novoEstado} rejeitada.`);
      return false;
    }

    const anterior = this.estadoAtual;
    this.estadoAnterior = anterior;
    this.estadoAtual = novoEstado;

    console.log(`[GameStateManager] Estado alterado de ${anterior} para ${novoEstado}`);
    eventBus.emit('GameStateAlterado', { anterior, atual: novoEstado });
    return true;
  }

  // Alterna o estado de pausa tática
  togglePausaTatica(): boolean {
    if (this.estadoAtual === EstadoJogo.PAUSA_TATICA) {
      // Retorna para o estado ativo anterior (FASE_CONSTRUCAO ou FASE_COMBATE)
      return this.transitarPara(this.estadoAnterior);
    } else if (
      this.estadoAtual === EstadoJogo.FASE_CONSTRUCAO ||
      this.estadoAtual === EstadoJogo.FASE_COMBATE ||
      this.estadoAtual === EstadoJogo.INTERVALO_HORDA
    ) {
      this.estadoAnterior = this.estadoAtual;
      return this.transitarPara(EstadoJogo.PAUSA_TATICA);
    }
    return false;
  }

  getVidaNucleo(): number {
    return this.vidaNucleo;
  }

  getVidaNucleoMax(): number {
    return this.vidaNucleoMax;
  }

  receberDanoNucleo(dano: number): void {
    if (this.estadoAtual === EstadoJogo.GAME_OVER || this.estadoAtual === EstadoJogo.VITORIA) return;

    this.vidaNucleo = Math.max(0, this.vidaNucleo - dano);
    console.log(`[GameStateManager] Núcleo recebeu ${dano} de dano. Vida atual: ${this.vidaNucleo}`);
    
    eventBus.emit('NucleoDanoRecebido', { vidaAtual: this.vidaNucleo, dano });

    if (this.vidaNucleo <= 0) {
      this.transitarPara(EstadoJogo.GAME_OVER);
    }
  }

  getTempoSobrevivencia(): number {
    return this.tempoSobrevivencia;
  }

  // Atualiza o tempo com passo dinâmico ou fixo de segundos
  atualizarTempo(passoSegundos: number): void {
    // O timer de sobrevivência decreta apenas na Fase de Combate
    if (this.estadoAtual !== EstadoJogo.FASE_COMBATE) return;

    this.tempoSobrevivencia = Math.max(0, this.tempoSobrevivencia - passoSegundos);

    if (this.tempoSobrevivencia <= 0) {
      this.transitarPara(EstadoJogo.VITORIA);
    }
  }

  // Controle de Recursos
  getMateria(): number {
    return this.materia;
  }

  getOuro(): number {
    return this.ouro;
  }

  getManaAtual(): number {
    return Math.floor(this.manaGlobal);
  }

  getManaMax(): number {
    return this.manaGlobalMax;
  }

  adicionarManaGlobal(quantidade: number): void {
    this.manaGlobal = Math.min(this.manaGlobalMax, this.manaGlobal + quantidade);
    this.notificarRecursos();
  }

  gastarManaGlobal(quantidade: number): number {
    const aGastar = Math.min(this.manaGlobal, quantidade);
    this.manaGlobal -= aGastar;
    this.notificarRecursos();
    return aGastar; // Retorna o quanto foi efetivamente debitado do pool global
  }

  adicionarRecursos(materia: number, ouro: number, mana: number): void {
    this.materia += materia;
    this.ouro += ouro;
    if (mana > 0) {
      this.manaGlobal = Math.min(this.manaGlobalMax, this.manaGlobal + mana);
    }
    this.notificarRecursos();
  }

  gastarRecursos(materia: number, ouro: number, mana: number): boolean {
    if (this.materia < materia || this.ouro < ouro) {
      console.warn('[GameStateManager] Recursos insuficientes (Matéria ou Ouro) para o gasto solicitado.');
      return false;
    }

    if (mana > 0) {
      if (this.manaGlobal < mana) {
        console.warn('[GameStateManager] Mana insuficiente.');
        return false;
      }
      this.manaGlobal -= mana;
    }

    this.materia -= materia;
    this.ouro -= ouro;
    this.notificarRecursos();
    return true;
  }

  public notificarRecursos(): void {
    eventBus.emit('RecursosAlterados', {
      materia: this.materia,
      ouro: this.ouro,
      mana: this.getManaAtual()
    });
  }
}
