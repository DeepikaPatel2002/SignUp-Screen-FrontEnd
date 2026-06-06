
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('signup_db', 'root', '987654', {
  host: 'localhost',
  dialect: 'mysql'
});

sequelize.authenticate()
  .then(() => console.log("Database connected successfully"))
  .catch(err => console.error("DB connection failed:", err));

module.exports = sequelize;
