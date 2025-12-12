function computeWaterMixing(payload) {
  const { Qr, Qd, Cbg, Cd, n, limit = 1 } = payload;

  if (Qr <= 0 || Qd <= 0) {
    throw new Error('Qr і Qd мають бути > 0');
  }
  if (Cbg < 0 || Cd < 0) {
    throw new Error('Концентрації не можуть бути відʼємні');
  }
  if (n <= 0) {
    throw new Error('n має бути > 0');
  }

  // спрощена формула змішування для максимально забрудненого струменя:
  // Cmax = Cbg + (Cd - Cbg) * Qd / (Qr * n + Qd)
  const Cmax =
    Cbg + (Cd - Cbg) * (Qd / (Qr * n + Qd));

  const status = Cmax <= limit ? 'within_limit' : 'exceed_limit';

  let comment;
  if (status === 'within_limit') {
    comment = `Після змішування Cmax = ${Cmax.toFixed(3)} мг/л, що не перевищує норматив ${limit} мг/л.`;
  } else {
    comment = `Після змішування Cmax = ${Cmax.toFixed(3)} мг/л, є перевищення нормативу ${limit} мг/л.`;
  }

  return { Cmax, status, comment, limit };
}

module.exports = { computeWaterMixing };
