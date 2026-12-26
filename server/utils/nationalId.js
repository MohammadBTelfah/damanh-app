// Jordanian national numbers have 10 digits: 9 first for births before 2000, 2 from 2000 on.
const isJordanNationalId = (id) => typeof id === "string" && /^[29]\d{9}$/.test(id.trim());

module.exports = { isJordanNationalId };
