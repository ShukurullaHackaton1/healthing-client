export const validatePassword = (password) => {
  const minLength = 6;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);

  const errors = [];

  if (password.length < minLength) {
    errors.push(`Parol kamida ${minLength} ta belgidan iborat bo'lishi kerak`);
  }

  if (!hasUpperCase) {
    errors.push("Parol kamida bitta katta harfni o'z ichiga olishi kerak");
  }

  if (!hasLowerCase) {
    errors.push("Parol kamida bitta kichik harfni o'z ichiga olishi kerak");
  }

  if (!hasNumber) {
    errors.push("Parol kamida bitta raqamni o'z ichiga olishi kerak");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone) => {
  const phoneRegex = /^[\d\s\-\+\(\)]+$/;
  const digitsOnly = phone.replace(/\D/g, "");
  return (
    phoneRegex.test(phone) && digitsOnly.length >= 9 && digitsOnly.length <= 15
  );
};

export const validateAge = (dateOfBirth) => {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  const age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    return age - 1;
  }

  return age;
};

export const validateGlucoseReading = (value) => {
  return value >= 20 && value <= 600;
};

export const validateWeight = (weight) => {
  return weight >= 20 && weight <= 300;
};

export const validateBloodPressure = (systolic, diastolic) => {
  return (
    systolic >= 70 &&
    systolic <= 250 &&
    diastolic >= 40 &&
    diastolic <= 150 &&
    systolic > diastolic
  );
};

export const validateRequired = (value) => {
  if (typeof value === "string") {
    return value.trim().length > 0;
  }
  return value !== null && value !== undefined;
};

export const validateMinLength = (value, minLength) => {
  return value.length >= minLength;
};

export const validateMaxLength = (value, maxLength) => {
  return value.length <= maxLength;
};

export const validateNumberRange = (value, min, max) => {
  const num = parseFloat(value);
  return !isNaN(num) && num >= min && num <= max;
};
