import React, { createContext, useState, useContext } from 'react';

const MedicineContext = createContext();

export const useMedicine = () => {
  const context = useContext(MedicineContext);
  if (!context) {
    throw new Error('useMedicine must be used within a MedicineProvider');
  }
  return context;
};

export const MedicineProvider = ({ children }) => {
  const [medicines, setMedicines] = useState([]);
  const [reminders, setReminders] = useState([]);

  const addMedicine = (medicine) => {
    setMedicines([...medicines, { ...medicine, id: Date.now() }]);
  };

  const removeMedicine = (id) => {
    setMedicines(medicines.filter(m => m.id !== id));
  };

  const addReminder = (reminder) => {
    setReminders([...reminders, { ...reminder, id: Date.now() }]);
  };

  return (
    <MedicineContext.Provider value={{
      medicines,
      reminders,
      addMedicine,
      removeMedicine,
      addReminder
    }}>
      {children}
    </MedicineContext.Provider>
  );
};
