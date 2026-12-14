export function siteDate() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Chicago" }).format(new Date());
}

export function validateDates(path, { published, updated }, today) {
  for (const date of [published, updated]) {
    if (!/^\d{4}-\d\d-\d\d$/.test(date) || !Number.isFinite(Date.parse(date)) ||
        new Date(date).toISOString().slice(0, 10) !== date) {
      throw new Error("Invalid content date for " + path + ": " + date);
    }
  }
  if (published > updated || updated > today) throw new Error("Content dates out of order or in the future for " + path);
}

export function revisedDates(registry, previous, current, today) {
  const revised = {};
  for (const [path, dates] of Object.entries(registry)) {
    validateDates(path, dates, today);
    if (!current[path]) throw new Error("Missing rendered content for " + path);
    // A new entry starts with its recorded dates, even for a historical import.
    if (previous[path] && previous[path] !== current[path] && dates.updated < today) {
      revised[path] = { ...dates, updated: today };
    } else {
      revised[path] = dates;
    }
  }
  return revised;
}
