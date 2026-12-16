// Unified Animation & Scoped Timer Manager (Chapter 12.2)
// Ensures every screen cleanly clears timers & animation callbacks on exit.

interface ManagedTask {
  id: string;
  scope: string;
  cancel: () => void;
  skip?: () => void;
}

class AnimationManagerImpl {
  private tasks = new Map<string, ManagedTask>();
  private seq = 0;

  public scheduleTimeout(scope: string, fn: () => void, ms: number): string {
    const id = `t_${++this.seq}`;
    const handle = window.setTimeout(() => {
      this.tasks.delete(id);
      fn();
    }, ms);
    this.tasks.set(id, {
      id,
      scope,
      cancel: () => window.clearTimeout(handle),
      skip: () => {
        window.clearTimeout(handle);
        this.tasks.delete(id);
        fn();
      },
    });
    return id;
  }

  public skipScope(scope: string) {
    const matching = Array.from(this.tasks.values()).filter((t) => t.scope === scope);
    matching.forEach((t) => t.skip?.());
  }

  public clearScope(scope: string) {
    for (const [id, task] of this.tasks.entries()) {
      if (task.scope === scope) {
        task.cancel();
        this.tasks.delete(id);
      }
    }
  }

  public clearAll() {
    this.tasks.forEach((t) => t.cancel());
    this.tasks.clear();
  }
}

export const AnimationManager = new AnimationManagerImpl();
