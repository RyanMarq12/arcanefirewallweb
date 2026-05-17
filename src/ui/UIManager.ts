import { eventBus } from '../utils/EventBus';

export class UIManager {
  private parent!: HTMLElement;
  private selectedTowerId: string | null = null;
  private logs: string[] = [];

  // Mock global resource states
  private resources = {
    mana: 45,
    matter: 250,
    gold: 15,
    time: 300, // 5:00 minutes
  };

  init(parent: HTMLElement): void {
    this.parent = parent;
    this.renderHUD();
    this.setupListeners();
    this.startResourceSim();
    
    this.log('Sistema de Defesa Arcana Inicializado.');
    this.log('Ambiente de Grid carregado. Clique em células vazias para construir/destruir.');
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
  }

  private startResourceSim(): void {
    setInterval(() => {
      // Simulate slow tick operations
      this.resources.time = Math.max(0, this.resources.time - 1);
      this.resources.mana = Math.min(100, this.resources.mana + (Math.random() > 0.6 ? 2 : 0));
      this.updateHUDValues();

      if (Math.random() > 0.85) {
        // Trigger some random game events for visuals
        const events = [
          () => eventBus.emit('GhostHeatOcorreu', { entityId: 'Baluarte_4_4' }),
          () => eventBus.emit('FriendlyFireOcorreu', { shooterId: 'Baluarte_12_5', targetId: 'Muro_12_4' }),
        ];
        events[Math.floor(Math.random() * events.length)]();
      }
    }, 1000);
  }

