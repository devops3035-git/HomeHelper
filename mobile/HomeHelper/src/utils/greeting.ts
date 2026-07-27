/** Morning until noon, afternoon until 5pm, evening after that. */
export function greetingKey(now = new Date()) {
  const hour = now.getHours();
  if (hour < 12) {
    return 'dashboard.greetingMorning';
  }
  if (hour < 17) {
    return 'dashboard.greetingAfternoon';
  }
  return 'dashboard.greetingEvening';
}


export function firstName(fullName = '') {
  return fullName.trim().split(/\s+/)[0] || 'there';
}
