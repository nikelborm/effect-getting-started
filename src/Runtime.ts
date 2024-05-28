import { ManagedRuntime } from "effect";
import * as EmailService from "./EmailService.js";

const appLayer = EmailService.EmailService.Live;
export const CustomRuntime = ManagedRuntime.make(appLayer);
