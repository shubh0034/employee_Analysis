module.exports = (err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  const message = err.message || 'Server error. Please try again later.';
  res.status(status).json({ message });
};
