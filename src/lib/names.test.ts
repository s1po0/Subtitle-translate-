// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { nameToKurdish, transliterateNames } from './names';
describe('remaining Latin text',()=>{
 it('converts words, lowercase, uppercase and accented letters approximately',()=>{
  expect(nameToKurdish('Tariq')).toBe('تاریق');
  expect(transliterateNames('حەبی Taiyin Prodigy Pill and NASA')).toBe('حەبی تایین پرۆدیگی پیل اند ناسا');
  expect(transliterateNames('café')).toBe('کافە');
 });
 it('preserves placeholders, markup, URLs and email',()=>{
  expect(transliterateNames('<span class="notranslate">ZXQ0QXZ</span> <i>Tariq</i> https://example.com a@example.com')).toBe('<span class="notranslate">ZXQ0QXZ</span> <i>تاریق</i> https://example.com a@example.com');
  expect(transliterateNames('ZXQ0QXZ')).toBe('ZXQ0QXZ');
 });
});
