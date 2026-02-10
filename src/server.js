const app = require("./app");
const sequelize = require("./config/database");
const User = require("./modules/user/model/user.model");
const Meeting = require("./modules/meeting/model/meeting.model");

User.hasMany(Meeting, { foreignKey: "userId" });
Meeting.belongsTo(User, { foreignKey: "userId" });

const PORT = 3000;

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("Database connected");
     await sequelize.sync();
    console.log("Database synced");

    app.listen(PORT, () => {
      console.log("Server started on port 3000");
    });
  } catch (error) {
    console.error("Database connection failed:", error);
  }
}

startServer();
