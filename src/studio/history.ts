/* Annuler / Rétablir : 20 niveaux d'états (les sons sont partagés, pas copiés). */

export function createHistory<T>(limit = 20) {
  let past: T[] = [];
  let future: T[] = [];
  return {
    /** À appeler AVANT une modification, avec l'état courant. */
    push(before: T) {
      past.push(before);
      if (past.length > limit) past.shift();
      future = [];
    },
    undo(current: T): T | null {
      const previous = past.pop();
      if (previous === undefined) return null;
      future.push(current);
      return previous;
    },
    redo(current: T): T | null {
      const next = future.pop();
      if (next === undefined) return null;
      past.push(current);
      return next;
    },
    clear() {
      past = [];
      future = [];
    },
    canUndo: () => past.length > 0,
    canRedo: () => future.length > 0,
  };
}
