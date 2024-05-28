import { Cache, Console, Effect } from "effect";

const myCache = Cache.make({
  capacity: globalThis.Number.MAX_SAFE_INTEGER,
  timeToLive: globalThis.Infinity,
  lookup: (key: number) => Effect.sleep(2000).pipe(Effect.andThen(key * 10)),
});

const main = myCache.pipe(
  Effect.flatMap((cache) =>
    Effect.gen(function* () {
      const time = Date.now();
      const value = yield* cache.get(10);
      yield* Console.log("Time:", Date.now() - time, "ms");
      return value;
    }).pipe(Effect.repeat({ times: 10 }))
  )
);

Effect.runPromise(main);
