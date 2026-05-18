import { eventBus } from '../utils/EventBus';
import { GameStateManager, EstadoJogo } from '../logic/GameStateManager';
import { GridManager } from '../logic/GridManager';

export class UIManager {
  private static instance: UIManager | null = null;

  private parent!: HTMLElement;
  private gridManager!: GridManager;
  private selectedTowerId: string | null = null;
  private selectedChassis: 'BALUARTE' | 'FLUXO' | 'SONDA' | 'SOLO' | null = null;
  private logs: string[] = [];

  public static getInstance(): UIManager {
    if (!UIManager.instance) {
      UIManager.instance = new UIManager();
    }
    return UIManager.instance;
  }

  init(parent: HTMLElement, gridManager: GridManager): void {
    UIManager.instance = this;
    this.parent = parent;
    this.gridManager = gridManager;
    this.renderHUD();
    this.setupListeners();
    
    // Altera estado inicial pós bootstrap
    const stateManager = GameStateManager.getInstance();
    stateManager.reset();
    stateManager.transitarPara(EstadoJogo.FASE_CONSTRUCAO);

    this.log('Sistema de Defesa Arcana Inicializado.');
    this.log('Modo Inspecionar ativado por padrão. Clique nas estruturas para ver o IDE.');
    this.log('Selecione um Chassis abaixo no rodapé para entrar no Modo de Construção.');
  }

  getSelectedChassis(): 'BALUARTE' | 'FLUXO' | 'SONDA' | 'SOLO' | null {
    return this.selectedChassis;
  }

  setSelectedChassis(chassis: 'BALUARTE' | 'FLUXO' | 'SONDA' | 'SOLO' | null): void {
    // Se clicar no chassis que já estava ativo, desmarca voltando para o Modo Cursor (null)
    if (this.selectedChassis === chassis) {
      this.selectedChassis = null;
    } else {
      this.selectedChassis = chassis;
    }
    this.updateChassisSelectorUI();
  }

  private updateChassisSelectorUI(): void {
    const bar = document.getElementById('chassis-selector-bar');
    if (!bar) return;

    const cards = bar.querySelectorAll('[data-chassis]');
    cards.forEach((card) => {
      const chassisType = card.getAttribute('data-chassis');
      
      // Se selectedChassis for null, a aba ativa é CURSOR (Modo Inspecionar)
      const isSelected = (this.selectedChassis === null && chassisType === 'CURSOR') || (this.selectedChassis === chassisType);
      
      // Limpa estilos ativos anteriores
      card.classList.remove(
        'border-slate-400', 'bg-slate-900/30', 'shadow-[0_0_15px_rgba(203,213,225,0.3)]',
        'border-violet-400', 'bg-violet-900/30', 'shadow-[0_0_15px_rgba(139,92,246,0.5)]',
        'border-blue-400', 'bg-blue-900/30', 'shadow-[0_0_15px_rgba(59,130,246,0.5)]',
        'border-emerald-400', 'bg-emerald-900/30', 'shadow-[0_0_15px_rgba(16,185,129,0.5)]',
        'border-cyan-400', 'bg-cyan-900/30', 'shadow-[0_0_15px_rgba(6,182,212,0.5)]',
        'border-amber-400', 'bg-amber-900/30', 'shadow-[0_0_15px_rgba(245,158,11,0.5)]'
      );

      if (isSelected) {
        if (chassisType === 'CURSOR') {
          card.classList.add('border-slate-400', 'bg-slate-900/30', 'shadow-[0_0_15px_rgba(203,213,225,0.3)]');
        } else if (chassisType === 'BALUARTE') {
          card.classList.add('border-violet-400', 'bg-violet-900/30', 'shadow-[0_0_15px_rgba(139,92,246,0.5)]');
        } else if (chassisType === 'FLUXO') {
          card.classList.add('border-emerald-400', 'bg-emerald-900/30', 'shadow-[0_0_15px_rgba(16,185,129,0.5)]');
        } else if (chassisType === 'SONDA') {
          card.classList.add('border-cyan-400', 'bg-cyan-900/30', 'shadow-[0_0_15px_rgba(6,182,212,0.5)]');
        } else if (chassisType === 'SOLO') {
          card.classList.add('border-amber-400', 'bg-amber-900/30', 'shadow-[0_0_15px_rgba(245,158,11,0.5)]');
        }
      }
    });
  }

