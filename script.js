function getAgeDiff(dob, targetDate) {
  const start = new Date(dob);
  const end = new Date(targetDate);

  if (isNaN(start) || isNaN(end)) {
    throw new Error("Invalid date supplied");
  }

  let from = start;
  let to = end;

  if (from > to) {
    [from, to] = [to, from];
  }

  let fromYear = from.getFullYear();
  let fromMonth = from.getMonth();
  let fromDay = from.getDate();

  let toYear = to.getFullYear();
  let toMonth = to.getMonth();
  let toDay = to.getDate();

  let years = toYear - fromYear;
  let months = toMonth - fromMonth;
  let days = toDay - fromDay;

  if (days < 0) {
    toMonth -= 1;
    if (toMonth < 0) {
      toMonth = 11;
      toYear -= 1;
      years -= 1;
    }
    const daysInBorrowedMonth = new Date(toYear, toMonth + 1, 0).getDate();
    days += daysInBorrowedMonth;
    months -= 1;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  // total days difference (pure day count)
  const msDiff = end.getTime() - start.getTime();
  const totalDays = Math.floor(msDiff / (1000 * 60 * 60 * 24));

  return { years, months, days, totalDays };
}

function formatAgeOutput({ years, months, days, totalDays }) {
  // months-only version (approx: years*12 + remaining months)
  const totalMonths = years * 12 + months;

  // weeks + days from totalDays
  const weeks = Math.floor(totalDays / 7);
  const remDays = totalDays % 7;

  const totalHours = totalDays * 24;
  const totalMinutes = totalHours * 60;
  const totalSeconds = totalMinutes * 60;

  // Helper to format with commas
  const fmt = (n) => n.toLocaleString("en-US");

  return [
    `${years} years ${months} months ${days} days`,
    `${totalMonths} months ${days} days`,
    `${weeks} weeks ${remDays} days`,
    `${fmt(totalDays)} days`,
    `${fmt(totalHours)} hours`,
    `${fmt(totalMinutes)} minutes`,
    `${fmt(totalSeconds)} seconds`,
  ];
}

document.getElementById("calcBtn").addEventListener("click", function () {
  const dob = document.getElementById("dob").value;
  const target = document.getElementById("targetDate").value;
  const resultEl = document.getElementById("resultText");

  if (!dob || !target) {
    resultEl.textContent = "Please select both dates.";
    return;
  }

  try {
    const diff = getAgeDiff(dob, target);
    const lines = formatAgeOutput(diff);

    // Build multiline output like your example
    resultEl.innerHTML =
      "Age:<br>" +
      lines.map((line, i) => (i === 0 ? line : "or " + line)).join("<br>");
  } catch (e) {
    resultEl.textContent = e.message;
  }
});
