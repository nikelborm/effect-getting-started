import { Context, Effect } from "effect";

interface Service {
  print: (message: string) => Effect.Effect<void>;
}

export class TagWithContext extends Context.Tag("TagWithContext")<
  TagWithContext,
  Service
>() {}

/// 👇 `Effect.Effect<void, never, TagWithContext>`
const programWithContext = TagWithContext.pipe(
  Effect.flatMap((service) => service.print("Hello World"))
);

export class TagWithEffect extends Effect.Tag("TagWithEffect")<
  TagWithContext,
  Service
>() {}

/// Call `print` directly without `flatMap`
///
/// 👇 `Effect.Effect<void, never, TagWithContext>`
const programWithEffect = TagWithEffect.print("Hello World");
