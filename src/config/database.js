const { Sequelize } = require("sequelize");

const dbUrl = process.env.DB_URL || process.env.DATABASE_URL;

const sequelize = new Sequelize(dbUrl, {
  dialect: "postgres",
  logging: false,
});

module.exports = sequelize;