  private setupListeners(): void {
    eventBus.on('SelectTower', (data) => {
      this.selectedTowerId = data ? data.towerId : null;
      this.updateIDEPanel();
    });

    eventBus.on('GridAlterado', ({ x, y }) => {
      this.log(`Célula lógica alterada em [${x}, ${y}]. Dirty flag disparada.`);
    });

    eventBus.on('FriendlyFireOcorreu', ({ shooterId, targetId }) => {
      this.log(`⚠️ ALERTA: Friendly Fire! ${shooterId} atingiu ${targetId}.`);
    });

    eventBus.on('GhostHeatOcorreu', ({ entityId }) => {
      this.log(`🔥 GHOST HEAT: ${entityId} processou condições mas não encontrou alvos.`);
    });

    eventBus.on('ManaStarvationOcorreu', ({ entityId }) => {
      this.log(`⚠️ ALERTA ENERGÉTICO: Torre ${entityId} sem mana no buffer local!`);
    });

    eventBus.on('GameStateAlterado', ({ anterior, atual }) => {
      this.log(`🔄 MÁQUINA DE ESTADOS: Transição de ${anterior} para ${atual}.`);
      this.updateHUDValues();
      this.updateButtonStates(atual);
    });

    eventBus.on('RecursosAlterados', () => {
      this.updateHUDValues();
    });

    eventBus.on('NucleoDanoRecebido', ({ vidaAtual, dano }) => {
      this.log(`💥 PERIGO: O Núcleo recebeu ${dano} de dano! HP atual: ${vidaAtual} HP.`);
    });
  }

