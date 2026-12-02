import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const source = readFileSync(new URL('./MoedimApp.jsx', import.meta.url), 'utf8');

function section(startMarker, endMarker, from = 0) {
  const start = source.indexOf(startMarker, from);
  const end = source.indexOf(endMarker, start);
  assert.ok(start >= 0 && end > start, `Trecho não encontrado: ${startMarker}`);
  return source.slice(start, end);
}

const months = section('const HEBREW_MONTHS = [', 'const BIBLICAL_FEASTS = [');
const feasts = section('const BIBLICAL_FEASTS = [', '// ─── PARASHAT HASHAVUA 5786');
const conversion = section('function getMonthIndexFromName(name)', 'function getTodayHebrew()');
const { gregorianToHebrew, findFeastForHebDate } = runInNewContext(
  `${months}\n${feasts}\n${conversion}; ({ gregorianToHebrew, findFeastForHebDate })`,
);

function feastOn(dateString) {
  const [year, month, day] = dateString.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const hd = gregorianToHebrew(year, month, day);
  return { hd, feast: findFeastForHebDate(hd, date) };
}

test('Chanukah é reconhecida no primeiro dia, 25 de Kislev de 5787', () => {
  const { hd, feast } = feastOn('2026-12-05');
  assert.equal(hd.month, 9);
  assert.equal(hd.day, 25);
  assert.equal(feast?.name, 'Chanukah');
});

test('Chanukah continua em 2 de Tevet de 5787', () => {
  const { hd, feast } = feastOn('2026-12-12');
  assert.equal(hd.month, 10);
  assert.equal(hd.day, 2);
  assert.equal(feast?.name, 'Chanukah');
});

test('Chanukah chega a 3 de Tevet quando Kislev tem 29 dias', () => {
  const { hd, feast } = feastOn('2023-12-15');
  assert.equal(hd.month, 10);
  assert.equal(hd.day, 3);
  assert.equal(feast?.name, 'Chanukah');
});

test('3 de Tevet não é marcado como Chanukah quando Kislev tem 30 dias', () => {
  const { hd, feast } = feastOn('2026-12-13');
  assert.equal(hd.month, 10);
  assert.equal(hd.day, 3);
  assert.equal(feast, null);
});
