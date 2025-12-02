// inputs
const day = document.getElementById("day");
const month = document.getElementById("month");
const year = document.getElementById("year");

// spans (results)
const daySpan = document.getElementById("daySpan");
const monthSpan = document.getElementById("monthSpan");
const yearSpan = document.getElementById("yearSpan");

// arrow button
const button = document.querySelector(".arrow");

// input headers
const dayP = document.querySelector(".day-p");
const monthP = document.querySelector(".month-p");
const yearP = document.querySelector(".year-p");

// error msgs
const errorD = document.getElementById("errorD");
const errorM = document.getElementById("errorM");
const errorY = document.getElementById("errorY");

// new errors you added:
const dateError = document.getElementById("dateError");
const yearError = document.getElementById("yearError");

// === COUNTER ANIMATION FUNCTION ===
function animateCounter(span, endValue, duration = 800) {
  let start = 0;
  const increment = endValue / (duration / 16);

  const counter = setInterval(() => {
    start += increment;

    if (start >= endValue) {
      start = endValue;
      clearInterval(counter);
    }

    span.textContent = Math.floor(start);
  }, 16);
}

button.addEventListener("click", function calculateAge() {
  // === CLEAR GENERAL ERRORS ===
  dateError.classList.remove("show");
  yearError.classList.remove("show");

  // === EMPTY FIELD VALIDATION ===

  if (day.value === "") {
    dayP.classList.add("error-p");
    day.classList.add("input-error");
    errorD.classList.add("d");
  } else {
    dayP.classList.remove("error-p");
    day.classList.remove("input-error");
    errorD.classList.remove("d");
  }

  if (month.value === "") {
    monthP.classList.add("error-p");
    month.classList.add("input-error");
    errorM.classList.add("m");
  } else {
    monthP.classList.remove("error-p");
    month.classList.remove("input-error");
    errorM.classList.remove("m");
  }

  if (year.value === "") {
    yearP.classList.add("error-p");
    year.classList.add("input-error");
    errorY.classList.add("y");
  } else {
    yearP.classList.remove("error-p");
    year.classList.remove("input-error");
    errorY.classList.remove("y");
  }

  // STOP if empty
  if (day.value === "" || month.value === "" || year.value === "") return;

  // === PARSED USER INPUT ===
  let birthDay = Number(day.value);
  let birthMonth = Number(month.value);
  let birthYear = Number(year.value);

  // === INVALID DAY OR MONTH (e.g., 35, 14) ===
  if (birthDay < 1 || birthDay > 31 || birthMonth < 1 || birthMonth > 12) {
    dateError.classList.add("show");
    return;
  }

  // === YEAR MUST BE IN THE PAST ===
  const today = new Date();
  const currentYear = today.getFullYear();

  if (birthYear > currentYear) {
    yearError.classList.add("show");
    return;
  }

  // === AGE CALCULATION ===
  let currentDay = today.getDate();
  let currentMonth = today.getMonth() + 1;
  let currentYear2 = today.getFullYear();

  let ageYears = currentYear2 - birthYear;
  let ageMonths = currentMonth - birthMonth;
  let ageDays = currentDay - birthDay;

  // adjust days
  if (ageDays < 0) {
    ageMonths--;
    const daysInPrevMonth = new Date(
      currentYear2,
      currentMonth - 1,
      0
    ).getDate();
    ageDays += daysInPrevMonth;
  }

  // adjust months
  if (ageMonths < 0) {
    ageYears--;
    ageMonths += 12;
  }

  // === SHOW RESULTS WITH ANIMATION ===
  animateCounter(yearSpan, ageYears);
  animateCounter(monthSpan, ageMonths);
  animateCounter(daySpan, ageDays);
});
