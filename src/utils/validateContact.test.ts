import { describe, expect, it } from 'vitest';
import { validateContact } from './validateContact';

const valid = { name: 'Maria', email: 'maria@example.com', message: 'Hallo, dies ist ein Test.' };

describe('validateContact', () => {
  it('meldet bei gültigen Eingaben keinen Fehler', () => {
    expect(validateContact(valid)).toEqual({});
  });

  it.each([
    ['name', '   '],
    ['email', ''],
    ['email', 'keine-adresse'],
    ['message', ''],
    ['message', 'zu kurz'],
  ])('lehnt das Feld %s mit dem Wert "%s" ab', (field, value) => {
    expect(Object.keys(validateContact({ ...valid, [field]: value }))).toEqual([field]);
  });
});
