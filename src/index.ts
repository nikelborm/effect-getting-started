import { main } from "./Core.js";
import { CustomRuntime } from "./Runtime.js";

CustomRuntime.runPromise(main)
  .then(console.log)
  .catch((defect) => {
    console.error(defect);
    process.exit(1);
  });
