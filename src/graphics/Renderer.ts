import { Application, Graphics, Container } from 'pixi.js';
import { eventBus } from '../utils/EventBus';
import { GridManager } from '../logic/GridManager';
import type { CelulaLogica } from '../logic/GridManager';
import { UIManager } from '../ui/UIManager';

export class GridRenderer {
  private app!: Application;
  private container!: Container;
  private gridGraphics!: Graphics;
  private cellWidth: number = 40;
  private cellHeight: number = 40;
  private gridManager!: GridManager;
  private needsRedraw: boolean = true;

  constructor() {
    // Decoupled from internal logical grid initialization
  }

  async init(parent: HTMLElement, gridManager: GridManager): Promise<void> {
    this.gridManager = gridManager;
    this.app = new Application();
    
    // Inicialização assíncrona do PixiJS v8
    await this.app.init({
      resizeTo: parent,
      backgroundColor: 0x050508,
      antialias: false, // Visual pixelado clássico sem antialiasing
      resolution: window.devicePixelRatio || 1,
    });

    parent.appendChild(this.app.canvas);

    this.container = new Container();
    this.app.stage.addChild(this.container);

    this.gridGraphics = new Graphics();
    this.container.addChild(this.gridGraphics);

    // Centraliza o grid
    this.centerGrid();

    // Habilita interações
    this.app.stage.eventMode = 'static';
    this.app.stage.on('pointerdown', (e) => this.handlePointerDown(e));

    // Loop de renderização reativo
    this.app.ticker.add(() => {
      this.renderGridIfNeeded();
    });

    // Redimensionamento de janela
    window.addEventListener('resize', () => {
      this.centerGrid();
    });

    // Escuta alterações lógicas para agendar o redesenho
    eventBus.on('GridAlterado', () => {
      this.needsRedraw = true;
    });
  }

  private centerGrid(): void {
    if (!this.app || !this.gridManager) return;

    const screenWidth = this.app.screen.width;
    const screenHeight = this.app.screen.height;
    
    const gridTotalWidth = this.gridManager.getCols() * this.cellWidth;
    const gridTotalHeight = this.gridManager.getRows() * this.cellHeight;

    this.container.x = Math.floor((screenWidth - gridTotalWidth) / 2);
    this.container.y = Math.floor((screenHeight - gridTotalHeight) / 2);

    this.needsRedraw = true;
  }

  private handlePointerDown(event: any): void {
    const localPos = this.container.toLocal(event.global);
    const cellX = Math.floor(localPos.x / this.cellWidth);
    const cellY = Math.floor(localPos.y / this.cellHeight);

    if (this.gridManager.estaNoGrid(cellX, cellY)) {
      const cell = this.gridManager.getCelula(cellX, cellY)!;
      // Encaminha a interação física para mutação na camada lógica
      this.cellClicked(cell);
    } else {
      // Clicou fora do grid, fecha painéis
      eventBus.emit('SelectTower', { towerId: null });
    }
  }

  private cellClicked(cell: CelulaLogica): void {
    const key = `${cell.x},${cell.y}`;
    const entity = this.gridManager.getEntidades().get(key);

    const uiManager = UIManager.getInstance();
    const chassisSelecionado = uiManager.getSelectedChassis();

    // Se estiver no Modo Cursor (chassisSelecionado === null)
    if (!chassisSelecionado) {
      if (entity) {
        // Seleciona a torre para ver detalhes no painel IDE lateral
        eventBus.emit('SelectTower', { towerId: entity.id });
      } else {
        // Clicou no vazio, fecha painéis
        eventBus.emit('SelectTower', { towerId: null });
      }
      return;
    }

    // Se estiver no Modo de Construção (chassisSelecionado !== null)

    // Previne alteração de células protegidas do Núcleo ou Spawns manualmente
    const posNucleo = this.gridManager.getPosicaoNucleo();
    if (posNucleo && cell.x === posNucleo.x && cell.y === posNucleo.y) {
      console.log('[GridRenderer] Clique no Núcleo ignorado.');
      eventBus.emit('SelectTower', { towerId: null });
      return;
    }
    const ehSpawn = this.gridManager.getPontosSpawn().some(s => s.x === cell.x && s.y === cell.y);
    if (ehSpawn) {
      console.log('[GridRenderer] Clique no Spawn Portal ignorado.');
      eventBus.emit('SelectTower', { towerId: null });
      return;
    }

    // Se houver uma entidade no local clicado, seleciona para visualização no painel
    if (entity) {
      eventBus.emit('SelectTower', { towerId: entity.id });
      return;
    }

    // Célula está vazia, tenta construir o Chassis selecionado
    const construiu = this.gridManager.construirChassis(chassisSelecionado, cell.x, cell.y);
    if (construiu) {
      const towerId = `${chassisSelecionado.toLowerCase()}_${cell.x}_${cell.y}`;
      eventBus.emit('SelectTower', { towerId });
    }
  }

  public renderGridIfNeeded(): void {
    if (this.needsRedraw) {
      // Limpa a geometria anterior do PixiJS para evitar vazamento de memória e sobreposição
      this.gridGraphics.clear();

      const cols = this.gridManager.getCols();
      const rows = this.gridManager.getRows();

      for (let x = 0; x < cols; x++) {
        for (let y = 0; y < rows; y++) {
          const cell = this.gridManager.getCelula(x, y);
          if (cell) {
            this.drawCell(cell);
          }
        }
      }

      this.gridManager.limparDirtyFlags();
      this.needsRedraw = false;
    }
  }

