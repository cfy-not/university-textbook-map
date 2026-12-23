#!/usr/bin/env node
/**
 * 读取 data/**\/*.yaml，按「1 + 10 + X + 拓展」课程顺序排序，
 * 生成 docs/data.js（window.TEXTBOOK_DATA），供静态站点直接加载（支持 file:// 打开）。
 */
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';

const ROOT = path.resolve(import.meta.dirname, '..');
const DATA_DIR = path.join(ROOT, 'data');
const OUT_FILE = path.join(ROOT, 'docs', 'data.js');

const TIER_ORDER = { '1': 0, '10': 1, 'X': 2, '拓展': 3 };
const COURSE_ORDER = [
  '习近平法治思想概论',
  '法理学',
  '宪法学',
  '中国法制史',
  '刑法',
  '民法',
  '刑事诉讼法',
  '民事诉讼法',
  '行政法与行政诉讼法',
  '国际法',
  '法律职业伦理',
  '经济法',
  '知识产权法',
  '商法',
  '国际私法',
  '国际经济法',
  '环境资源法',
  '劳动与社会保障法',
  '法学方法论'
];

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(p));
    else if (/\.ya?ml$/i.test(entry.name)) out.push(p);
  }
  return out;
}

const files = walk(DATA_DIR);
const books = files.map((file) => {
  const doc = YAML.parse(fs.readFileSync(file, 'utf8'));
  const rel = path.relative(DATA_DIR, file).split(path.sep);
  return {
    ...doc,
    major: rel.length > 1 ? rel[0] : '未分类',
    source: path.relative(ROOT, file)
  };
});

const courseIndex = (c) => {
  const i = COURSE_ORDER.indexOf(c);
  return i === -1 ? 999 : i;
};

books.sort((a, b) => {
  const t = (TIER_ORDER[a.tier] ?? 99) - (TIER_ORDER[b.tier] ?? 99);
  if (t !== 0) return t;
  const c = courseIndex(a.course) - courseIndex(b.course);
  if (c !== 0) return c;
  return String(a.year).localeCompare(String(b.year));
});

const courses = [...new Set(books.map((b) => b.course))].sort(
  (a, b) => courseIndex(a) - courseIndex(b)
);

const payload = {
  version: 1,
  total: books.length,
  courses,
  books: books.map((b) => ({
    id: b.id,
    title: b.title,
    edition: b.edition || '',
    authors: b.authors || [],
    publisher: b.publisher || '',
    year: b.year || '',
    isbn: b.isbn || '',
    course: b.course || '',
    tier: b.tier || '',
    category: b.category || '',
    summary: b.summary || '',
    tip: b.tip || '',
    links: b.links || [],
    source: b.source
  }))
};

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.writeFileSync(
  OUT_FILE,
  `/* 由 scripts/build-site.mjs 自动生成，请勿手改。数据源：data/ */\nwindow.TEXTBOOK_DATA = ${JSON.stringify(payload, null, 2)};\n`,
  'utf8'
);

console.log(`✅ 已生成 ${path.relative(ROOT, OUT_FILE)}：${books.length} 本教材，${courses.length} 门课程。`);