  private renderHUD(): void {
    // base UI layout container overlay
    const uiOverlay = document.createElement('div');
    uiOverlay.id = 'hud-overlay';
    uiOverlay.className = 'absolute inset-0 pointer-events-none flex flex-col justify-between p-4';

    // 1. TOP HEADER (Global Resources & Global state)
    const header = document.createElement('div');
    header.className = 'flex justify-between items-center pointer-events-auto w-full';
    header.innerHTML = `
      <div class="glass-panel px-6 py-3 rounded-xl flex items-center gap-6 text-sm font-semibold tracking-wider uppercase">
        <div class="flex items-center gap-2">
          <span class="w-3 h-3 rounded-full bg-blue-500 animate-pulse glow-mana"></span>
          <span>MANA: <span id="val-mana" class="text-blue-400 font-mono">0</span>/<span id="val-mana-max" class="text-blue-500 font-mono">100</span></span>
        </div>
        <div class="flex items-center gap-2">
          <span class="w-3 h-3 rounded-full bg-amber-500"></span>
          <span>MATÉRIA: <span id="val-matter" class="text-amber-400 font-mono">0</span></span>
        </div>
        <div class="flex items-center gap-2">
          <span class="w-3 h-3 rounded-full bg-yellow-400"></span>
          <span>OURO: <span id="val-gold" class="text-yellow-400 font-mono">0</span></span>
        </div>
      </div>
      
      <div class="glass-panel px-8 py-3 rounded-xl flex flex-col items-center">
        <div class="text-xs text-violet-400 tracking-widest font-bold uppercase mb-1">SOBREVIVÊNCIA</div>
        <div id="val-time" class="terminal-text text-3xl font-bold text-red-500 tracking-widest">05:00</div>
        <div id="val-state" class="text-[9px] text-violet-300 font-mono mt-1 uppercase tracking-wider">FASE_CONSTRUCAO</div>
      </div>

      <div class="glass-panel px-6 py-3 rounded-xl pointer-events-auto flex gap-4">
        <button id="btn-iniciar-horda" class="bg-violet-600 hover:bg-violet-700 text-white font-bold py-1.5 px-4 rounded-lg text-xs uppercase tracking-wider transition-all duration-200 shadow-lg shadow-violet-900/30 cursor-pointer">
          Iniciar Horda
        </button>
        <button id="btn-pausa-tatica" class="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-1.5 px-3 rounded-lg text-xs uppercase transition-all duration-200 cursor-pointer">
          Pausa Tática
        </button>
      </div>
    `;
    uiOverlay.appendChild(header);

    // Bind controls
    const btnIniciar = uiOverlay.querySelector('#btn-iniciar-horda');
    const btnPausa = uiOverlay.querySelector('#btn-pausa-tatica');

    btnIniciar?.addEventListener('click', () => {
      const stateManager = GameStateManager.getInstance();
      if (stateManager.getEstadoAtual() === EstadoJogo.FASE_CONSTRUCAO) {
        stateManager.transitarPara(EstadoJogo.FASE_COMBATE);
      }
    });

    btnPausa?.addEventListener('click', () => {
      GameStateManager.getInstance().togglePausaTatica();
    });

    // 2. CENTER STAGE (Left Log console, Right IDE panel)
    const centerSection = document.createElement('div');
    centerSection.className = 'flex justify-between items-stretch flex-grow my-4 overflow-hidden relative';

    // Left Console Log window
    const logConsole = document.createElement('div');
    logConsole.id = 'log-console';
    logConsole.className = 'glass-panel w-80 rounded-xl p-4 flex flex-col pointer-events-auto overflow-hidden transition-all duration-300 max-h-72 self-end';
    logConsole.innerHTML = `
      <div class="text-xs text-violet-400 tracking-wider font-bold uppercase mb-2 flex items-center gap-2 border-b border-violet-500/20 pb-2">
        <span>🤖 CONSOLE LOG</span>
      </div>
      <div id="log-list" class="flex-grow overflow-y-auto space-y-1.5 text-[11px] code-font text-violet-300 select-text pr-1"></div>
    `;
    centerSection.appendChild(logConsole);

    // Right IDE Panel (hidden initially until a cell/tower is selected)
    const idePanel = document.createElement('div');
    idePanel.id = 'ide-panel';
    idePanel.className = 'glass-panel w-96 rounded-xl pointer-events-auto transition-all duration-300 translate-x-full opacity-0 absolute right-0 top-0 bottom-0 max-h-[80vh] overflow-hidden';
    centerSection.appendChild(idePanel);

    uiOverlay.appendChild(centerSection);

    // 3. BOTTOM FOOTER (Chassis Selector & Pasta de Drivers)
    const footer = document.createElement('div');
    footer.className = 'flex justify-center items-center pointer-events-auto w-full';
    footer.innerHTML = `
      <div class="glass-panel px-6 py-3.5 rounded-2xl flex flex-col items-center gap-3.5 max-w-4xl w-full">
        <div class="text-[10px] text-violet-400 font-bold tracking-widest uppercase border-b border-violet-500/10 pb-1 w-full text-center">
          🛠️ SELECIONE O CASCO PARA CONSTRUIR (CHASSIS SELECTOR)
        </div>
        <div class="flex gap-3 select-none w-full justify-center" id="chassis-selector-bar">
          <div data-chassis="CURSOR" class="border border-slate-500/30 bg-slate-950/20 p-2 rounded-xl flex flex-col w-32 cursor-pointer hover:border-slate-400 hover:bg-slate-900/30 transition-all duration-300 group text-center border-slate-400 bg-slate-900/30 shadow-[0_0_15px_rgba(203,213,225,0.3)]">
            <span class="text-[11px] font-bold text-slate-300 group-hover:text-slate-200">🔍 Inspecionar</span>
            <span class="text-[9px] text-slate-500 mt-0.5 uppercase tracking-wider">Modo Cursor</span>
          </div>
          <div data-chassis="BALUARTE" class="border border-violet-500/30 bg-violet-950/20 p-2 rounded-xl flex flex-col w-32 cursor-pointer hover:border-violet-400 hover:bg-violet-900/30 transition-all duration-300 group text-center">
            <span class="text-[11px] font-bold text-violet-300 group-hover:text-violet-200">Baluarte</span>
            <span class="text-[9px] text-emerald-400 font-mono mt-0.5">100 M (HP:200)</span>
          </div>
          <div data-chassis="FLUXO" class="border border-emerald-500/30 bg-emerald-950/20 p-2 rounded-xl flex flex-col w-32 cursor-pointer hover:border-emerald-400 hover:bg-emerald-900/30 transition-all duration-300 group text-center">
            <span class="text-[11px] font-bold text-emerald-300 group-hover:text-emerald-200">Fluxo</span>
            <span class="text-[9px] text-emerald-400 font-mono mt-0.5">75 M (HP:120)</span>
          </div>
          <div data-chassis="SONDA" class="border border-cyan-500/30 bg-cyan-950/20 p-2 rounded-xl flex flex-col w-32 cursor-pointer hover:border-cyan-400 hover:bg-cyan-900/30 transition-all duration-300 group text-center">
            <span class="text-[11px] font-bold text-cyan-300 group-hover:text-cyan-200">Sonda</span>
            <span class="text-[9px] text-emerald-400 font-mono mt-0.5">50 M (HP:120)</span>
          </div>
          <div data-chassis="SOLO" class="border border-amber-500/30 bg-amber-950/20 p-2 rounded-xl flex flex-col w-32 cursor-pointer hover:border-amber-400 hover:bg-amber-900/30 transition-all duration-300 group text-center">
            <span class="text-[11px] font-bold text-amber-300 group-hover:text-amber-200">Solo (Trap)</span>
            <span class="text-[9px] text-emerald-400 font-mono mt-0.5">20 M (HP:Indest)</span>
          </div>
        </div>

        <div class="text-[10px] text-violet-400 font-bold tracking-widest uppercase border-b border-violet-500/10 pb-1 w-full text-center">
          📁 PASTA DE DRIVERS (MÃO DE COMPONENTES DISPONÍVEIS)
        </div>
        <div class="flex gap-3 w-full justify-center">
          <div class="border border-violet-500/30 bg-violet-950/20 p-2.5 rounded-xl flex flex-col w-32 cursor-pointer hover:border-violet-400 hover:bg-violet-900/30 transition-all duration-300 group">
            <span class="text-xs font-bold text-violet-300 group-hover:text-violet-200">Besta</span>
            <span class="text-[9px] text-slate-500 mt-0.5 uppercase tracking-wider">Ação Ofensiva</span>
            <span class="text-[10px] text-emerald-400 font-mono mt-1">Dano: 10</span>
          </div>
          <div class="border border-blue-500/30 bg-blue-950/20 p-2.5 rounded-xl flex flex-col w-32 cursor-pointer hover:border-blue-400 hover:bg-blue-900/30 transition-all duration-300 group">
            <span class="text-xs font-bold text-blue-300 group-hover:text-blue-200">Leyline Ext</span>
            <span class="text-[9px] text-slate-500 mt-0.5 uppercase tracking-wider">Extração</span>
            <span class="text-[10px] text-blue-400 font-mono mt-1">+15 Mana/Tick</span>
          </div>
          <div class="border border-emerald-500/30 bg-emerald-950/20 p-2.5 rounded-xl flex flex-col w-32 cursor-pointer hover:border-emerald-400 hover:bg-emerald-900/30 transition-all duration-300 group">
            <span class="text-xs font-bold text-emerald-300 group-hover:text-emerald-200">Radiador Ferro</span>
            <span class="text-[9px] text-slate-500 mt-0.5 uppercase tracking-wider">Dissipador</span>
            <span class="text-[10px] text-emerald-400 font-mono mt-1">-3 Calor/Seg</span>
          </div>
          <div class="border border-violet-500/30 bg-violet-950/20 p-2.5 rounded-xl flex flex-col w-32 cursor-pointer hover:border-violet-400 hover:bg-violet-900/30 transition-all duration-300 group">
            <span class="text-xs font-bold text-violet-300 group-hover:text-violet-200">Lente Vidro</span>
            <span class="text-[9px] text-slate-500 mt-0.5 uppercase tracking-wider">Sensor</span>
            <span class="text-[10px] text-violet-400 font-mono mt-1">+3 Range</span>
          </div>
        </div>
      </div>
    `;
    uiOverlay.appendChild(footer);

    // Liga cliques nos cards de cascos/Chassis
    const cards = footer.querySelectorAll('#chassis-selector-bar [data-chassis]');
    cards.forEach((card) => {
      card.addEventListener('click', () => {
        const type = card.getAttribute('data-chassis');
        if (type === 'CURSOR') {
          this.setSelectedChassis(null);
        } else {
          this.setSelectedChassis(type as any);
        }
      });
    });

    this.parent.appendChild(uiOverlay);
    this.updateHUDValues();
    this.updateIDEPanel();
  }

