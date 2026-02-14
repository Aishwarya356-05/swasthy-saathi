import { NORMAL_RANGES, getNormalRange, isWithinRange } from '../utils/normalRanges';

export const analyzeReport = (reportData) => {
    // Simulated report analysis
    const results = [];

    if (reportData && reportData.tests) {
        reportData.tests.forEach(test => {
            const normalRange = getNormalRange(test.name);
            let status = 'normal';

            if (normalRange && test.numericValue) {
                if (!isWithinRange(test.numericValue, test.name)) {
                    const deviation = Math.abs(test.numericValue - normalRange.max) / normalRange.max;
                    status = deviation > 0.2 ? 'abnormal' : 'borderline';
                }
            }

            results.push({
                ...test,
                status,
                normalRange: normalRange
                    ? `${normalRange.min}-${normalRange.max} ${normalRange.unit || ''}`
                    : 'N/A'
            });
        });
    }

    return results;
};

export const getExplanation = (testName, value, status) => {
    const explanations = {
        hemoglobin: {
            abnormal: `Your hemoglobin (${value}) is outside the normal range. This may indicate anemia or other conditions. Common symptoms include fatigue and weakness. Please consult your doctor.`,
            borderline: `Your hemoglobin (${value}) is slightly off. Monitor your diet — include iron-rich foods like spinach and lentils.`,
            normal: `Your hemoglobin (${value}) is normal. Great job maintaining a healthy diet!`
        },
        glucose: {
            abnormal: `Your blood sugar (${value}) is concerning. This may indicate diabetes or prediabetes. Please see your doctor for proper diagnosis.`,
            borderline: `Your blood sugar (${value}) is slightly elevated. Consider reducing sugar intake and exercising regularly.`,
            normal: `Your blood sugar (${value}) is within normal range. Keep up the healthy lifestyle!`
        }
    };

    const key = testName.toLowerCase().replace(/\s+/g, '');
    if (explanations[key] && explanations[key][status]) {
        return explanations[key][status];
    }

    return status === 'normal'
        ? `Your ${testName} (${value}) is within normal range.`
        : `Your ${testName} (${value}) is ${status}. Please consult your doctor for proper evaluation.`;
};

export const compareWithHistory = (currentTests, historicalTests) => {
    const trends = [];

    currentTests.forEach(current => {
        const historical = historicalTests.find(h => h.name === current.name);
        if (historical) {
            const change = current.numericValue - historical.numericValue;
            trends.push({
                name: current.name,
                current: current.numericValue,
                previous: historical.numericValue,
                change,
                trend: change > 0 ? 'increasing' : change < 0 ? 'decreasing' : 'stable'
            });
        }
    });

    return trends;
};

export default {
    analyzeReport,
    getExplanation,
    compareWithHistory
};
