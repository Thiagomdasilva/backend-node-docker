const service = require("../services/productService");

exports.create = async (req, res) => {
  res.json(await service.createProduct(req.body));
};

exports.getAll = async (req, res) => {
  res.json(await service.getProducts());
};

exports.getOne = async (req, res) => {
  res.json(await service.getProduct(req.params.id));
};

exports.update = async (req, res) => {
  res.json(await service.updateProduct(req.params.id, req.body));
};

exports.delete = async (req, res) => {
  res.json(await service.deleteProduct(req.params.id));
};