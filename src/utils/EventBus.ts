import type { EstadoJogo } from '../logic/GameStateManager';

export type EventMap = {
  GridAlterado: { x: number; y: number };
  EntidadeMorreu: { entityId: string };
  ManaStarvationOcorreu: { entityId: string };
  FriendlyFireOcorreu: { shooterId: string; targetId: string };
  GhostHeatOcorreu: { entityId: string };
  SelectTower: { towerId: string | null };
  GameStateAlterado: { anterior: EstadoJogo; atual: EstadoJogo };
  NucleoDanoRecebido: { vidaAtual: number; dano: number };
  RecursosAlterados: { materia: number; ouro: number; mana: number };
};

type Listener<T> = (data: T) => void;

class EventBus {
  private listeners: { [key: string]: any[] } = {};

  on<K extends keyof EventMap>(event: K, listener: Listener<EventMap[K]>): void {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(listener);
  }

  off<K extends keyof EventMap>(event: K, listener: Listener<EventMap[K]>): void {
    if (!this.listeners[event]) return;
    this.listeners[event] = this.listeners[event].filter((l) => l !== listener);
  }

  emit<K extends keyof EventMap>(event: K, data: EventMap[K]): void {
    const eventListeners = this.listeners[event];
    if (eventListeners) {
      eventListeners.forEach((listener) => {
        try {
          listener(data);
        } catch (error) {
          console.error(`Error executing listener for event "${event}":`, error);
        }
      });
    }
  }
}

export const eventBus = new EventBus();
