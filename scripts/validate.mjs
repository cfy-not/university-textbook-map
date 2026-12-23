#!/usr/bin/env node
/**
 * 校验 data/ 下所有教材 YAML：
 * - 必填字段
 * - id 唯一
 * - ISBN 格式与校验位（法规原文除外）
 * - ISBN 不重复
 * - tier 取值合法
 */
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';

const ROOT = path.resolve(import.meta.dirname, '..');
const DATA_DIR = path.join(ROOT, 'data');

const ALLOWED_TIERS = new Set(['1', '10', 'X', '拓展']);
const ALLOWED_CATEGORIES = new Set([
  '马工程教材',
  '经典教材',
  '进阶教材',
  '核心课教材',
  '写作方法',
  '法规原文'
]);

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(p));
    else if (/\.ya?ml$/i.test(entry.name)) out.push(p);
  }
  return out;
}

function extractIsbns(str) {
  const digits = String(str).replace(/[^\dXx]/g, '');
  const found = [];
  for (const m of digits.matchAll(/97[89]\d{10}/g)) found.push(m[0]);
  return found;
}

function isValidIsbn13(isbn) {
  if (isbn.length !== 13 || !/^\d{13}$/.test(isbn)) return false;
  let sum = 0;
  for (let i = 0; i < 12; i++) sum += Number(isbn[i]) * (i % 2 === 0 ? 1 : 3);
  const check = (10 - (sum % 10)) % 10;
  return check === Number(isbn[12]);
}

const errors = [];
const warnings = [];
const files = fs.existsSync(DATA_DIR) ? walk(DATA_DIR) : [];
const ids = new Map();
const isbnOwners = new Map();
let bookCount = 0;

for (const file of files) {
  const rel = path.relative(ROOT, file);
  let doc;
  try {
    doc = YAML.parse(fs.readFileSync(file, 'utf8'));
  } catch (e) {
    errors.push(`${rel}: YAML 解析失败 — ${e.message}`);
    continue;
  }
  if (!doc || typeof doc !== 'object') {
    errors.push(`${rel}: 内容不是对象`);
    continue;
  }
  bookCount++;

  for (const field of ['id', 'title', 'authors', 'publisher', 'year', 'course', 'tier', 'category', 'summary']) {
    const v = doc[field];
    const empty =
      v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0);
    if (empty) errors.push(`${rel}: 缺少必填字段 ${field}`);
  }

  if (doc.id) {
    if (ids.has(doc.id)) errors.push(`${rel}: id "${doc.id}" 与 ${ids.get(doc.id)} 重复`);
    else ids.set(doc.id, rel);
  }

  if (doc.tier && !ALLOWED_TIERS.has(doc.tier)) {
    errors.push(`${rel}: tier 只能是 1 / 10 / X / 拓展，当前为 "${doc.tier}"`);
  }
  if (doc.category && !ALLOWED_CATEGORIES.has(doc.category)) {
    errors.push(`${rel}: category "${doc.category}" 不在允许列表内`);
  }
  if (doc.year && !/^\d{4}$/.test(String(doc.year))) {
    errors.push(`${rel}: year 应为 4 位年份`);
  }

  if (doc.category !== '法规原文') {
    if (!doc.isbn) {
      errors.push(`${rel}: 缺少 isbn（法规原文类可留空）`);
    } else {
      const list = extractIsbns(Array.isArray(doc.isbn) ? doc.isbn.join(' ') : doc.isbn);
      if (list.length === 0) errors.push(`${rel}: isbn 中未找到 13 位 ISBN`);
      for (const isbn of list) {
        if (!isValidIsbn13(isbn)) errors.push(`${rel}: ISBN ${isbn} 校验位不正确`);
        if (isbnOwners.has(isbn)) {
          errors.push(`${rel}: ISBN ${isbn} 与 ${isbnOwners.get(isbn)} 重复`);
        } else {
          isbnOwners.set(isbn, rel);
        }
      }
    }
  }

  if (doc.summary && String(doc.summary).length < 15) {
    warnings.push(`${rel}: summary 偏短（<15 字）`);
  }
  if (doc.tip && String(doc.tip).length < 5) {
    warnings.push(`${rel}: tip 偏短`);
  }
  if (doc.links && !Array.isArray(doc.links)) {
    errors.push(`${rel}: links 应为数组`);
  }
}

if (bookCount === 0) errors.push('data/ 下没有任何 YAML 数据');

for (const w of warnings) console.warn(`⚠️  ${w}`);
if (errors.length) {
  console.error(`\n❌ 校验失败，共 ${errors.length} 个问题：`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`✅ 校验通过：${bookCount} 本教材，${isbnOwners.size} 个 ISBN，id 与 ISBN 均无重复。`);