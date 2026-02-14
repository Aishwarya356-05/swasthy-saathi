export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
};

export const formatTime = (time) => {
  return new Date(time).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const calculateBMI = (weight, height) => {
  const heightInMeters = height / 100;
  return (weight / (heightInMeters * heightInMeters)).toFixed(1);
};

export const getEmergencyStatus = (text) => {
  const keywords = ['chest pain', 'suicide', 'heart attack', 'emergency', 'ambulance'];
  return keywords.some(keyword => text.toLowerCase().includes(keyword));
};
