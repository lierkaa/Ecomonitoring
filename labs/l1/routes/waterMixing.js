const router = require('express').Router();
const WaterMixingCase = require('../models/WaterMixingCase');
const { computeWaterMixing } = require('../services/computeWaterMixing');

// POST /api/water/mixing/calc – розрахунок + збереження
router.post('/calc', async (req, res) => {
  try {
    const { river, Qr, Qd, Cbg, Cd, n, limit } = req.body;

    if (!river) {
      return res.status(400).json({ success: false, message: 'Поле river є обовʼязковим' });
    }

    const result = computeWaterMixing({ Qr, Qd, Cbg, Cd, n, limit });

    const doc = await WaterMixingCase.create({
      river,
      Qr,
      Qd,
      Cbg,
      Cd,
      n,
      ...result
    });

    res.json({ success: true, data: doc });
  } catch (err) {
    console.error(err);
    res.status(400).json({ success: false, message: err.message });
  }
});

// GET /api/water/mixing/history – останні N розрахунків
router.get('/history', async (req, res) => {
  const limit = parseInt(req.query.limit || '20', 10);

  const items = await WaterMixingCase.find()
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();

  res.json({ success: true, data: items });
});

// GET /api/water/mixing/mock – згенерувати референтні значення
router.get('/mock', (req, res) => {
  // діапазони з методички
  const randomInRange = (min, max) => +(min + Math.random() * (max - min)).toFixed(3);

  const payload = {
    river: 'Річка Демо',
    Qr: randomInRange(10, 200),   // 1–1000, беремо піддіапазон
    Qd: randomInRange(0.1, 2),    // 0.01–5
    Cbg: randomInRange(0, 0.5),   // 0–1
    Cd: randomInRange(0.5, 20),   // 0.1–50
    n: randomInRange(1, 3),       // 1–5
    limit: 1                      // умовний норматив, мг/л
  };

  res.json({ success: true, data: payload });
});

module.exports = router;
