/*
*************************************
For password encryptions using Bcrypt
*************************************
*/

const bcrypt = require("bcrypt");
const logger = require("./logger.util");

// Access ENV
require("dotenv").config();

const saltRounds = Number(process.env.SALT_ROUNDS);

/**
 * Hashes a given password using bcrypt
 * @param {string} password - The password to be hashed
 * @returns {string} - The hashed password
 */
const hashPassword = async (password) => {
  try {
    const salt = await bcrypt.genSalt(saltRounds);
    const hashedPassword = await bcrypt.hash(password, salt);
    return hashedPassword;
  } catch (error) {
    logger.error(error);
    throw "Password error: " + error.message;
  }
};

/**
 * Compares a given password with its hashed version using bcrypt
 * @param {string} password - The password to be compared
 * @param {string} hashedPassword - The hashed version of the password
 * @returns {Promise<boolean>} - A promise that resolves to true if the password matches the hashed version, false otherwise
 */
const comparePassword = async (password, hashedPassword) => {
  const isMatch = await bcrypt.compare(password, hashedPassword);
  return isMatch;
};

/**
 * Validates a given password against a regular expression that requires the password to be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character.
 * @param {string} password - The password to be validated
 * @returns {Promise<boolean>} - A promise that resolves to true if the password is valid, or rejects with an error if it is not.
 */
const passwordValidator = (password) => {
  return new Promise((resolve, reject) => {
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    const result = passwordRegex.test(password);

    if (result) {
      resolve(result);
    } else {
      reject(
        new Error(
          "Password error: Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character."
        )
      );
    }
  });
};

module.exports = { hashPassword, comparePassword, passwordValidator };
