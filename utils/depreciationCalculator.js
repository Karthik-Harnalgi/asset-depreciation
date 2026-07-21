function calculateDepreciation(params) {
  const { assetCost, usefulLife, salvageValue, method } = params;

  if (assetCost <= 0 || usefulLife <= 0) {
    throw new Error('Asset cost and useful life must be positive');
  }

  const depreciableAmount = assetCost - salvageValue;

  if (method === 'straight-line') {
    return calculateStraightLine(assetCost, depreciableAmount, usefulLife);
  } else if (method === 'declining-balance') {
    return calculateDecliningBalance(assetCost, usefulLife);
  } else {
    throw new Error('Invalid depreciation method');
  }
}

function calculateStraightLine(assetCost, depreciableAmount, usefulLife) {
  const annualDepreciation = depreciableAmount / usefulLife;
  const schedule = [];

  for (let year = 1; year <= usefulLife; year++) {
    schedule.push({
      year,
      depreciation: annualDepreciation,
      bookValue: assetCost - (annualDepreciation * year)
    });
  }

  return {
    method: 'Straight-Line',
    annualDepreciation,
    schedule
  };
}

function calculateDecliningBalance(assetCost, usefulLife) {
  const rate = 2 / usefulLife;
  const schedule = [];
  let bookValue = assetCost;

  for (let year = 1; year <= usefulLife; year++) {
    const depreciation = bookValue * rate;
    bookValue -= depreciation;
    schedule.push({
      year,
      depreciation,
      bookValue
    });
  }

  return {
    method: 'Declining Balance',
    rate: (rate * 100).toFixed(2) + '%',
    schedule
  };
}

module.exports = { calculateDepreciation };
