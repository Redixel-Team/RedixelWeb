/**
 * What the module of a game built by the engine exports. Builds made before the engine could stop
 * have neither `shutdown` nor `restart`.
 */
type GameModule = {
  default: (options: { module_or_path: string }) => Promise<unknown>;
  shutdown?: () => Promise<unknown>;
  restart?: () => void;
};

/** The modules already loaded, by game: loading one again would only hand back the same instance. */
const loaded = new Map<string, GameModule>();

/** Every start and stop, one after the other, so that no engine starts before the last one stopped. */
let queue: Promise<unknown> = Promise.resolve();

function enqueue<T>(job: () => Promise<T>): Promise<T> {
  const turn: Promise<T> = queue.then(job, job);
  queue = turn.catch(() => undefined);
  return turn;
}

/**
 * Starts the engine of `gameId` once the engine before it has stopped, unless `isWanted` says by then
 * that it no longer should: loaded the first time, at `version` so that a new build is not hidden behind
 * a cached one, and restarted afterwards without being downloaded again.
 */
export function startEngine(
  gameId: string,
  version: string | undefined,
  isWanted: () => boolean,
): Promise<GameModule | null> {
  return enqueue(async () => {
    if (!isWanted()) return null;

    const known: GameModule | undefined = loaded.get(gameId);
    if (known?.restart) {
      known.restart();
      return known;
    }

    const folder: string = gameId.toLowerCase();
    const base: string = `/static/${folder}/${folder}`;
    // A build that cannot restart its engine has to be loaded as a new module each time.
    const query: string = known ? `?t=${Date.now()}` : version ? `?v=${encodeURIComponent(version)}` : '';
    const game: GameModule = await import(/* @vite-ignore */ `${base}.js${query}`);
    await game.default({ module_or_path: `${base}_bg.wasm${query}` });
    loaded.set(gameId, game);
    return game;
  });
}

/** Stops the engine of `game`, the next start waiting until it has. */
export function stopEngine(game: GameModule): Promise<unknown> {
  return enqueue(async () => game.shutdown?.());
}
