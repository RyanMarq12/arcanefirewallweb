import { eventBus } from '../utils/EventBus';
import { GameStateManager } from './GameStateManager';

export type TipoChassis = 'BALUARTE' | 'FLUXO' | 'SONDA' | 'SOLO' | 'CORE';

export const CUSTOS_CHASSIS: Record<TipoChassis, number> = {
  BALUARTE: 100,
  FLUXO: 75,
  SONDA: 50,
  SOLO: 20,
  CORE: 0
};

export class Chassis {
  public readonly id: string;
  public readonly tipo: TipoChassis;
  public readonly x: number;
  public readonly y: number;

  public hpMax: number;
  public hpAtual: number;

  public calorMax: number;
  public calorAtual: number;

  public manaBufferMax: number;
  public manaBufferAtual: number;

  public timerIndividual: number; // Em segundos reais
  public timerMax: number;        // Em segundos reais

  public taxaResfriamento: number; // Calor resfriado por segundo
  public alcanceDeteccao: number;  // Em células
  public custoManaAcao: number;
  public autoConsumirMana: boolean = true; // Toggle de Consumo Automático

  public slotsHardware: string[] = [];
  public slotsSoftware: string[] = [];

  constructor(id: string, tipo: TipoChassis, x: number, y: number) {
    this.id = id;
    this.tipo = tipo;
    this.x = x;
    this.y = y;

    // Configurações de atributos base por tipo de Chassis (GDD §6.6 e §7)
    switch (tipo) {
      case 'CORE':
        this.hpMax = 100;
        this.calorMax = 100;
        this.manaBufferMax = 100;
        this.manaBufferAtual = 0; // O Core agora usa o pool global, seu buffer local é 0
        this.taxaResfriamento = 5;
        this.alcanceDeteccao = 0;
        this.custoManaAcao = 0;
        this.timerMax = 1.0;
        break;
      case 'BALUARTE':
        this.hpMax = 200;
        this.calorMax = 100;
        this.manaBufferMax = 50;
        this.manaBufferAtual = 0;
        this.taxaResfriamento = 8; // Resfriamento ligeiramente mais alto
        this.alcanceDeteccao = 4;
        this.custoManaAcao = 10;
        this.timerMax = 1.0; // 1 tick por segundo padrão
        break;
      case 'FLUXO':
        this.hpMax = 120;
        this.calorMax = 100;
        this.manaBufferMax = 150; // Buffer de estocagem maior
        this.manaBufferAtual = 0;
        this.taxaResfriamento = 6;
        this.alcanceDeteccao = 0;
        this.custoManaAcao = 0;
        this.timerMax = 2.0; // Ticks lentos de geração
        break;
      case 'SONDA':
        this.hpMax = 120;
        this.calorMax = 100;
        this.manaBufferMax = 100;
        this.manaBufferAtual = 0;
        this.taxaResfriamento = 6;
        this.alcanceDeteccao = 0;
        this.custoManaAcao = 0;
        this.timerMax = 1.5;
        break;
      case 'SOLO':
        this.hpMax = 999999; // Indestrutível
        this.calorMax = 100;
        this.manaBufferMax = 0;
        this.manaBufferAtual = 0;
        this.taxaResfriamento = 20;
        this.alcanceDeteccao = 1;
        this.custoManaAcao = 0;
        this.timerMax = 1.0;
        break;
    }

    this.hpAtual = this.hpMax;
    this.calorAtual = 0;
    this.timerIndividual = this.timerMax;
  }

  public receberDano(valor: number): void {
    if (this.tipo === 'SOLO') return; // Armadilhas de solo são imunes a dano direto

    this.hpAtual = Math.max(0, this.hpAtual - valor);
    if (this.hpAtual <= 0) {
      console.log(`[Chassis] ${this.id} destruído por dano estrutural.`);
      eventBus.emit('EntidadeMorreu', { entityId: this.id });
    }
  }

  public adicionarCalor(valor: number): void {
    this.calorAtual = Math.min(this.calorMax, this.calorAtual + valor);
  }

  public resfriar(passoSegundos: number): void {
    if (this.calorAtual > 0) {
      this.calorAtual = Math.max(0, this.calorAtual - this.taxaResfriamento * passoSegundos);
    }
  }

  public adicionarMana(valor: number): number {
    const disponivel = this.manaBufferMax - this.manaBufferAtual;
    if (valor <= disponivel) {
      this.manaBufferAtual += valor;
      return 0; // Sem transbordamento (overflow)
    } else {
      this.manaBufferAtual = this.manaBufferMax;
      return valor - disponivel; // Retorna o excedente (overflow)
    }
  }

  public consumirMana(valor: number): boolean {
    if (this.manaBufferAtual >= valor) {
      this.manaBufferAtual -= valor;
      return true;
    }
    return false;
  }

  public tickEntidade(passoSegundos: number): void {
    // 1. Se for um Baluarte com autoConsumir desativado, fica completamente parado!
    if (this.tipo === 'BALUARTE' && !this.autoConsumirMana) {
      return;
    }

    // 2. Resfria calor natural
    this.resfriar(passoSegundos);

    // 3. Burnout check: Se estiver superaquecida (calorAtual >= calorMax), sofre dano térmico!
    if (this.calorAtual >= this.calorMax && this.tipo !== 'SOLO' && this.tipo !== 'CORE') {
      const danoTermico = 15 * passoSegundos; // 15 de dano por segundo sob superaquecimento
      console.log(`[Chassis] WARNING: ${this.id} sofrendo Burnout térmico (-${danoTermico.toFixed(1)} HP/s)!`);
      this.receberDano(danoTermico);
    }

    // 4. Consumo Automático de Mana
    if (this.tipo === 'BALUARTE' && this.autoConsumirMana) {
      if (this.manaBufferAtual < this.manaBufferMax) {
        const deficit = this.manaBufferMax - this.manaBufferAtual;
        const gsm = GameStateManager.getInstance();
        const pulled = gsm.gastarManaGlobal(deficit);
        this.manaBufferAtual += pulled;
      }

      if (this.manaBufferAtual <= 0) {
        // Emite evento de Starvation/Fome de energia
        eventBus.emit('ManaStarvationOcorreu', { entityId: this.id });
        return; // Sem mana local = inoperante
      }
    }

    // 5. Decrementa o timer individual
    if (this.timerIndividual > 0) {
      this.timerIndividual = Math.max(0, this.timerIndividual - passoSegundos);
      if (this.timerIndividual <= 0) {
        this.processarAcaoTick();
        this.timerIndividual = this.timerMax; // Reseta o cronômetro
      }
    }
  }

  private processarAcaoTick(): void {
    // Geração passiva lúdica depositando direto no Pool Global do GameStateManager
    if (this.tipo === 'FLUXO') {
      const gerada = 4;
      const gsm = GameStateManager.getInstance();
      gsm.adicionarManaGlobal(gerada);
      
      // Emite alteração de recursos para reatividade do HUD
      eventBus.emit('RecursosAlterados', {
        materia: -1, // consome matéria fictícia lenta no log
        ouro: 0,
        mana: gsm.getManaAtual()
      });
    } else if (this.tipo === 'SONDA') {
      const extraida = 8;
      GameStateManager.getInstance().adicionarManaGlobal(extraida);
    }
  }
}
