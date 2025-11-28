// Very basic logger; in AWS you’ll send this to CloudWatch
const logger = {
  info: (...args) => console.log('[INFO]', ...args),
  error: (...args) => console.error('[ERROR]', ...args)
};

module.exports = logger;
