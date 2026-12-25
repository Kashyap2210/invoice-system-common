export interface IBadRequestExceptionPayload {
  key: string;
  message: string;
}

/**
 * Browser-safe counterpart of Nest's BadRequestException for shared/common code
 * consumed by both frontend and backend. Carries the same `{ key, message }`
 * payload so callers can inspect either `error.response` or `error.message`.
 */
export class BadRequestException extends Error {
  readonly key: string;
  readonly response: IBadRequestExceptionPayload;

  constructor(payload: IBadRequestExceptionPayload | string) {
    const normalized: IBadRequestExceptionPayload =
      typeof payload === "string"
        ? { key: "badRequest", message: payload }
        : payload;

    super(normalized.message);
    this.name = "BadRequestException";
    this.key = normalized.key;
    this.response = normalized;
    Object.setPrototypeOf(this, BadRequestException.prototype);
  }
}
