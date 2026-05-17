import './style.css';
import { GridRenderer } from './graphics/Renderer';
import { UIManager } from './ui/UIManager';

async function bootstrap() {
  const gameContainer = document.getElementById('game-container');
  const uiContainer = document.getElementById('ui-container');

  if (!gameContainer || !uiContainer) {
    console.error('Failed to locate target container elements on DOM.');
    return;
  }

  // 1. Initialize Grid Renderer (PixiJS Layer)
  const renderer = new GridRenderer();
  await renderer.init(gameContainer);

  // 2. Initialize UI Manager (Tailwind Overlay Layer)
  const uiManager = new UIManager();
  uiManager.init(uiContainer);

  console.log('Arcane Firewall Phase 0 bootstrapped successfully.');
}

window.addEventListener('DOMContentLoaded', () => {
  bootstrap().catch((err) => {
    console.error('Bootstrap failure:', err);
  });
});
