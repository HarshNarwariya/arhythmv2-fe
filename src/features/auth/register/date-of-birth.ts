import {
  CalendarDate,
  type DateValue,
  getLocalTimeZone,
  today,
} from "@internationalized/date";

const MIN_BIRTH_YEAR = 1900;

export function dateValueToIso(value: DateValue | null | undefined): string | null {
  if (!value) {
    return null;
  }
  const year = value.year;
  const month = value.month;
  const day = value.day;
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function getBirthDatePickerBounds() {
  const now = today(getLocalTimeZone());
  const maxBirthDate = now.subtract({ years: 13 });
  const minBirthDate = new CalendarDate(MIN_BIRTH_YEAR, 1, 1);
  return { minValue: minBirthDate, maxValue: maxBirthDate };
}