function calculateDepreciation(cost, salvageValue, duration) {

    const yearlyDepreciation =
        (cost - salvageValue) / duration;

    let bookValue = cost;

    const schedule = [];

    for (let year = 1; year <= duration; year++) {

        bookValue -= yearlyDepreciation;

        schedule.push({
            year,
            depreciation: Number(yearlyDepreciation.toFixed(2)),
            bookValue: Number(bookValue.toFixed(2))
        });

    }

    return {
        cost,
        salvageValue,
        duration,
        yearlyDepreciation: Number(yearlyDepreciation.toFixed(2)),
        schedule
    };

}

module.exports = calculateDepreciation;