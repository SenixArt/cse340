const flashMiddleware = (req, res, next) => {
  if (!req.session) {
    return next();
  }

  req.flash = (type, message) => {
    if (!req.session.flash) {
      req.session.flash = {};
    }

    if (type && message) {
      if (!req.session.flash[type]) {
        req.session.flash[type] = [];
      }
      req.session.flash[type].push(message);
      return;
    }

    if (type) {
      const messages = req.session.flash[type] || [];
      delete req.session.flash[type];
      return messages;
    }

    const allMessages = req.session.flash;
    req.session.flash = {};
    return allMessages;
  };

  res.locals.flash = () => req.flash();
  next();
};

export default flashMiddleware;
