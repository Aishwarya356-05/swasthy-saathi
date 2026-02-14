export const NORMAL_RANGES = {
  hemoglobin: {
    male: { min: 13.5, max: 17.5, unit: 'g/dL' },
    female: { min: 12.0, max: 15.5, unit: 'g/dL' },
    child: { min: 11.0, max: 14.5, unit: 'g/dL' }
  },
  glucose: {
    fasting: { min: 70, max: 99, unit: 'mg/dL' },
    random: { min: 70, max: 140, unit: 'mg/dL' },
    hba1c: { min: 4, max: 5.6, unit: '%' }
  },
  wbc: {
    adult: { min: 4500, max: 11000, unit: '/μL' },
    child: { min: 5000, max: 15000, unit: '/μL' }
  },
  platelets: {
    adult: { min: 150000, max: 450000, unit: '/μL' }
  },
  cholesterol: {
    total: { min: 125, max: 200, unit: 'mg/dL' },
    hdl: { min: 40, max: 60, unit: 'mg/dL' },
    ldl: { min: 0, max: 100, unit: 'mg/dL' },
    triglycerides: { min: 0, max: 150, unit: 'mg/dL' }
  },
  bloodPressure: {
    systolic: { min: 90, max: 120, unit: 'mmHg' },
    diastolic: { min: 60, max: 80, unit: 'mmHg' }
  },
  vitaminD: {
    adult: { min: 30, max: 100, unit: 'ng/mL' }
  },
  vitaminB12: {
    adult: { min: 200, max: 900, unit: 'pg/mL' }
  }
};

export const getNormalRange = (test, gender = 'female', age = 30) => {
  const ranges = NORMAL_RANGES[test.toLowerCase()];
  if (!ranges) return null;
  
  if (ranges[gender]) return ranges[gender];
  if (ranges.adult) return ranges.adult;
  return ranges;
};

export const isWithinRange = (value, test, gender = 'female') => {
  const range = getNormalRange(test, gender);
  if (!range) return true;
  
  return value >= range.min && value <= range.max;
};