  updateHUDValues(): void {
    const stateManager = GameStateManager.getInstance();
    const elMana = document.getElementById('val-mana');
    const elManaMax = document.getElementById('val-mana-max');
    const elMatter = document.getElementById('val-matter');
    const elGold = document.getElementById('val-gold');
    const elTime = document.getElementById('val-time');
    const elState = document.getElementById('val-state');

    if (elMana) elMana.textContent = String(stateManager.getManaAtual());
    if (elManaMax) elManaMax.textContent = String(stateManager.getManaMax());
    if (elMatter) elMatter.textContent = String(stateManager.getMateria());
    if (elGold) elGold.textContent = String(stateManager.getOuro());

    const tempoSobrevivencia = stateManager.getTempoSobrevivencia();
    if (elTime) {
      const minutes = Math.floor(tempoSobrevivencia / 60);
      const seconds = Math.floor(tempoSobrevivencia % 60);
      elTime.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }

    if (elState) {
      elState.textContent = stateManager.getEstadoAtual();
    }
  }

  private updateButtonStates(estado: EstadoJogo): void {
    const btnIniciar = document.getElementById('btn-iniciar-horda') as HTMLButtonElement | null;
    const btnPausa = document.getElementById('btn-pausa-tatica') as HTMLButtonElement | null;

    if (btnIniciar) {
      if (estado === EstadoJogo.FASE_CONSTRUCAO) {
        btnIniciar.disabled = false;
        btnIniciar.className = "bg-violet-600 hover:bg-violet-700 text-white font-bold py-1.5 px-4 rounded-lg text-xs uppercase tracking-wider transition-all duration-200 shadow-lg shadow-violet-900/30 cursor-pointer pointer-events-auto";
      } else {
        btnIniciar.disabled = true;
        btnIniciar.className = "bg-slate-700 text-slate-500 font-bold py-1.5 px-4 rounded-lg text-xs uppercase tracking-wider transition-all duration-200 cursor-not-allowed pointer-events-none opacity-40";
      }
    }

    if (btnPausa) {
      if (estado === EstadoJogo.PAUSA_TATICA) {
        btnPausa.className = "bg-violet-600 text-white font-bold py-1.5 px-3 rounded-lg text-xs uppercase transition-all duration-200 cursor-pointer pointer-events-auto border border-violet-400";
        btnPausa.textContent = "Retomar";
      } else {
        btnPausa.className = "bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-1.5 px-3 rounded-lg text-xs uppercase transition-all duration-200 cursor-pointer pointer-events-auto";
        btnPausa.textContent = "Pausa Tática";
      }
    }
  }

