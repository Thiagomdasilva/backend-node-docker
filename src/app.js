const express = require("express");
const cors = require("cors");

const sequelize = require("./config/mysql");
const connectMongo = require("./config/mongo");

const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/users", userRoutes);
app.use("/products", productRoutes);

const start = async () => {
  await sequelize.sync(); // cria tabelas MySQL
  await connectMongo();   // conecta Mongo

  app.listen(3000, () => console.log("Servidor rodando"));
};

start();