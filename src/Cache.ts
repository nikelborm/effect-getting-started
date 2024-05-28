import { Cache, Console, Context, Effect, Layer } from "effect";

const make = Cache.make({
  capacity: globalThis.Number.MAX_SAFE_INTEGER,
  timeToLive: globalThis.Infinity,
  lookup: (key: number) => Effect.sleep(2000).pipe(Effect.andThen(key * 10)),
});

export class CacheApi extends Context.Tag("CacheApi")<
  CacheApi,
  Effect.Effect.Success<typeof make>
>() {
  static readonly Live = Layer.effect(this, make);
}

const main = CacheApi.pipe(
  Effect.flatMap((cache) =>
    Effect.gen(function* () {
      const time = Date.now();
      const value = yield* cache.get(10);
      yield* Console.log("Time:", Date.now() - time, "ms");
      return value;
    }).pipe(Effect.repeat({ times: 10 }))
  ),
  Effect.provide(CacheApi.Live)
);

Effect.runPromise(main);
