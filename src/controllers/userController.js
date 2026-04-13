const service = require("../services/userService");

exports.create = async (req, res) => {
  res.json(await service.createUser(req.body));
};

exports.getAll = async (req, res) => {
  res.json(await service.getUsers());
};

exports.getOne = async (req, res) => {
  res.json(await service.getUser(req.params.id));
};

exports.update = async (req, res) => {
  await service.updateUser(req.params.id, req.body);
  res.send("Atualizado");
};

exports.delete = async (req, res) => {
  await service.deleteUser(req.params.id);
  res.send("Deletado");
};