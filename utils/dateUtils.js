export const getFullYear = (date) => {
  const newDate = new Date(date);

  return newDate.getFullYear().toString();
};

export const getMonthName = (date) => {
  const newDate = new Date(date);
  const months = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];

  return months[newDate.getMonth()];
};

export const getDayName = (date) => {
  const newDate = new Date(date);
  const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

  return days[newDate.getDay()];
};

export const getDate = (date) => {
  const newDate = new Date(date);

  return newDate.getDate();
};

export const randomDate = (start, end) =>
  new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));

export const getFormattedDate = (date) =>
  `${getDaysName(date)}, ${getDate(date)} ${getMonthName(date)} ${getFullYear(
    date
  )}`;

export const getHours = (date) => {
  const newDate = new Date(date);
  return newDate.getHours();
};

export const getHoursEvent = (date) => {
  const newDate = new Date(date);
  return newDate.toTimeString().split(" ")[0].substring(0, 5);
};

export const getMinutes = (date) => {
  const newDate = new Date(date);
  return newDate.getMinutes();
};

export const getFormattedDate2 = (date) =>
  ` ${getDate(date)} ${getMonthName2(date)} ${getFullYear(date)} ${getHours(
    date
  )}:${getMinutes(date)}`;

export const getMonthName2 = (date) => {
  const newDate = new Date(date);
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "Mei",
    "Jun",
    "Jul",
    "Agu",
    "Sep",
    "Okt",
    "Nov",
    "Des",
  ];

  return months[newDate.getMonth()];
};

export const getSeconds = (date) => {
  const newDate = new Date(date);
  return newDate.getSeconds();
};

export const getFormattedDateWallet = (date) =>
  ` ${getDate(date)} ${getMonthName2(date)} ${getFullYear(date)} • ${getHours(
    date
  )}:${getMinutes(date)}:${getSeconds(date)}`;

export const getFormattedDateStaking = (date) =>
  ` ${getDate(date)} ${getMonthName2(date)} ${getFullYear(date)}`;

export const getFormattedDateEvents = (date) =>
  ` ${getDate(date)} ${getMonthName(date)} ${getFullYear(date)}`;

export const getFormattedEventPeriodDate = (startDate, endDate) => {
  return `${getDate(startDate)} ${getMonthName2(startDate)} - ${getDate(
    endDate
  )} ${getMonthName2(endDate)} ${getFullYear(endDate)}`;
};

export const getDaysRange = (from, to) => {
  const start = new Date(from);
  const now = new Date(to);
  const diff =
    now -
    start +
    (start.getTimezoneOffset() - now.getTimezoneOffset()) * 60 * 1000;
  const oneDay = 1000 * 60 * 60 * 24;
  const days = Math.floor(diff / oneDay);
  return days;
};
