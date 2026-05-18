export interface IPoolable {
  reset(): void;      // Chamado ao retornar ao pool para limpar estado lógico
  desativar(): void;  // Chamado ao recolher ou desativar o objeto
  estaAtivo(): boolean;
  setAtivo(ativo: boolean): void;
}

export class ObjectPool<T extends IPoolable> {
  private pool: T[] = [];
  private ativos: T[] = [];
  private factory: () => T;
  private maxLimiteAlerta: number;

  constructor(factory: () => T, tamanhoInicial: number = 50) {
    this.factory = factory;
    this.maxLimiteAlerta = tamanhoInicial;

    // Pré-aloca os elementos na inicialização
    for (let i = 0; i < tamanhoInicial; i++) {
      const item = this.factory();
      item.setAtivo(false);
      this.pool.push(item);
    }
    console.log(`[ObjectPool] Pré-alocado ${tamanhoInicial} instâncias.`);
  }

  // Obtém um elemento do pool
  obter(): T {
    let item: T;

    if (this.pool.length > 0) {
      item = this.pool.pop()!;
    } else {
      // Estouro controlado de limite: instancia sob demanda e avisa no console
      item = this.factory();
      console.warn(`[ObjectPool] Alerta: Limite pré-alocado estourado (${this.maxLimiteAlerta} itens)! Criando nova instância dinâmica.`);
    }

    item.setAtivo(true);
    this.ativos.push(item);
    return item;
  }

  // Devolve um elemento ao pool e limpa seu estado
  devolver(item: T): void {
    const index = this.ativos.indexOf(item);
    if (index !== -1) {
      this.ativos.splice(index, 1);
    }

    item.setAtivo(false);
    item.reset();
    
    // Evita duplicatas no pool
    if (!this.pool.includes(item)) {
      this.pool.push(item);
    }
  }

  // Devolve e desativa todos os elementos ativos
  desativarTodos(): void {
    const copiaAtivos = [...this.ativos];
    for (const item of copiaAtivos) {
      item.desativar();
      this.devolver(item);
    }
    this.ativos = [];
    console.log(`[ObjectPool] Todos os elementos ativos foram devolvidos ao pool.`);
  }

  getTamanhoPool(): number {
    return this.pool.length;
  }

  getTamanhoAtivos(): number {
    return this.ativos.length;
  }
}

// ==========================================
// IMPLEMENTAÇÕES DE TESTE / MOCKS DE COMBATE (GDD §12.6.1)
// ==========================================

export class InimigoPoolable implements IPoolable {
  private ativo: boolean = false;
  id: string = '';
  x: number = 0;
  y: number = 0;
  vida: number = 10;
  velocidade: number = 1.0;

  reset(): void {
    this.id = '';
    this.x = 0;
    this.y = 0;
    this.vida = 10;
    this.velocidade = 1.0;
  }

  desativar(): void {
    this.ativo = false;
  }

  estaAtivo(): boolean {
    return this.ativo;
  }

  setAtivo(ativo: boolean): void {
    this.ativo = ativo;
  }
}

export class ProjetilPoolable implements IPoolable {
  private ativo: boolean = false;
  x: number = 0;
  y: number = 0;
  dirX: number = 0;
  dirY: number = 0;
  dano: number = 2;

  reset(): void {
    this.x = 0;
    this.y = 0;
    this.dirX = 0;
    this.dirY = 0;
    this.dano = 2;
  }

  desativar(): void {
    this.ativo = false;
  }

  estaAtivo(): boolean {
    return this.ativo;
  }

  setAtivo(ativo: boolean): void {
    this.ativo = ativo;
  }
}

export class ParticulaPoolable implements IPoolable {
  private ativo: boolean = false;
  x: number = 0;
  y: number = 0;
  vidaRestante: number = 1.0;

  reset(): void {
    this.x = 0;
    this.y = 0;
    this.vidaRestante = 1.0;
  }

  desativar(): void {
    this.ativo = false;
  }

  estaAtivo(): boolean {
    return this.ativo;
  }

  setAtivo(ativo: boolean): void {
    this.ativo = ativo;
  }
}

export class IconePoolable implements IPoolable {
  private ativo: boolean = false;
  x: number = 0;
  y: number = 0;
  mensagem: string = '';

  reset(): void {
    this.x = 0;
    this.y = 0;
    this.mensagem = '';
  }

  desativar(): void {
    this.ativo = false;
  }

  estaAtivo(): boolean {
    return this.ativo;
  }

  setAtivo(ativo: boolean): void {
    this.ativo = ativo;
  }
}
