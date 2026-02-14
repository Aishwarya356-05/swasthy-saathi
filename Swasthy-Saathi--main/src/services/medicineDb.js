// Mock medicine database
export const medicineDatabase = {
  paracetamol: {
    name: 'Paracetamol',
    generic: 'Acetaminophen',
    uses: ['Fever', 'Headache', 'Body pain', 'Cold'],
    dosage: '500-1000mg every 4-6 hours',
    maxDaily: '4000mg',
    sideEffects: ['Nausea', 'Stomach upset', 'Rare: liver damage with overdose'],
    warnings: ['Avoid alcohol', 'Don\'t exceed daily limit'],
    storage: 'Room temperature, away from moisture'
  },
  amoxicillin: {
    name: 'Amoxicillin',
    generic: 'Amoxicillin',
    uses: ['Bacterial infections', 'Pneumonia', 'Bronchitis', 'Ear infections'],
    dosage: '250-500mg every 8 hours',
    duration: '7-14 days',
    sideEffects: ['Diarrhea', 'Nausea', 'Rash', 'Yeast infections'],
    warnings: ['Complete full course', 'Take with food', 'Allergic reactions possible'],
    storage: 'Refrigerate liquid form'
  },
  ibuprofen: {
    name: 'Ibuprofen',
    generic: 'NSAID',
    uses: ['Pain', 'Inflammation', 'Fever', 'Arthritis'],
    dosage: '200-400mg every 4-6 hours',
    maxDaily: '1200mg',
    sideEffects: ['Stomach pain', 'Heartburn', 'Drowsiness'],
    warnings: ['Take with food', 'Avoid if pregnant', 'Not for asthma patients'],
    storage: 'Room temperature'
  }
};

export const searchMedicine = (query) => {
  const results = [];
  const searchTerm = query.toLowerCase();
  
  Object.keys(medicineDatabase).forEach(key => {
    if (key.includes(searchTerm) || medicineDatabase[key].name.toLowerCase().includes(searchTerm)) {
      results.push(medicineDatabase[key]);
    }
  });
  
  return results;
};

export const getMedicineInfo = (name) => {
  const key = name.toLowerCase().replace(/\s+/g, '');
  return medicineDatabase[key] || null;
};

export default {
  searchMedicine,
  getMedicineInfo
};
