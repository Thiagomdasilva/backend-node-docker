const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("app_db", "root", "root", {
  host: "mysql",
  dialect: "mysql"
});

module.exports = sequelize;