export const emailList = [
  'qa1@example.com',
  'test.random@unit.com.do',
  'autotest@unidad.com.do',
  'prueba123@unit.com.do'
];

export const phoneList = [
  '(809) 567-8648',
  '(829) 123-4567',
  '(849) 987-6543',
  '(809) 555-1234'
];

export function randomNumberString(length: number): string {
  return Array.from({ length }, () => Math.floor(Math.random() * 10)).join('');
}

export function randomCedula(): string {
  return `${randomNumberString(3)}-${randomNumberString(7)}-${randomNumberString(1)}`;
}

export function randomFrom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export const BASE_URL = 'https://unit.com.do/';