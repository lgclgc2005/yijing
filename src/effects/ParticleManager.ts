// Unified Particle Event Bus & Config (Chapter 12.1)

export type ParticleBurstKind =
  | 'correct'
  | 'unlock'
  | 'levelup'
  | 'coins'
  | 'crystal_shatter'
  | 'achievement'
  | 'favorite';

export interface ParticleBurstEvent {
  kind: ParticleBurstKind;
  x?: number; // normalized 0..1
  y?: number; // normalized 0..1
}

type Listener = (ev: ParticleBurstEvent) => void;

class ParticleManagerImpl {
  private listeners = new Set<Listener>();

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  public emit(kind: ParticleBurstKind, x = 0.5, y = 0.45) {
    this.listeners.forEach((fn) => fn({ kind, x, y }));
  }
}

export const ParticleManager = new ParticleManagerImpl();
