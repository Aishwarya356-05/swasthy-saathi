export const EMERGENCY_KEYWORDS = [
  'chest pain',
  'heart attack',
  'suicide',
  'kill myself',
  'dying',
  'can\'t breathe',
  'severe pain',
  'accident',
  'emergency',
  'ambulance',
  'bleeding heavily',
  'unconscious',
  'stroke',
  'seizure'
];

export const URGENT_KEYWORDS = [
  'fever',
  'vomiting',
  'headache',
  'injury',
  'burn'
];

export const isEmergency = (text) => {
  return EMERGENCY_KEYWORDS.some(keyword => 
    text.toLowerCase().includes(keyword.toLowerCase())
  );
};

export const isUrgent = (text) => {
  return URGENT_KEYWORDS.some(keyword => 
    text.toLowerCase().includes(keyword.toLowerCase())
  );
};
