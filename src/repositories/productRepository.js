const Product = require("../models/productModel");

exports.create = (data) => Product.create(data);
exports.findAll = () => Product.find();
exports.findById = (id) => Product.findById(id);
exports.update = (id, data) => Product.findByIdAndUpdate(id, data);
exports.delete = (id) => Product.findByIdAndDelete(id);