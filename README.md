# 大学教材地图 · 法学卷

> 把大学教材整理成一张**能查的地图**：教材索引 + 正版入口 + 免费官方文本。
> 先上线法学专业，覆盖教育部《法学类教学质量国家标准（2021 年版）》「1 + 10 + X」全部核心课程。

[![Deploy site](https://github.com/cfy-not/university-textbook-map/actions/workflows/pages.yml/badge.svg)](https://github.com/cfy-not/university-textbook-map/actions/workflows/pages.yml)
[![Validate data](https://github.com/cfy-not/university-textbook-map/actions/workflows/validate.yml/badge.svg)](https://github.com/cfy-not/university-textbook-map/actions/workflows/validate.yml)
[![License: CC BY-SA 4.0](https://img.shields.io/badge/content-CC%20BY--SA%204.0-b03a2b.svg)](LICENSE-CONTENT)
[![License: MIT](https://img.shields.io/badge/code-MIT-2e5c4f.svg)](LICENSE)

**在线浏览**：<https://cfy-not.github.io/university-textbook-map/>

---

## 这是什么

一个**开源、可检索的大学教材目录**。每本教材一条结构化数据：书名、作者、版次、出版社、出版年、ISBN、对应课程、内容简介和用法建议。

**这一版收录（法学卷）：46 条**

| 层级 | 说明 | 条目数 |
| --- | --- | --- |
| `1` | 习近平法治思想概论 | 1 |
| `10` | 法学专业必修核心课（法理学、宪法学、中国法制史、刑法、民法、刑事诉讼法、民事诉讼法、行政法与行政诉讼法、国际法、法律职业伦理） | 22 |
| `X` | 各校特色必修课（经济法、知识产权法、商法、国际私法、国际经济法、环境资源法、劳动与社会保障法、证据法、财税法） | 19 |
| `拓展` | 法学论文写作指南 + 民法典、宪法、刑法官方文本 | 4 |

全部 44 个 ISBN 均已逐个核对并校验校验位。

### 核心课程与首选教材一览

| 核心课程 | 首选（多数高校指定 / 马工程） | 进阶 / 补充 |
| --- | --- | --- |
| 习近平法治思想概论 | 马工程《习近平法治思想概论》第二版 | — |
| 法理学 | 马工程《法理学》第二版 | 张文显《法理学》第五版 |
| 宪法学 | 马工程《宪法学》第二版 | 胡锦光、韩大元《中国宪法》第五版；张千帆《宪法学导论》第三版；《宪法》官方文本 |
| 中国法制史 | 马工程《中国法制史》第二版 | 张晋藩《中国法制史》第五版 |
| 刑法 | 马工程《刑法学》第二版 | 高铭暄、马克昌《刑法学》第十版；张明楷《刑法学》第六版 |
| 民法 | 马工程《民法学》第二版 | 梁慧星《民法总论》第六版；《民法典》官方文本 |
| 刑事诉讼法 | 马工程《刑事诉讼法学》第四版 | 陈光中《刑事诉讼法》第七版 |
| 民事诉讼法 | 马工程《民事诉讼法学》第三版 | 张卫平《民事诉讼法》第六版 |
| 行政法与行政诉讼法 | 马工程《行政法与行政诉讼法学》第二版 | 姜明安《行政法与行政诉讼法》第七版 |
| 国际法 | 马工程《国际公法学》第三版 | 邵津《国际法》第六版 |
| 法律职业伦理 | 许身健《法律职业伦理》第二版 | 李本森《法律职业伦理》第四版 |
| 经济法（X） | 马工程《经济法学》第三版 | 张守文《经济法原理》第二版 |
| 知识产权法（X） | 马工程《知识产权法学》第二版 | 王迁《知识产权法教程》第八版 |
| 商法（X） | 马工程《商法学》第二版 | 范健、王建文《商法学》第五版；赵旭东《商法学》第四版 |
| 国际私法（X） | 马工程《国际私法学》第一版 | 韩德培《国际私法》第三版 |
| 国际经济法（X） | 马工程《国际经济法学》第三版 | 余劲松、吴志攀《国际经济法》第四版 |
| 环境资源法（X） | 马工程《环境与资源保护法学》 | 周珂《环境与资源保护法》第五版；汪劲《环境法学》第四版 |
| 劳动与社会保障法（X） | 马工程《劳动与社会保障法学》第二版 | 林嘉《劳动法和社会保障法》第五版 |
| 证据法（X） | 陈光中《证据法学》第四版 | 张保生《证据法学》第四版 |
| 财税法（X） | 刘剑文《财税法学》第四版 | 张守文《财税法学》第八版 |

## 这不是什么

- ❌ **不是电子书仓库**：不托管、不提供任何受著作权保护教材的 PDF、扫描件或网盘链接。
- ❌ **不是盗版导航**：所有链接只指向官方公开文本、出版社或公开课程平台。
- ✅ 书目的**元数据**（书名、作者、ISBN 等事实信息）与原创简介由本项目整理，采用 CC BY-SA 4.0 共享。

> 法律、行政法规、司法解释等官方文本依《中华人民共和国著作权法》第五条不受著作权保护，因此《民法典》《宪法》《刑法》可全文收录，我们仅提供国家法律法规数据库的官方链接。

## 在线浏览与本地运行

站点是纯静态页面（`docs/index.html` + `docs/data.js`），无需构建框架：

```bash
# 1. 安装依赖（只有一个 yaml 解析库）
npm install

# 2. 校验数据（必填字段、ISBN 校验位、重复检查）
npm run validate

# 3. 由 data/ 生成 docs/data.js
npm run build

# 4. 直接打开 docs/index.html 即可预览；或起个本地服务
npx serve docs
```

推送到 `main` 后，GitHub Actions 会自动把 `docs/` 发布到 GitHub Pages。

## 数据格式

`data/<专业>/<id>.yaml`，一本书一个文件：

```yaml
id: falixue-zhangwenxian        # 全倉唯一，英文小写 + 连字符
title: 法理学
edition: 第五版
authors:
  - 张文显（主编）
publisher: 高等教育出版社
year: 2018                       # 4 位年份
isbn: "978-7-04-049944-5"        # 多卷本可写多个，用顿号分隔；法规原文留空
course: 法理学                   # 对应课程（用于筛选）
tier: "10"                       # 1 / 10 / X / 拓展
category: 经典教材               # 马工程教材 / 经典教材 / 核心课教材 / 进阶教材 / 写作方法 / 法规原文
summary: 一句话说明这本书是什么、有什么特点。
tip: 怎么用这本书（搭配哪本、什么时候读、注意什么）。
links: []                        # 可选：[{label: 官方全文, url: https://...}]
```

## 参与贡献

欢迎任何人补充自己学校的教材、修正错误信息、给其他专业开新卷。请先读 [CONTRIBUTING.md](CONTRIBUTING.md)。

1. Fork 本仓库，新建分支
2. 在 `data/<专业>/` 下按格式新增或修改 YAML
3. 本地跑 `npm run check` 确认通过
4. 提交 Pull Request，或在 [Issues](https://github.com/cfy-not/university-textbook-map/issues/new/choose) 里用「推荐一本教材」模板投稿

**收录红线**：不接受任何电子书文件、扫描件、盗版下载链接；不接受大段复制出版社简介（请用自己的话写 summary / tip）。

## 目录结构

```
university-textbook-map/
├─ data/
│  └─ 法学/                  # 每本教材一个 YAML（共 46 个）
├─ scripts/
│  ├─ validate.mjs           # 数据校验
│  └─ build-site.mjs         # 生成 docs/data.js
├─ docs/                     # GitHub Pages 静态站点
│  ├─ index.html
│  └─ data.js                # 自动生成（CI 构建，不入库）
├─ .github/
│  ├─ workflows/             # 校验 + Pages 部署
│  ├─ ISSUE_TEMPLATE/        # 教材推荐表单
│  └─ PULL_REQUEST_TEMPLATE.md
├─ CONTRIBUTING.md
├─ LICENSE                   # 代码：MIT
└─ LICENSE-CONTENT           # 内容：CC BY-SA 4.0
```

## 路线图

- [x] 法学卷：1 + 10 + X 核心课程 + 官方文本（46 条，含证据法、财税法）
- [ ] 法学卷补齐：法律逻辑、各校特色课教材与更多版本
- [ ] 增加「课程 → 学期 / 前置课程」维度与学习路径
- [ ] 开放资源层：为每本书挂接国家高等教育智慧教育平台、中国大学 MOOC 等免费公开课
- [ ] 第二卷：计算机 / 经济 / 医学……（欢迎认领一个专业）
- [ ] 每本书的原创笔记、思维导图与题库（独立目录，CC BY-SA 共享）

## 版权与声明

- **内容**（`data/`、站点文案）：[CC BY-SA 4.0](LICENSE-CONTENT)，转载请署名并以相同许可共享。
- **代码**（`scripts/`、站点脚本）：[MIT](LICENSE)。
- 书目信息如版次、出版年、ISBN 以版权页、出版社官网或图书馆 OPAC 为准；若发现错误，欢迎提 Issue 或 PR 更正。
- 本项目与任何出版社、高校、教育主管部门无隶属关系；教材名称与书名仅为客观指代，著作权归各自权利人所有。
