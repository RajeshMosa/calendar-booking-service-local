const userService = require("../service/user.service");

// POST /users
async function createUser(req, res) {
  try {
    const { name, email } = req.body;

    // simple validation
    if (!name || !email) {
      return res.status(400).json({ message: "Name and email are required" });
    }

    const user = await userService.createUser({ name, email });
    return res.status(201).json(user);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

// GET /users/:id
async function getUserById(req, res) {
  try {
    const { id } = req.params;

    const user = await userService.getUserById(id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
}

module.exports = {
  createUser,
  getUserById,
};
