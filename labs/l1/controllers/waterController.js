const Water = require('../models/Water');

exports.create = async (req, res) => {
  const item = new Water(req.body);
  await item.save();
  res.status(201).json(item);
};

exports.getAll = async (req, res) => {
  const list = await Water.find();
  res.json(list);
};

exports.update = async (req, res) => {
  const result = await Water.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(result);
};

exports.remove = async (req, res) => {
  await Water.findByIdAndDelete(req.params.id);
  res.json({ status: 'removed' });
};
