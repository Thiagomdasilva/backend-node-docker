const mongoose = require("mongoose");

const connectMongo = async () => {
  await mongoose.connect("mongodb://mongo:27017/app_mongo");
  console.log("Mongo conectado");
};

module.exports = connectMongo;