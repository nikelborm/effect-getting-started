import { Console, Effect, LogLevel, Logger } from "effect";
import * as EmailService from "./EmailService.js";

const program = Effect.gen(function* (_) {
  yield* _(Effect.logInfo("This is running!"));

  const emailService = yield* _(EmailService.EmailService);
  const response = yield* _(emailService.sendEmail("Here we go!"));

  yield* _(Effect.logInfo(`Done: ${response}`));

  return response;
}).pipe(Logger.withMinimumLogLevel(LogLevel.Info));

export const main = program.pipe(
  Effect.catchAll(() => Console.error("Some error!"))
);
