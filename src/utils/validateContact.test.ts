import { describe, expect, it } from 'vitest';
import { validateContact } from './validateContact';

const valid = { name: 'Maria', email: 'maria@example.com', message: 'Hallo, dies ist ein Test.' };

describe('validateContact', () => {
  it('meldet bei gültigen Eingaben keinen Fehler', () => {
    expect(validateContact(valid)).toEqual({});
  });

  it.each(["Conan O'Neil", 'Jürgen Müller-Lüdenscheidt', 'بهرام شبویی', 'علی\u200cرضا', 'Łukasz Żółć', 'Dr. Meyer & Co. (Berlin)', '李明'])('akzeptiert den Namen "%s"', (name) => {
    expect(validateContact({ ...valid, name })).toEqual({});
  });

  it.each([
    ['name', '   '],
    ['name', '!"§$'],
    ['name', 'Max <b>'],
    ['name', '12345'],
    ['email', ''],
    ['email', 'keine-adresse'],
    ['message', ''],
    ['message', 'zu kurz'],
  ])('lehnt das Feld %s mit dem Wert "%s" ab', (field, value) => {
    expect(Object.keys(validateContact({ ...valid, [field]: value }))).toEqual([field]);
  });
});