  private drawCell(cell: CelulaLogica): void {
    const px = cell.x * this.cellWidth;
    const py = cell.y * this.cellHeight;

    // Inicia desenho do retângulo da célula
    this.gridGraphics.rect(px, py, this.cellWidth, this.cellHeight);
    
    // Paleta de cores premium e estilizada HSL
    let fillColor = 0x050508; // Preto terminal de fundo
    let strokeColor = 0x11121d; // Linha de grade sutil
    let strokeWidth = 1;

    const key = `${cell.x},${cell.y}`;
    const entity = this.gridManager.getEntidades().get(key);

    if (cell.estado === 'RESOURCE') {
      fillColor = 0x0c192e; // Azul profundo de Mana
      strokeColor = 0x3b82f6; // Glow azul elétrico
    } else if (cell.estado === 'BLOCKED') {
      if (cell.entidadeId) {
        fillColor = 0x1e1530; // Roxo base de torre
        strokeColor = 0x8b5cf6; // Glow roxo neon
        strokeWidth = 2;
      } else {
        fillColor = 0x221215; // Vermelho escuro de obstáculo
        strokeColor = 0xef4444; // Borda vermelha de aviso
      }
    }

    this.gridGraphics.fill({ color: fillColor });
    this.gridGraphics.stroke({ color: strokeColor, width: strokeWidth });

    // Desenho de elementos especiais de gameplay dentro da célula
    
    // 1. Veio de Cristal (RESOURCE)
    if (cell.estado === 'RESOURCE' && !entity) {
      this.gridGraphics.circle(px + this.cellWidth / 2, py + this.cellHeight / 2, 6);
      this.gridGraphics.fill({ color: 0x3b82f6 });
    }
    
    // 2. Chassis customizados do jogador
    if (entity) {
      const cx = px + this.cellWidth / 2;
      const cy = py + this.cellHeight / 2;

      switch (entity.tipo) {
        case 'BALUARTE':
          this.gridGraphics.rect(px + 8, py + 8, this.cellWidth - 16, this.cellHeight - 16);
          this.gridGraphics.fill({ color: 0x7c3aed }); // Roxo Neon
          this.gridGraphics.stroke({ color: 0xa78bfa, width: 2 });
          break;
        case 'FLUXO':
          this.gridGraphics.poly([
            cx, py + 8,
            px + this.cellWidth - 8, py + this.cellHeight - 8,
            px + 8, py + this.cellHeight - 8
          ]);
          this.gridGraphics.fill({ color: 0x059669 }); // Verde esmeralda
          this.gridGraphics.stroke({ color: 0x34d399, width: 2 });
          break;
        case 'SONDA':
          // Octógono Azul Ciano
          this.gridGraphics.poly([
            cx - 9, cy - 4,
            cx - 4, cy - 9,
            cx + 4, cy - 9,
            cx + 9, cy - 4,
            cx + 9, cy + 4,
            cx + 4, cy + 9,
            cx - 4, cy + 9,
            cx - 9, cy + 4
          ]);
          this.gridGraphics.fill({ color: 0x0891b2 }); // Ciano profundo
          this.gridGraphics.stroke({ color: 0x22d3ee, width: 2 });
          break;
        case 'SOLO':
          // Desenha padrão de linhas amarelas (trap / estrada)
          this.gridGraphics.rect(px + 4, py + 4, this.cellWidth - 8, this.cellHeight - 8);
          this.gridGraphics.stroke({ color: 0xd97706, width: 1.5 });
          
          this.gridGraphics.moveTo(px + 8, py + 12);
          this.gridGraphics.lineTo(px + this.cellWidth - 8, py + 12);
          this.gridGraphics.moveTo(px + 8, py + 20);
          this.gridGraphics.lineTo(px + this.cellWidth - 8, py + 20);
          this.gridGraphics.moveTo(px + 8, py + 28);
          this.gridGraphics.lineTo(px + this.cellWidth - 8, py + 28);
          this.gridGraphics.stroke({ color: 0xf59e0b, width: 1 });
          break;
        case 'CORE':
          // Diamante Dourado
          this.gridGraphics.poly([
            cx, py + 4,
            px + this.cellWidth - 4, cy,
            cx, py + this.cellHeight - 4,
            px + 4, cy
          ]);
          this.gridGraphics.fill({ color: 0xeab308 }); // Amarelo Dourado
          this.gridGraphics.stroke({ color: 0xfef08a, width: 2 });
          break;
      }
    }

    // 3. Portais de Spawn de Inimigos (Círculo Vermelho de Alerta)
    const spawns = this.gridManager.getPontosSpawn();
    const ehSpawn = spawns.some(s => s.x === cell.x && s.y === cell.y);
    if (ehSpawn) {
      this.gridGraphics.circle(px + this.cellWidth / 2, py + this.cellHeight / 2, 8);
      this.gridGraphics.stroke({ color: 0xef4444, width: 2 });
      
      this.gridGraphics.circle(px + this.cellWidth / 2, py + this.cellHeight / 2, 4);
      this.gridGraphics.fill({ color: 0xfca5a5 });
    }
  }
}
