export class ApiError extends Error {
  constructor(status, code, message, details) {
    super(message);
    this.status = status;
    this.code = code;
    if (details !== undefined) this.details = details;
  }
}
export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  if (error.type === 'entity.parse.failed') {
    error = new ApiError(400, 'INVALID_JSON', 'Ошибка в формате JSON.');
  } else if (error.type === 'entity.too.large') {
    error = new ApiError(413, 'BODY_TOO_LARGE', 'Размер запроса превышает 16 КиБ.');
  } else if (error.status === 415) {
    error = new ApiError(415, 'UNSUPPORTED_MEDIA_TYPE', 'Неподдерживаемый формат.');
  }
  const invalidUri = error instanceof URIError;
  const known = error instanceof ApiError;
  const status = invalidUri ? 400 : known ? error.status : 500;
  const payload = {
    code: invalidUri ? 'INVALID_ID' : known ? error.code : 'INTERNAL_ERROR',
    message: invalidUri ? 'Некорректное кодирование id.' : known ? error.message : 'Внутренняя ошибка API.',
  };
  if (known && error.details !== undefined) payload.details = error.details;
  res.status(status).json({ error: payload });
}
