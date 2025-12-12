const { Schema, model } = require('mongoose');

const waterMixingCaseSchema = new Schema(
  {
    river: { type: String, required: true, trim: true },
    Qr: { type: Number, required: true, min: 0 },   // витрата річки, м3/с
    Qd: { type: Number, required: true, min: 0 },   // витрата стоку, м3/с
    Cbg: { type: Number, required: true, min: 0 },  // фонове, мг/л
    Cd: { type: Number, required: true, min: 0 },   // в стічних, мг/л
    n: { type: Number, required: true, min: 1 },    // коеф. нерівномірності
    Cmax: { type: Number, required: true },         // результат моделі, мг/л
    limit: { type: Number, default: 1 },            // ГДС/ГДК, для аналізу
    status: {
      type: String,
      enum: ['within_limit', 'exceed_limit'],
      required: true
    },
    comment: { type: String }
  },
  { timestamps: true }
);

waterMixingCaseSchema.index({ river: 1, createdAt: -1 });

module.exports = model('WaterMixingCase', waterMixingCaseSchema);
