export const SCREENING_TYPES = {
  CARDIOVASCULAR: "cardiovascular",
  DIABETES: "diabetes",
  CERVICAL_CANCER: "cervical_cancer",
  BREAST_CANCER: "breast_cancer",
  TUBERCULOSIS: "tuberculosis",
};

export const SCREENING_LABELS = {
  [SCREENING_TYPES.CARDIOVASCULAR]: "Yurak-qon tomir kasalliklari",
  [SCREENING_TYPES.DIABETES]: "Qandli diabet",
  [SCREENING_TYPES.CERVICAL_CANCER]: "Bachadon bo'yni saratoni",
  [SCREENING_TYPES.BREAST_CANCER]: "Ko'krak bezi saratoni",
  [SCREENING_TYPES.TUBERCULOSIS]: "Sil kasalligi",
};

export const RISK_LEVELS = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
};

export const RISK_COLORS = {
  [RISK_LEVELS.LOW]: "#52c41a",
  [RISK_LEVELS.MEDIUM]: "#faad14",
  [RISK_LEVELS.HIGH]: "#f5222d",
};

export const MEAL_TYPES = {
  BREAKFAST: "breakfast",
  LUNCH: "lunch",
  DINNER: "dinner",
  SNACK: "snack",
};

export const MEAL_LABELS = {
  [MEAL_TYPES.BREAKFAST]: "Nonushta",
  [MEAL_TYPES.LUNCH]: "Tushlik",
  [MEAL_TYPES.DINNER]: "Kechki ovqat",
  [MEAL_TYPES.SNACK]: "Gazak",
};

export const GLUCOSE_MEAL_TYPES = {
  BEFORE_BREAKFAST: "before_breakfast",
  AFTER_BREAKFAST: "after_breakfast",
  BEFORE_LUNCH: "before_lunch",
  AFTER_LUNCH: "after_lunch",
  BEFORE_DINNER: "before_dinner",
  AFTER_DINNER: "after_dinner",
  BEDTIME: "bedtime",
  OTHER: "other",
};

export const REMINDER_TYPES = {
  SCREENING: "screening",
  MEDICATION: "medication",
  GLUCOSE_CHECK: "glucose_check",
  MEAL: "meal",
  EXERCISE: "exercise",
  DOCTOR_APPOINTMENT: "doctor_appointment",
  CUSTOM: "custom",
};

export const REMINDER_FREQUENCIES = {
  ONCE: "once",
  DAILY: "daily",
  WEEKLY: "weekly",
  MONTHLY: "monthly",
  YEARLY: "yearly",
};

export const BADGES = {
  HEALTH_CONSCIOUS: {
    id: "health_conscious",
    name: "Salomatlik himoyachisi",
    icon: "🏥",
    description: "Birinchi skrining o'tkazildi",
  },
  CONSISTENT_LOGGER: {
    id: "consistent_logger",
    name: "Muntazam yozuvchi",
    icon: "📝",
    description: "7 kun ketma-ket yozuv yuritildi",
  },
  SUGAR_MASTER: {
    id: "sugar_master",
    name: "Qand nazorati",
    icon: "🎯",
    description: "30 kun davomida qand nazoratda",
  },
  FAMILY_CARE: {
    id: "family_care",
    name: "Oilaviy g'amxo'rlik",
    icon: "👨‍👩‍👧‍👦",
    description: "Oila a'zolarini qo'shildi",
  },
  MILESTONE_100: {
    id: "milestone_100",
    name: "100 ball",
    icon: "⭐",
    description: "100 ball to'plandi",
  },
};

export const GLUCOSE_RANGES = {
  VERY_LOW: { min: 0, max: 54, label: "Juda past", color: "#cf1322" },
  LOW: { min: 54, max: 70, label: "Past", color: "#fa8c16" },
  TARGET: { min: 70, max: 180, label: "Maqsad", color: "#52c41a" },
  HIGH: { min: 180, max: 250, label: "Yuqori", color: "#faad14" },
  VERY_HIGH: { min: 250, max: 500, label: "Juda yuqori", color: "#f5222d" },
};

export const PHYSICAL_ACTIVITY_INTENSITY = {
  LIGHT: "light",
  MODERATE: "moderate",
  VIGOROUS: "vigorous",
};

export const SYMPTOM_SEVERITY = {
  MILD: "mild",
  MODERATE: "moderate",
  SEVERE: "severe",
};
