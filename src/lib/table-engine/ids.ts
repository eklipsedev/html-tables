let deterministicCounter = 0;
let deterministic = false;

export function createId(prefix: string): string {
  if (deterministic) {
    deterministicCounter += 1;
    return `${prefix}_${deterministicCounter}`;
  }

  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}_${crypto.randomUUID()}`;
  }

  return `${prefix}_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
}

export function withDeterministicIds<T>(factory: () => T): T {
  const previous = deterministic;
  const previousCount = deterministicCounter;
  deterministic = true;
  deterministicCounter = 0;
  try {
    return factory();
  } finally {
    deterministic = previous;
    deterministicCounter = previousCount;
  }
}
