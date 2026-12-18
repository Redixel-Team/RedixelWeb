import { useEffect, useState } from 'react';
import { z } from 'zod';

const GameManifestSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  tags: z.array(z.string()),
  version: z.string().optional(),
});

export type GameManifest = z.infer<typeof GameManifestSchema>;

/** The engine's examples, rebuilt with every engine release. */
const ENGINE_GAMES: string = '/static/games_manifest.json';

/** Games built in repositories of their own, each deploy adding or updating its entry. */
const EXTERNAL_GAMES: string = '/static/games_external.json';

async function loadGames(url: string): Promise<GameManifest[]> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch '${url}'`);
  }

  const { success, data } = GameManifestSchema.array().safeParse(await res.json());
  if (!success) {
    throw new Error(`Failed to parse '${url}'`);
  }

  return data;
}

/** Every game to show: the engine's in their order, then the external ones. A
 * game in both is the external one, its own repository being the newer build. */
function mergeGames(engine: GameManifest[], external: GameManifest[]): GameManifest[] {
  const byId: Map<string, GameManifest> = new Map(external.map((game: GameManifest) => [game.id, game]));
  const merged: GameManifest[] = engine.map((game: GameManifest) => byId.get(game.id) ?? game);
  const shown: Set<string> = new Set(merged.map((game: GameManifest) => game.id));
  return [...merged, ...external.filter((game: GameManifest) => !shown.has(game.id))];
}

export function useGamesManifest() {
  const [games, setGames] = useState<GameManifest[]>([]);

  useEffect(() => {
    (async () => {
      const [engine, external]: [GameManifest[], GameManifest[]] = await Promise.all([
        loadGames(ENGINE_GAMES).catch((err: unknown) => {
          console.error(err);
          return [];
        }),
        loadGames(EXTERNAL_GAMES).catch((err: unknown) => {
          console.warn(err);
          return [];
        }),
      ]);
      setGames(mergeGames(engine, external));
    })();
  }, []);

  return games;
}