  private renderHUD(): void {
    // Create base UI layout container overlay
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
          <span>MANA: <span id="val-mana" class="text-blue-400 font-mono">45</span>/100</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="w-3 h-3 rounded-full bg-amber-500"></span>
          <span>MATÉRIA: <span id="val-matter" class="text-amber-400 font-mono">250</span></span>
        </div>
        <div class="flex items-center gap-2">
          <span class="w-3 h-3 rounded-full bg-yellow-400"></span>
          <span>OURO: <span id="val-gold" class="text-yellow-400 font-mono">15</span></span>
        </div>
      </div>
      
      <div class="glass-panel px-8 py-3 rounded-xl flex flex-col items-center">
        <div class="text-xs text-violet-400 tracking-widest font-bold uppercase mb-1">SOBREVIVÊNCIA</div>
        <div id="val-time" class="terminal-text text-3xl font-bold text-red-500 tracking-widest">05:00</div>
      </div>

      <div class="glass-panel px-6 py-3 rounded-xl pointer-events-auto flex gap-4">
        <button class="bg-violet-600 hover:bg-violet-700 text-white font-bold py-1.5 px-4 rounded-lg text-xs uppercase tracking-wider transition-all duration-200 shadow-lg shadow-violet-900/30">
          Iniciar Horda
        </button>
        <button class="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-1.5 px-3 rounded-lg text-xs uppercase transition-all duration-200">
          Pausa Tática
        </button>
      </div>
    `;
    uiOverlay.appendChild(header);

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
    idePanel.className = 'glass-panel w-96 rounded-xl p-5 flex flex-col pointer-events-auto transition-all duration-300 translate-x-full opacity-0 self-start absolute right-0 top-0 bottom-0';
    centerSection.appendChild(idePanel);

    uiOverlay.appendChild(centerSection);

    // 3. BOTTOM FOOTER (Pasta de Drivers / Action Hand)
    const footer = document.createElement('div');
    footer.className = 'flex justify-center items-center pointer-events-auto w-full';
    footer.innerHTML = `
      <div class="glass-panel px-6 py-4 rounded-2xl flex flex-col items-center gap-3 max-w-4xl">
        <div class="text-[10px] text-violet-400 font-bold tracking-widest uppercase border-b border-violet-500/10 pb-1.5 w-full text-center">
          📁 PASTA DE DRIVERS (MÃO DE COMPONENTES DISPONÍVEIS)
        </div>
        <div class="flex gap-4">
          <div class="border border-violet-500/30 bg-violet-950/20 p-3 rounded-xl flex flex-col w-32 cursor-pointer hover:border-violet-400 hover:bg-violet-900/30 transition-all duration-300 group">
            <span class="text-xs font-bold text-violet-300 group-hover:text-violet-200">Besta</span>
            <span class="text-[9px] text-slate-500 mt-1 uppercase tracking-wider">Ação Ofensiva</span>
            <span class="text-[10px] text-emerald-400 font-mono mt-2">Dano: 10</span>
          </div>
          <div class="border border-blue-500/30 bg-blue-950/20 p-3 rounded-xl flex flex-col w-32 cursor-pointer hover:border-blue-400 hover:bg-blue-900/30 transition-all duration-300 group">
            <span class="text-xs font-bold text-blue-300 group-hover:text-blue-200">Leyline Ext</span>
            <span class="text-[9px] text-slate-500 mt-1 uppercase tracking-wider">Extração</span>
            <span class="text-[10px] text-blue-400 font-mono mt-2">+15 Mana/Tick</span>
          </div>
          <div class="border border-emerald-500/30 bg-emerald-950/20 p-3 rounded-xl flex flex-col w-32 cursor-pointer hover:border-emerald-400 hover:bg-emerald-900/30 transition-all duration-300 group">
            <span class="text-xs font-bold text-emerald-300 group-hover:text-emerald-200">Radiador Ferro</span>
            <span class="text-[9px] text-slate-500 mt-1 uppercase tracking-wider">Dissipador</span>
            <span class="text-[10px] text-emerald-400 font-mono mt-2">-3 Calor/Seg</span>
          </div>
          <div class="border border-violet-500/30 bg-violet-950/20 p-3 rounded-xl flex flex-col w-32 cursor-pointer hover:border-violet-400 hover:bg-violet-900/30 transition-all duration-300 group">
            <span class="text-xs font-bold text-violet-300 group-hover:text-violet-200">Lente Vidro</span>
            <span class="text-[9px] text-slate-500 mt-1 uppercase tracking-wider">Sensor</span>
            <span class="text-[10px] text-violet-400 font-mono mt-2">+3 Range</span>
          </div>
        </div>
      </div>
    `;
    uiOverlay.appendChild(footer);

    this.parent.appendChild(uiOverlay);
    this.updateIDEPanel();
  }

  private updateHUDValues(): void {
    const elMana = document.getElementById('val-mana');
    const elMatter = document.getElementById('val-matter');
    const elGold = document.getElementById('val-gold');
    const elTime = document.getElementById('val-time');

    if (elMana) elMana.textContent = String(this.resources.mana);
    if (elMatter) elMatter.textContent = String(this.resources.matter);
    if (elGold) elGold.textContent = String(this.resources.gold);

    if (elTime) {
      const minutes = Math.floor(this.resources.time / 60);
      const seconds = this.resources.time % 60;
      elTime.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }
  }

  private updateIDEPanel(): void {
    const ide = document.getElementById('ide-panel');
    if (!ide) return;

    if (!this.selectedTowerId) {
      ide.className = 'glass-panel w-96 rounded-xl p-5 flex flex-col pointer-events-auto transition-all duration-300 translate-x-full opacity-0 self-start absolute right-0 top-0 bottom-0';
      return;
    }

    // Selected tower attributes simulation
    ide.className = 'glass-panel w-96 rounded-xl p-5 flex flex-col pointer-events-auto transition-all duration-300 translate-x-0 opacity-100 self-start absolute right-0 top-0 bottom-0 z-10';
    ide.innerHTML = `
      <div class="flex justify-between items-center border-b border-violet-500/20 pb-3 mb-4">
        <div>
          <h2 class="text-lg font-bold text-violet-100 leading-tight">Canhão Baluarte</h2>
          <span class="text-[10px] text-violet-400 tracking-wider font-mono">${this.selectedTowerId}</span>
        </div>
        <button id="close-ide" class="text-slate-400 hover:text-slate-200 font-bold px-2 py-1 bg-slate-800 rounded">×</button>
      </div>

      <!-- STATUS MONITOR (GDD §13.1.1) -->
      <div class="space-y-3 mb-6 bg-black/30 p-3 rounded-lg border border-violet-500/10">
        <div class="flex justify-between text-xs">
          <span class="text-slate-400">HP Estrutural:</span>
          <span class="font-bold font-mono text-emerald-400">100 / 100</span>
        </div>
        <div class="space-y-1">
          <div class="flex justify-between text-xs">
            <span class="text-slate-400">Medidor de Calor:</span>
            <span class="font-bold font-mono text-red-400">12%</span>
          </div>
          <div class="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
            <div class="bg-gradient-to-r from-yellow-500 to-red-500 h-full rounded-full" style="width: 12%"></div>
          </div>
        </div>
        <div class="flex justify-between text-xs">
          <span class="text-slate-400">Frequência Tick:</span>
          <span class="font-bold font-mono text-blue-400">1.0s</span>
        </div>
      </div>

      <!-- HARDWARE PANEL (GDD §13.1.2) -->
      <div class="mb-6 flex-grow">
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

      <!-- SOFTWARE PANEL (GDD §13.1.3) -->
      <div class="flex-grow">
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
    `;

    document.getElementById('close-ide')?.addEventListener('click', () => {
      this.selectedTowerId = null;
      eventBus.emit('SelectTower', { towerId: null });
    });
  }

  private log(message: string): void {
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
