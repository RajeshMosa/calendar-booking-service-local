const User = require("../model/user.model");

// create user
async function createUser(data) {
  return User.create(data);
}

// get user by id
async function getUserById(id) {
  return User.findByPk(id);
}

module.exports = {
  createUser,
  getUserById,
};
