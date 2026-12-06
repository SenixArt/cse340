const testErrorPage = (req, res, next) => {
  const err = new Error('This is a test error');
  err.status = 500;
  next(err);
};

const handleNotFound = (req, res, next) => {
  const err = new Error('Page Not Found');
  err.status = 404;
  next(err);
};

const handleServerError = (err, req, res, next) => {
  const status = err.status || 500;
  console.error(`Error ${status}:`, err.message);

  if (status === 404) {
    return res.status(404).render('errors/404', {
      title: 'Page Not Found',
      message: err.message || 'The page you requested could not be found.',
    });
  }

  return res.status(500).render('errors/500', {
    title: 'Server Error',
    message: 'Something went wrong on our end. Please try again later.',
    error: process.env.NODE_ENV === 'development' ? err : null,
  });
};

export { testErrorPage, handleNotFound, handleServerError };
