// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  const status = err.status || 500;

  if (status >= 500) {
    console.error(err);
  }

  let message = 'Error interno. Inténtalo más tarde.';
  if (err.isPublic) {
    message = err.message;
  } else if (status < 500) {
    message = 'Petición no válida';
  }

  res.status(status).json({ error: message });
}
