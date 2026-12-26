import { createSafeActionClient } from "next-safe-action";
import { z } from "zod";
import * as Sentry from "@sentry/nextjs";
import { NeonDbError } from "@neondatabase/serverless";

export const actionClient = createSafeActionClient({
  defineMetadataSchema: () =>
    z.object({
      actionName: z.string(),
    }),
  handleServerError: (err, { clientInput, metadata }) => {
    if (err.constructor.name === "NeonDbError") {
      const { code, detail } = err as NeonDbError;
      if (code === "23505") return "Unique entry required. " + detail;
    }

    Sentry.captureException(err, (scope) => {
      scope.clear();
      scope.setContext("serverError", { message: err.message });
      scope.setContext("metadata", { actionName: metadata.actionName });
      scope.setContext("clientInput", { clientInput });
      return scope;
    });

    if (err.constructor.name === "NeonDbError")
      return "Database error: Your data didn't save";
    return err.message;
  },
});
