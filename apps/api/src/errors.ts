export type ErrorStatus = 400 | 403 | 404 | 413 | 429 | 500;

/** The only error text clients ever see. Details stay on the server. */
export const ERROR_MESSAGES: Record<ErrorStatus, string> = {
  400: 'Something in the request was not valid.',
  403: 'We could not confirm you are a person. Please try again.',
  404: 'Not found.',
  413: 'The request was too large.',
  429: 'Too many plans in a short time. Please try again later.',
  500: 'Something went wrong on our side. Please try again.',
};

/** Thrown by routes to send a specific status with its generic message. */
export class HttpError extends Error {
  constructor(readonly status: ErrorStatus) {
    super(ERROR_MESSAGES[status]);
    this.name = 'HttpError';
  }
}

export const errorBody = (status: ErrorStatus, requestId: string) => ({
  error: ERROR_MESSAGES[status],
  requestId,
});
