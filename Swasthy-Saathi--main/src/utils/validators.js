export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePhone = (phone) => {
  const re = /^[0-9]{10}$/;
  return re.test(phone);
};

export const validateMedicineDosage = (dosage) => {
  const re = /^[0-9]+\s*(mg|ml|g|mcg|tablet|capsule)s?$/i;
  return re.test(dosage);
};
