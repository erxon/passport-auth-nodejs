/**
 * Checks if the user is authenticated.
 * If the user is not authenticated, it returns a 401 status with "Not authenticated" message.
 * If the user is authenticated, it calls the next middleware in the chain.
 * @param {Object} req - Request object.
 * @param {Object} res - Response object.
 * @param {Function} next - Next middleware in the chain.
 */

const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) return next();
  res.status(401).send("You are not authenticated. Please signin first or create an account.");
};


/**
 * Checks if the user is authorized to perform the action.
 * If the user is not authorized, it returns a 401 status with "You are not authorized to perform this action." message.
 * If the user is authorized, it calls the next middleware in the chain.
 * @param {Object} req - Request object.
 * @param {Object} res - Response object.
 * @param {Function} next - Next middleware in the chain.
 */
const isAuthorized = (req, res, next) => {
  const user = req.user;
  const { id } = req.body;

  if (user.id === id) return next();
  res.status(401).send("You are not authorized to perform this action.");
}

module.exports = { isAuthenticated, isAuthorized };
