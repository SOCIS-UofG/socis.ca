import { useState, useTransition } from "react";

/** What every action on the server answers with. */
export interface Result {
  error?: string;
  message?: string;
}

interface ActionState<Input extends unknown[]> {
  run: (...input: Input) => void;
  isBusy: boolean;
  result: Result;
}

const FAILED: Result = { error: "That didn't work. Try again in a minute." };

/** Next.js moves you to another page by throwing one of these. */
function isRedirect(error: unknown): boolean {
  const digest = (error as { digest?: unknown } | null)?.digest;

  return typeof digest === "string" && digest.startsWith("NEXT_REDIRECT");
}

/** Runs an action on the server and keeps track of how it went. */
export function useAction<Input extends unknown[]>(
  action: (...input: Input) => Promise<Result | void>,
): ActionState<Input> {
  const [isBusy, startTransition] = useTransition();
  const [result, setResult] = useState<Result>({});

  const run = (...input: Input): void => {
    setResult({});
    startTransition(async () => {
      try {
        const answer = await action(...input);

        startTransition(() => setResult(answer ?? {}));
      } catch (error) {
        if (isRedirect(error)) {
          throw error;
        }

        startTransition(() => setResult(FAILED));
      }
    });
  };

  return { run, isBusy, result };
}
