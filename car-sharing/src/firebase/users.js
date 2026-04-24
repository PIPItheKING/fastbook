// The 3 users of the car sharing system.
// Change the codes and names as needed.
export const USERS = [
  { code: '1111', name: 'ישראל ישראלי', color: '#6C63FF', emoji: '🧑' },
  { code: '2222', name: 'שרה כהן',      color: '#FF6584', emoji: '👩' },
  { code: '3333', name: 'דוד לוי',      color: '#43C6AC', emoji: '👨' },
];

export function getUserByCode(code) {
  return USERS.find((u) => u.code === code) || null;
}
