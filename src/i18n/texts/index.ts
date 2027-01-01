// src/i18n/texts/index.ts
import type { Localized } from '../languages';
import { de, type Texts } from './de';
import { en } from './en';
import { fa } from './fa';

export const texts: Localized<Texts> = { de, en, fa };
