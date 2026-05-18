import { GameStateManager, EstadoJogo } from './GameStateManager';

export class GameLoop {
  private static instance: GameLoop | null = null;

  // Parâmetros do Ciclo de Tempo
  private PASSO_FIXO: number = 20; // 20ms por tick lógico (50Hz)
  private MAX_DELTA: number = 250;  // Clamping de lag para evitar o "espiral da morte"
  
  private acumulador: number = 0;
  private ultimoTimestamp: number = 0;
  private idAnimacao: number | null = null;
  private rodando: boolean = false;

  // Callbacks de Atualização e Renderização
  private onLogicalUpdate: (passoSegundos: number) => void = () => {};
  private onVisualRender: (alpha: number) => void = () => {};

  private constructor() {}

  static getInstance(): GameLoop {
    if (!GameLoop.instance) {
      GameLoop.instance = new GameLoop();
    }
    return GameLoop.instance;
  }

  // Configura a frequência da lógica e callbacks
  configurar(
    passoLógicoMs: number,
    onUpdate: (passoSegundos: number) => void,
    onRender: (alpha: number) => void
  ): void {
    this.PASSO_FIXO = passoLógicoMs;
    this.onLogicalUpdate = onUpdate;
    this.onVisualRender = onRender;
    console.log(`[GameLoop] Configurado com Passo Fixo de: ${this.PASSO_FIXO}ms (${1000 / this.PASSO_FIXO}Hz).`);
  }

  // Inicia a execução do loop de tempo real
  start(): void {
    if (this.rodando) return;
    this.rodando = true;
    this.acumulador = 0;
    this.ultimoTimestamp = performance.now();
    
    const loop = (timestamp: number) => {
      if (!this.rodando) return;

      // 1. Calcula o delta de tempo real decorrido no frame
      let deltaTime = timestamp - this.ultimoTimestamp;
      this.ultimoTimestamp = timestamp;

      // 2. Clamping de segurança: evita acúmulo de lag massivo (ex: trocar de aba)
      if (deltaTime > this.MAX_DELTA) {
        deltaTime = this.MAX_DELTA;
      }

      const stateManager = GameStateManager.getInstance();
      const estado = stateManager.getEstadoAtual();

      // 3. Se pausado ou em fim de jogo, congela o acumulador lógico (mas mantém o loop rodando para renderização)
      if (estado !== EstadoJogo.PAUSA_TATICA && estado !== EstadoJogo.GAME_OVER && estado !== EstadoJogo.VITORIA) {
        this.acumulador += deltaTime;

        // 4. Executa os updates lógicos em passos fixos discretos (garante segundos reais da simulação)
        const passoSegundos = this.PASSO_FIXO / 1000;
        while (this.acumulador >= this.PASSO_FIXO) {
          
          // Decrementa o cronômetro do estado de sobrevivência lúdico
          stateManager.atualizarTempo(passoSegundos);

          // Executa atualizações de simulação lógica adicionais
          this.onLogicalUpdate(passoSegundos);

          this.acumulador -= this.PASSO_FIXO;
        }
      } else {
        // Em pausa ou game over, descarta o acumulador para evitar teleportes ao despausar
        this.acumulador = 0;
      }

      // 5. Coeficiente de interpolação visual (fator alpha entre 0.0 e 1.0)
      const alpha = this.acumulador / this.PASSO_FIXO;

      // 6. Desenho visual fluido em tempo real com interpolação de posições
      this.onVisualRender(alpha);

      // Agenda próximo frame
      this.idAnimacao = requestAnimationFrame(loop);
    };

    this.idAnimacao = requestAnimationFrame(loop);
    console.log('[GameLoop] Loop de passo fixo iniciado com sucesso.');
  }

  // Interrompe o loop
  stop(): void {
    this.rodando = false;
    if (this.idAnimacao !== null) {
      cancelAnimationFrame(this.idAnimacao);
      this.idAnimacao = null;
    }
    console.log('[GameLoop] Loop interrompido.');
  }

  getPassoFixo(): number {
    return this.PASSO_FIXO;
  }
}
