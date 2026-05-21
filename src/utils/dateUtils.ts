/**
 * Date utility functions for the high school meal application.
 * All computations are based on KST (Asia/Seoul timezone).
 */

/**
 * Returns today's date adjusted to Korea Standard Time (KST, UTC+9).
 */
export function getTodayKST(): Date {
  const now = new Date();
  
  // Use Intl.DateTimeFormat to reliably determine year, month, date in Asia/Seoul
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hour12: false
  });
  
  try {
    const formatted = formatter.format(now);
    // formatted is usually "M/D/YYYY, H:m:s"
    const parsed = new Date(formatted);
    if (!isNaN(parsed.getTime())) {
      return parsed;
    }
  } catch (e) {
    // Fallback if formatting or parsing fails
  }
  
  // Basic fallback: offset UTC time by +9 hours
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  return new Date(utc + (9 * 60 * 60 * 1000));
}

/**
 * Formats a Date object as "M월 D일 요요일" (e.g. "5월 15일 금요일").
 */
export function formatKoreanDate(date: Date): string {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const days = ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"];
  const dayOfWeek = days[date.getDay()];
  return `${month}월 ${day}일 ${dayOfWeek}`;
}

/**
 * Formats a Date object as "YYYYMMDD" for API integration keys.
 */
export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}${month}${day}`;
}

/**
 * Calculates and returns 5 Date objects representing Monday to Friday
 * of the week containing the specified Date object.
 */
export function getWeekDates(date: Date): Date[] {
  const currentDay = date.getDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat
  
  // Offsets to get to Monday.
  // If Sun(0), offset is -6. Otherwise (1 to 6), offset is 1 - currentDay.
  const offsetToMonday = currentDay === 0 ? -6 : 1 - currentDay;
  
  const monday = new Date(date);
  monday.setDate(date.getDate() + offsetToMonday);
  
  const weekDates: Date[] = [];
  for (let i = 0; i < 5; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    weekDates.push(d);
  }
  return weekDates;
}

/**
 * Calculates which week of which month the week containing the date belongs to.
 * To ensure consistency across the entire school week (Mon-Fri),
 * we determine the week numbering based on the Monday of the week.
 */
export function getWeekOfMonth(date: Date): { month: number; week: number } {
  const weekDates = getWeekDates(date);
  const monday = weekDates[0];
  
  const day = monday.getDate();
  const firstDayOfMonth = new Date(monday.getFullYear(), monday.getMonth(), 1);
  const firstDayOfWeek = firstDayOfMonth.getDay() === 0 ? 7 : firstDayOfMonth.getDay(); // Mon = 1, ..., Sun = 7
  
  // Calculate week of the month
  const week = Math.floor((day + firstDayOfWeek - 2) / 7) + 1;
  return {
    month: monday.getMonth() + 1,
    week
  };
}

/**
 * Returns the default selected date based on today's date.
 * If today is a weekday (Monday to Friday), returns today.
 * If today is Saturday or Sunday, returns the next Monday (Approach B).
 */
export function getDefaultSelectedDate(today: Date): Date {
  const day = today.getDay();
  if (day === 0) { // Sunday -> Next Monday
    const nextMon = new Date(today);
    nextMon.setDate(today.getDate() + 1);
    return nextMon;
  } else if (day === 6) { // Saturday -> Next Monday
    const nextMon = new Date(today);
    nextMon.setDate(today.getDate() + 2);
    return nextMon;
  }
  return today;
}

/**
 * Helper to get day name abbreviation in Korean ("월", "화", etc.) for a day index.
 */
export function getKoreanDayOfWeek(date: Date): string {
  const days = ["일", "월", "화", "수", "목", "금", "토"];
  return days[date.getDay()];
}
