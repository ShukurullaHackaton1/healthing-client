import dayjs from "dayjs";
import "dayjs/locale/uz-latn";
import relativeTime from "dayjs/plugin/relativeTime";
import isBetween from "dayjs/plugin/isBetween";

dayjs.extend(relativeTime);
dayjs.extend(isBetween);
dayjs.locale("uz-latn");

export const formatDate = (date, format = "DD.MM.YYYY") => {
  return dayjs(date).format(format);
};

export const formatDateTime = (date) => {
  return dayjs(date).format("DD.MM.YYYY HH:mm");
};

export const formatTime = (date) => {
  return dayjs(date).format("HH:mm");
};

export const getRelativeTime = (date) => {
  return dayjs(date).fromNow();
};

export const calculateAge = (birthDate) => {
  return dayjs().diff(dayjs(birthDate), "year");
};

export const getGlucoseColor = (value) => {
  if (value < 54) return "#cf1322";
  if (value < 70) return "#fa8c16";
  if (value <= 180) return "#52c41a";
  if (value <= 250) return "#faad14";
  return "#f5222d";
};

export const getGlucoseLabel = (value) => {
  if (value < 54) return "Juda past";
  if (value < 70) return "Past";
  if (value <= 180) return "Maqsad";
  if (value <= 250) return "Yuqori";
  return "Juda yuqori";
};

export const calculateBMI = (weight, height) => {
  const heightInMeters = height / 100;
  return (weight / (heightInMeters * heightInMeters)).toFixed(1);
};

export const getBMICategory = (bmi) => {
  if (bmi < 18.5) return "Kam vazn";
  if (bmi < 25) return "Normal";
  if (bmi < 30) return "Ortiqcha vazn";
  return "Semizlik";
};

export const formatNumber = (num) => {
  return new Intl.NumberFormat("uz-UZ").format(num);
};

export const getAverageGlucose = (readings) => {
  if (!readings || readings.length === 0) return 0;
  const sum = readings.reduce((acc, reading) => acc + reading.value, 0);
  return Math.round(sum / readings.length);
};

export const getStreakDays = (lastCheckIn) => {
  if (!lastCheckIn) return 0;
  const today = dayjs();
  const lastDay = dayjs(lastCheckIn);
  const diffDays = today.diff(lastDay, "day");
  return diffDays <= 1 ? 1 : 0;
};

export const truncateText = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
};

export const getInitials = (firstName, lastName) => {
  return `${firstName?.charAt(0) || ""}${
    lastName?.charAt(0) || ""
  }`.toUpperCase();
};

export const groupByDate = (items, dateField = "date") => {
  return items.reduce((groups, item) => {
    const date = formatDate(item[dateField]);
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(item);
    return groups;
  }, {});
};

export const sortByDate = (items, dateField = "date", order = "desc") => {
  return [...items].sort((a, b) => {
    const dateA = dayjs(a[dateField]);
    const dateB = dayjs(b[dateField]);
    return order === "desc" ? dateB - dateA : dateA - dateB;
  });
};

export const isToday = (date) => {
  return dayjs(date).isSame(dayjs(), "day");
};

export const isThisWeek = (date) => {
  const startOfWeek = dayjs().startOf("week");
  const endOfWeek = dayjs().endOf("week");
  return dayjs(date).isBetween(startOfWeek, endOfWeek, null, "[]");
};

export const getDaysInRange = (startDate, endDate) => {
  const start = dayjs(startDate);
  const end = dayjs(endDate);
  return end.diff(start, "day") + 1;
};

export const getColorByScore = (score) => {
  if (score >= 80) return "#52c41a";
  if (score >= 60) return "#faad14";
  if (score >= 40) return "#fa8c16";
  return "#f5222d";
};

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePhone = (phone) => {
  const re = /^[\d\s\-\+\(\)]+$/;
  return re.test(phone) && phone.replace(/\D/g, "").length >= 9;
};

export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};
