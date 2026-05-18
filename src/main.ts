import './style.css';
import { GridRenderer } from './graphics/Renderer';
import { UIManager } from './ui/UIManager';
import { GridManager } from './logic/GridManager';
import { MapGenerator } from './logic/MapGenerator';
import { GameLoop } from './logic/GameLoop';
import { GameStateManager, EstadoJogo } from './logic/GameStateManager';
import { eventBus } from './utils/EventBus';

async function bootstrap() {
  const gameContainer = document.getElementById('game-container');
  const uiContainer = document.getElementById('ui-container');

  if (!gameContainer || !uiContainer) {
    console.error('Failed to locate target container elements on DOM.');
    return;
  }

  // 1. Captura semente determinística da URL ou sorteia uma se vazia
  const urlParams = new URLSearchParams(window.location.search);
  const seedParam = urlParams.get('seed');
  const seed = seedParam !== null ? seedParam : Math.floor(Math.random() * 1000000).toString();
  
  console.log(`[Bootstrap] Semente ativa do mapa: "${seed}"`);

  // 2. Inicializa o Grid Lógico
  const gridManager = new GridManager(20, 15);

  // 3. Executa a Geração Procedural do Mapa (Passos 1 a 6)
  const mapGenerator = new MapGenerator(20, 15);
  mapGenerator.gerar(gridManager, seed);

  // 4. Inicializa o Grid Renderer (Camada Visual PixiJS) acoplando a lógica
  const renderer = new GridRenderer();
  await renderer.init(gameContainer, gridManager);

  // 5. Inicializa o UI Manager (HUD DOM Overlay)
  const uiManager = UIManager.getInstance();
  uiManager.init(uiContainer, gridManager);

  // 6. Configura e Inicia o Loop Principal com Passo Fixo (Fixed Timestep)
  const loop = GameLoop.getInstance();
  const stateManager = GameStateManager.getInstance();

  loop.configurar(
    20, // 20ms por tick lógico (50Hz)
    (passoSegundos) => {
      // EXECUÇÃO DE LÓGICA PURA (Independente de FPS)
      
      // Regeneração passiva de mana lenta durante combate
      if (stateManager.getEstadoAtual() === EstadoJogo.FASE_COMBATE) {
        stateManager.adicionarRecursos(0, 0, passoSegundos * 4); // regenera ~4 mana por segundo
        
        // Simulação aleatória de eventos lúdicos lógicos (limiar de 0.5% por tick)
        if (Math.random() < 0.005) {
          const events = [
            () => eventBus.emit('GhostHeatOcorreu', { entityId: 'Baluarte_4_4' }),
            () => eventBus.emit('FriendlyFireOcorreu', { shooterId: 'Baluarte_12_5', targetId: 'Muro_12_4' }),
          ];
          events[Math.floor(Math.random() * events.length)]();
        }
      }
    },
    (_alpha) => {
      // EXECUÇÃO VISUAL DE RENDER (Acompanha a taxa de atualização de tela)
      
      // Atualiza valores do HUD (como o relógio contínuo e status de recursos)
      uiManager.updateHUDValues();

      // Renderiza as células do PixiJS se houver dirty flags lógicas
      renderer.renderGridIfNeeded();
    }
  );

  loop.start();

  console.log(`[Bootstrap] Arcane Firewall Phase 1 bootstrapped successfully. Seed: ${seed}`);
}

window.addEventListener('DOMContentLoaded', () => {
  bootstrap().catch((err) => {
    console.error('Bootstrap failure:', err);
  });
});
