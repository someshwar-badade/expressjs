const { Sequelize } = require('sequelize');

console.log("DB Config:", {
  name: process.env.EXPRESS_DB_NAME,
  user: process.env.EXPRESS_DB_USER,
  pass: process.env.EXPRESS_DB_PASS,
  host: process.env.EXPRESS_DB_HOST,
});
const sequelize = new Sequelize(
  process.env.EXPRESS_DB_NAME,
  process.env.EXPRESS_DB_USER,
  String(process.env.EXPRESS_DB_PASS),
  {
    host: process.env.EXPRESS_DB_HOST,
    dialect: 'postgres',
    logging: false,
  }
);

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("PostgreSQL Connected");
  } catch (error) {
    console.error("DB Error:", error);
  }
};

module.exports = { sequelize, connectDB };