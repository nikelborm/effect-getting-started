import * as Schema from "@effect/schema/Schema";

export class Quote extends Schema.Class<Quote>("Quote")({
  anime: Schema.String,
  character: Schema.String,
  quote: Schema.String,
}) {}
