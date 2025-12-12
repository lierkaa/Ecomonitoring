const mongoose = require('mongoose');

const waterSchema = new mongoose.Schema({
  region: String,
  ph: Number,
  hardness: Number,
  contaminated: Boolean
});

module.exports = mongoose.model('Water', waterSchema);
