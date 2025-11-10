const User = require("../models/user.model");
const {
  hashPassword,
  passwordValidator,
} = require("../utilities/password.util");
const logger = require("../utilities/logger.util");

/**
 * Creates a new user with the provided information.
 * @param {Object} req.body - JSON object containing firstName, lastName, email, and password.
 * @returns {Promise<Object>} - JSON object containing the newly created user and a success message.
 * @throws {Error} - If the password is invalid, or if there is a database error.
 */
const createUser = async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    logger.info("Validating password...");
    await passwordValidator(password);

    logger.info("Hashing password...");
    const hash = await hashPassword(password);

    const user = {
      name: {
        first: firstName,
        last: lastName,
      },
      email: email,
      hash: hash,
      createdAt: Date.now(),
    };

    logger.info("Creating user...");
    const newUser = await User(user).save();
    logger.info("User was created successfully");

    res
      .status(200)
      .json({ user: newUser, message: "User was created successfully" });
  } catch (error) {
    logger.error(error);
    logger.error(error.message);
    res.status(400).json({ message: error.message });
  }
};

/**
 * Retrieves a user by id.
 *
 * @param {Object} req - the request object containing the user id.
 * @param {Object} res - the response object to send the response back to the client.
 * @returns {Object} - a JSON object containing the user's details.
 * @throws {Error} - an error message if something went wrong while retrieving the user.
 */
const getUser = async (req, res) => {
  try {
    const userId = req.params.id;

    logger.info("Getting user...");
    const user = await User.findById(userId);

    logger.info("user successfully fetched");
    res.status(200).json({
      user: {
        id: user._id,
        email: user.email,
        firstName: user.name.first,
        lastName: user.name.last,
      },
    });
  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ message: error.message });
  }
};

/**
 * Updates a user's first name and last name.
 * @param {Object} req.body - must contain the user's id, first name and last name.
 * @returns {Object} - a JSON object containing a success message and the updated user's details.
 * @throws {Error} - an error message if something went wrong while updating the user.
 */
const updateUser = async (req, res) => {
  try {
    const { id, firstName, lastName } = req.body;

    const user = await User.findById(id);

    logger.info("Updating user...");
    const result = await User.findByIdAndUpdate(id, {
      name: {
        first: firstName ? firstName : user.name.first,
        last: lastName ? lastName : user.name.last,
      },
      updatedAt: Date.now(),
    });

    logger.info("Successfully updated user");
    res.status(200).json({
      message: "User was updated successfully",
      user: {
        id: result._id,
        email: result.email,
        firstName: result.name.first,
        lastName: result.name.last,
        updatedAt: result.updatedAt,
      },
    });
  } catch (error) {
    logger.error("Something went wrong while updating the user");
    res.status(400).json({ message: error.message });
  }
};

/**
 * Deletes a user from the database.
 * @param {Object} req.body - must contain a valid user id.
 * @returns {Object} - a JSON object containing a success message and the deleted user's details.
 * @throws {Error} - an error message if something went wrong while deleting the user.
 */
const deleteUser = async (req, res) => {
  try {
    const { id } = req.body;

    logger.info("Deleting user...");
    const result = await User.findByIdAndDelete(id);

    logger.info("Successfully deleted user");
    res.status(200).json({
      message: "User was deleted successfully",
      user: {
        id: result._id,
        email: result.email,
        firstName: result.name.first,
        lastName: result.name.last,
      },
    });
  } catch (error) {
    logger.error("Something went wrong while deleting the user");
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  createUser,
  getUser,
  updateUser,
  deleteUser,
};