  private updateIDEPanel(): void {
    const ide = document.getElementById('ide-panel');
    if (!ide) return;

    if (!this.selectedTowerId) {
      ide.className = 'glass-panel w-96 rounded-xl pointer-events-auto transition-all duration-300 translate-x-full opacity-0 absolute right-0 top-0 bottom-0 max-h-[80vh] overflow-hidden';
      return;
    }

    // Busca a entidade lógica para exibir HP, Calor e Frequência reais do GDD
    const parts = this.selectedTowerId.split('_');
    const x = parseInt(parts[parts.length - 2]);
    const y = parseInt(parts[parts.length - 1]);
    const entity = this.gridManager.getEntidades().get(`${x},${y}`);

    const hpAtual = entity ? Math.floor(entity.hpAtual) : 100;
    const hpMax = entity ? entity.hpMax : 100;
    const calorAtual = entity ? Math.floor(entity.calorAtual) : 0;
    const calorPercent = entity ? Math.floor((entity.calorAtual / entity.calorMax) * 100) : 0;
    const timerMax = entity ? entity.timerMax.toFixed(1) : '1.0';
    const nomeChassis = entity ? (entity.tipo.charAt(0) + entity.tipo.slice(1).toLowerCase()) : 'Baluarte';
    const showDemolish = entity && entity.tipo !== 'CORE';

    ide.className = 'glass-panel w-96 rounded-xl pointer-events-auto transition-all duration-300 translate-x-0 opacity-100 absolute right-0 top-0 bottom-0 z-10 max-h-[80vh] overflow-hidden';
    ide.innerHTML = `
      <div class="h-full w-full overflow-y-auto p-5 flex flex-col">
        <div class="flex justify-between items-center border-b border-violet-500/20 pb-3 mb-4 shrink-0">
          <div>
            <h2 class="text-lg font-bold text-violet-100 leading-tight">Casco ${nomeChassis}</h2>
            <span class="text-[10px] text-violet-400 tracking-wider font-mono">${this.selectedTowerId}</span>
          </div>
          <button id="close-ide" class="text-slate-400 hover:text-slate-200 font-bold px-2 py-1 bg-slate-800 rounded">×</button>
        </div>

        <!-- STATUS MONITOR (GDD §13.1.1) -->
        <div class="space-y-3 mb-6 bg-black/30 p-3 rounded-lg border border-violet-500/10 shrink-0">
          <div class="flex justify-between text-xs">
            <span class="text-slate-400">HP Estrutural:</span>
            <span class="font-bold font-mono text-emerald-400">${hpAtual} / ${hpMax}</span>
          </div>
          ${entity && entity.tipo === 'BALUARTE' ? `
          <div class="flex justify-between items-center text-xs">
            <span class="text-slate-400">Consumo Automático:</span>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" id="toggle-auto-consume" class="sr-only peer" ${entity.autoConsumirMana ? 'checked' : ''}>
              <div class="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-300 after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-violet-600"></div>
              <span class="ml-2 font-bold font-mono text-[10px] ${entity.autoConsumirMana ? 'text-violet-400' : 'text-slate-500'}">
                ${entity.autoConsumirMana ? 'LIGADO' : 'DESLIGADO'}
              </span>
            </label>
          </div>
          ` : ''}
          <div class="space-y-1">
            <div class="flex justify-between text-xs">
              <span class="text-slate-400">Medidor de Calor:</span>
              <span class="font-bold font-mono text-red-400">${calorAtual}%</span>
            </div>
            <div class="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
              <div class="bg-gradient-to-r from-yellow-500 to-red-500 h-full rounded-full" style="width: ${calorPercent}%"></div>
            </div>
          </div>
          <div class="flex justify-between text-xs">
            <span class="text-slate-400">Frequência Tick:</span>
            <span class="font-bold font-mono text-blue-400">${timerMax}s</span>
          </div>
        </div>

        <!-- HARDWARE PANEL -->
        <div class="mb-6 flex-grow shrink-0">
          <h3 class="text-xs font-bold text-violet-400 tracking-widest uppercase mb-3 border-b border-violet-500/10 pb-1">Hardware</h3>
          <div class="grid grid-cols-2 gap-2 text-xs">
            <div class="bg-violet-950/20 border border-violet-500/30 rounded-lg p-2 flex flex-col justify-between min-h-16">
              <span class="text-slate-400 text-[10px]">Ação Ofensiva</span>
              <span class="font-bold text-violet-300">Besta</span>
            </div>
            <div class="bg-violet-950/20 border border-violet-500/30 rounded-lg p-2 flex flex-col justify-between min-h-16">
              <span class="text-slate-400 text-[10px]">Sensor</span>
              <span class="font-bold text-violet-300">Lente Vidro</span>
            </div>
            <div class="bg-black/30 border border-slate-800 rounded-lg p-2 flex flex-col justify-center items-center min-h-16 cursor-pointer border-dashed hover:border-violet-500/50">
              <span class="text-slate-500 text-[10px]">Suporte 1 (Vazio)</span>
              <span class="text-[18px] text-slate-500">+</span>
            </div>
            <div class="bg-black/30 border border-slate-800 rounded-lg p-2 flex flex-col justify-center items-center min-h-16 cursor-pointer border-dashed hover:border-violet-500/50">
              <span class="text-slate-500 text-[10px]">Suporte 2 (Vazio)</span>
              <span class="text-[18px] text-slate-500">+</span>
            </div>
          </div>
        </div>

        <!-- SOFTWARE PANEL -->
        <div class="flex-grow shrink-0 mb-6">
          <h3 class="text-xs font-bold text-violet-400 tracking-widest uppercase mb-3 border-b border-violet-500/10 pb-1">Software (Código Lógico)</h3>
          
          <div class="space-y-3">
            <!-- Fall-through block 1 -->
            <div class="bg-violet-900/10 border border-violet-500/20 rounded-lg p-3 relative">
              <div class="flex justify-between items-center mb-2">
                <span class="text-[11px] font-bold text-violet-300 font-mono">Bloco 1 [Ativo]</span>
                <span class="text-[9px] bg-red-950 text-red-400 font-mono px-1 rounded">Calor: +3</span>
              </div>
              <div class="space-y-1 font-mono text-[10px] text-violet-400">
                <div>IF <span class="text-yellow-400">Inimigo.HP &lt; 50%</span></div>
                <div class="pl-3">AND <span class="text-yellow-400">Inimigo.Tag == ORC</span></div>
                <div class="text-blue-400 mt-1">TARGET: Mais Próximo</div>
              </div>
            </div>
            
            <!-- Fall-through block 2 -->
            <div class="bg-violet-900/10 border border-violet-500/20 rounded-lg p-3">
              <div class="flex justify-between items-center mb-2">
                <span class="text-[11px] font-bold text-violet-300 font-mono">Bloco 2 [Ativo]</span>
                <span class="text-[9px] bg-red-950 text-red-400 font-mono px-1 rounded">Calor: +1</span>
              </div>
              <div class="space-y-1 font-mono text-[10px] text-violet-400">
                <div>IF <span class="text-yellow-400">Always (Aprovado)</span></div>
                <div class="text-blue-400 mt-1">TARGET: Mais Próximo</div>
              </div>
            </div>
          </div>
        </div>

        <!-- ACTION BUTTONS -->
        ${showDemolish ? `
        <div class="border-t border-violet-500/10 pt-4 flex gap-2 mt-auto shrink-0 pb-2">
          <button id="btn-demolir-torre" class="w-full bg-red-950/40 border border-red-500/30 hover:border-red-400 hover:bg-red-900/40 text-red-300 font-bold py-3 rounded-lg text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-[0_0_15px_rgba(220,38,38,0.3)]">
            ⚠️ Desmantelar Casco
          </button>
        </div>
        ` : ''}
      </div>
    `;

    document.getElementById('close-ide')?.addEventListener('click', () => {
      this.selectedTowerId = null;
      eventBus.emit('SelectTower', { towerId: null });
    });

    document.getElementById('toggle-auto-consume')?.addEventListener('change', (e) => {
      if (entity) {
        entity.autoConsumirMana = (e.target as HTMLInputElement).checked;
        this.log(`Consumo de Mana da torre ${this.selectedTowerId} ${entity.autoConsumirMana ? 'LIGADO' : 'DESLIGADO'}`);
        this.updateIDEPanel();
      }
    });

    if (showDemolish) {
      document.getElementById('btn-demolir-torre')?.addEventListener('click', () => {
        const confirmou = confirm(`⚠️ DESMANTELAR ESTRUTURA?\nDeseja realmente destruir esta estrutura? Todo o custo de Matéria será perdido (0% de reembolso).`);
        if (confirmou) {
          this.gridManager.destruirEstrutura(x, y);
          this.selectedTowerId = null;
          eventBus.emit('SelectTower', { towerId: null });
        }
      });
    }
  }

  log(message: string): void {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    this.logs.push(`[${timestamp}] ${message}`);
    
    // Keep only last 100 logs
    if (this.logs.length > 100) this.logs.shift();

    const logList = document.getElementById('log-list');
    if (logList) {
      logList.innerHTML = this.logs.map((log) => `
        <div class="leading-relaxed border-b border-violet-500/5 pb-1">
          ${log.replace(/\[.*\]/, (t) => `<span class="text-violet-500 mr-1">${t}</span>`)}
        </div>
      `).join('');
      // Scroll to bottom
      logList.scrollTop = logList.scrollHeight;
    }
  }
}
