export class HttpError extends Error {
  constructor(status, message, details) {
    super(message)
    this.name = 'HttpError'
    this.status = status
    this.details = details
  }
}

export class ValidationError extends HttpError {
  constructor(message = 'Dados inválidos', details) {
    super(400, message, details)
    this.name = 'ValidationError'
  }
}

export class NotFoundError extends HttpError {
  constructor(message = 'Recurso não encontrado') {
    super(404, message)
    this.name = 'NotFoundError'
  }
}

export class ConflictError extends HttpError {
  constructor(message = 'Recurso já existe') {
    super(409, message)
    this.name = 'ConflictError'
  }
}

export class PayloadTooLargeError extends HttpError {
  constructor(message = 'Conteúdo maior que o limite permitido') {
    super(413, message)
    this.name = 'PayloadTooLargeError'
  }
}

export class UnsupportedMediaTypeError extends HttpError {
  constructor(message = 'Tipo de arquivo não suportado') {
    super(415, message)
    this.name = 'UnsupportedMediaTypeError'
  }
}
