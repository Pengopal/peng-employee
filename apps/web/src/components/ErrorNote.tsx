import { ApiError } from '@/api/client.ts';
import { Alert } from '@/components/ui/alert.tsx';
import { Button } from '@/components/ui/button.tsx';
import { en } from '@/copy/en.ts';

/** What to tell the person about a failed call, and whether a plain retry can help. */
export function describeError(err: unknown): {
  message: string;
  retry: boolean;
  requestId: string | null;
} {
  const status = err instanceof ApiError ? err.status : -1;
  const requestId = err instanceof ApiError ? err.requestId : null;
  if (status === 429) return { message: en.errors.tooMany, retry: false, requestId: null };
  if (status === 403) return { message: en.errors.notPerson, retry: false, requestId: null };
  if (status === 0) return { message: en.errors.network, retry: true, requestId: null };
  return { message: en.errors.generic, retry: true, requestId };
}

export function ErrorNote({ error, onRetry }: { error: unknown; onRetry?: () => void }) {
  const { message, retry, requestId } = describeError(error);
  return (
    <Alert variant="destructive" className="gap-1.5 px-3 py-2.5">
      <p>{message}</p>
      {retry && requestId && (
        <p className="text-xs text-muted-foreground">
          {en.errors.reference}: {requestId}
        </p>
      )}
      {retry && onRetry && (
        <Button type="button" variant="outline" size="sm" className="mt-1 w-fit" onClick={onRetry}>
          {en.errors.tryAgain}
        </Button>
      )}
    </Alert>
  );
}
