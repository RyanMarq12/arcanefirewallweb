import { Application, Graphics, Container } from 'pixi.js';
import { eventBus } from '../utils/EventBus';

export interface LogicalCell {
  x: number;
  y: number;
  type: 'EMPTY' | 'BLOCKED' | 'RESOURCE';
  isDirty: boolean;
  occupant?: string; // Entity ID if occupied
}

export class GridRenderer {
  private app!: Application;
  private container!: Container;
  private gridGraphics!: Graphics;
  private cellWidth: number = 40;
  private cellHeight: number = 40;
  private gridCols: number = 20;
  private gridRows: number = 15;
  private cells: LogicalCell[][] = [];

  constructor() {
    this.initializeCells();
  }

  private initializeCells(): void {
    for (let x = 0; x < this.gridCols; x++) {
      this.cells[x] = [];
      for (let y = 0; y < this.gridRows; y++) {
        // Place some crystal veins and obstacles for illustration
        let type: 'EMPTY' | 'BLOCKED' | 'RESOURCE' = 'EMPTY';
        if ((x === 4 && y === 4) || (x === 15 && y === 10) || (x === 10 && y === 3)) {
          type = 'RESOURCE';
        } else if ((x === 8 && y > 2 && y < 7) || (x === 12 && y > 7 && y < 12)) {
          type = 'BLOCKED';
        }

        this.cells[x][y] = {
          x,
          y,
          type,
          isDirty: true,
        };
      }
    }
  }

  async init(parent: HTMLElement): Promise<void> {
    this.app = new Application();
    
    // Asynchronous initialization in PixiJS v8
    await this.app.init({
      resizeTo: parent,
      backgroundColor: 0x050508,
      antialias: false, // Low-res pixel art feel works best without antialiasing
      resolution: window.devicePixelRatio || 1,
    });

    parent.appendChild(this.app.canvas);

    this.container = new Container();
    this.app.stage.addChild(this.container);

    this.gridGraphics = new Graphics();
    this.container.addChild(this.gridGraphics);

    // Center grid in canvas
    this.centerGrid();

    // Enable interaction
    this.app.stage.eventMode = 'static';
    this.app.stage.on('pointerdown', (e) => this.handlePointerDown(e));

    // Render loop ticker
    this.app.ticker.add(() => {
      this.renderDirtyCells();
    });

    // Handle resize
    window.addEventListener('resize', () => this.centerGrid());

    // Listen to outside actions
    eventBus.on('GridAlterado', ({ x, y }) => {
      if (this.cells[x] && this.cells[x][y]) {
        this.cells[x][y].isDirty = true;
      }
    });
  }

  private centerGrid(): void {
    const screenWidth = this.app.screen.width;
    const screenHeight = this.app.screen.height;
    
    const gridTotalWidth = this.gridCols * this.cellWidth;
    const gridTotalHeight = this.gridRows * this.cellHeight;

    this.container.x = Math.floor((screenWidth - gridTotalWidth) / 2);
    this.container.y = Math.floor((screenHeight - gridTotalHeight) / 2);

    // Redraw entire grid on resize
    this.markAllDirty();
  }

  private markAllDirty(): void {
    for (let x = 0; x < this.gridCols; x++) {
      for (let y = 0; y < this.gridRows; y++) {
        this.cells[x][y].isDirty = true;
      }
    }
  }

  private handlePointerDown(event: any): void {
    const localPos = this.container.toLocal(event.global);
    const cellX = Math.floor(localPos.x / this.cellWidth);
    const cellY = Math.floor(localPos.y / this.cellHeight);

    if (cellX >= 0 && cellX < this.gridCols && cellY >= 0 && cellY < this.gridRows) {
      const cell = this.cells[cellX][cellY];
      eventBus.emit('SelectTower', { towerId: cell.occupant || null });
      
      // Let external manager handle building or selection
      this.cellClicked(cell);
    }
  }

  private cellClicked(cell: LogicalCell): void {
    // Phase 0: Toggle block or build simple tower
    if (cell.type === 'EMPTY') {
      cell.type = 'BLOCKED';
      cell.occupant = `tower_${cell.x}_${cell.y}`;
      cell.isDirty = true;
      eventBus.emit('GridAlterado', { x: cell.x, y: cell.y });
    } else if (cell.type === 'BLOCKED') {
      cell.type = 'EMPTY';
      cell.occupant = undefined;
      cell.isDirty = true;
      eventBus.emit('GridAlterado', { x: cell.x, y: cell.y });
    }
  }

  private renderDirtyCells(): void {
    let hasDrawn = false;

    for (let x = 0; x < this.gridCols; x++) {
      for (let y = 0; y < this.gridRows; y++) {
        const cell = this.cells[x][y];
        if (cell.isDirty) {
          this.drawCell(cell);
          cell.isDirty = false;
          hasDrawn = true;
        }
      }
    }

    if (hasDrawn) {
      // Re-generate the geometry bounds
    }
  }

  private drawCell(cell: LogicalCell): void {
    const px = cell.x * this.cellWidth;
    const py = cell.y * this.cellHeight;

    // Clear previous cell slot geometry
    this.gridGraphics.rect(px, py, this.cellWidth, this.cellHeight);
    
    // Select fill color based on type and occupant
    let fillColor = 0x0a0a0f;
    let strokeColor = 0x1d1e2a;
    let strokeWidth = 1;

    if (cell.type === 'RESOURCE') {
      fillColor = 0x112233;
      strokeColor = 0x3b82f6; // Mana blue veins glow
    } else if (cell.type === 'BLOCKED') {
      if (cell.occupant) {
        fillColor = 0x1e1530; // Tower base
        strokeColor = 0x8b5cf6; // Purple glow border
        strokeWidth = 2;
      } else {
        fillColor = 0x221111; // Natural obstacle
        strokeColor = 0xef4444; // Warning dark red
      }
    }

    this.gridGraphics.fill({ color: fillColor });
    this.gridGraphics.stroke({ color: strokeColor, width: strokeWidth });

    // Draw coordinate label or small symbol inside if it is a vein or tower
    if (cell.type === 'RESOURCE') {
      this.gridGraphics.circle(px + this.cellWidth / 2, py + this.cellHeight / 2, 6);
      this.gridGraphics.fill({ color: 0x3b82f6 });
    } else if (cell.occupant) {
      this.gridGraphics.rect(px + 8, py + 8, this.cellWidth - 16, this.cellHeight - 16);
      this.gridGraphics.fill({ color: 0xa78bfa });
    }
  }

  getCols(): number { return this.gridCols; }
  getRows(): number { return this.gridRows; }
  getCell(x: number, y: number): LogicalCell | null {
    if (x >= 0 && x < this.gridCols && y >= 0 && y < this.gridRows) {
      return this.cells[x][y];
    }
    return null;
  }
}
