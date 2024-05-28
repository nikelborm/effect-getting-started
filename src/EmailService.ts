import { Config, Context, Effect, Layer } from "effect";

const make = {
  /**
   * Send an email with the given `message` as content.
   */
  sendEmail: (message: string) =>
    Effect.gen(function* (_) {
      const from = yield* _(Config.string("SENDER"));
      return `Send "${message}" from "${from}"`;
    }),
};

export class EmailService extends Context.Tag("EmailService")<
  EmailService,
  typeof make
>() {
  static readonly Live = Layer.succeed(this, make).pipe(Layer.orDie);
}
