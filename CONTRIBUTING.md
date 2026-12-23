# 贡献指南

感谢你愿意帮地图补上一本书。贡献前请花两分钟读完这几条。

## 一、可以贡献什么

| 类型 | 做法 |
| --- | --- |
| 新增教材 | 在 `data/<专业>/` 下新增一个 `<id>.yaml` |
| 修正信息 | 直接改对应 YAML（版次、年份、ISBN、简介等） |
| 新增专业 | 新建 `data/<专业>/` 目录，先放 10–20 本核心课教材做样板 |
| 站点 / 脚本 | 修改 `docs/index.html`、`scripts/*.mjs`，在 PR 里说明改了什么 |

如果不想自己提 PR，也可以用 [「推荐一本教材」Issue 模板](https://github.com/cfy-not/university-textbook-map/issues/new/choose) 投稿。

## 二、红线（务必遵守）

1. **只收书目信息，不收书**：不要上传 PDF、扫描件、电子书、网盘链接。
2. **不复制出版社简介**：`summary` 和 `tip` 请用自己的话写，一两句抓住特点与使用场景即可。
3. **ISBN 必须核对**：以版权页、出版社官网、图书馆 OPAC（如所在高校图书馆、国家版本数据中心）为准；版次、年份、出版社必须与 ISBN 对应同一版本。
4. **一书一文件**：文件名用英文小写 `id.yaml`，`id` 全仓唯一，不与现有条目重复。

## 三、新增一本书的步骤

1. Fork 仓库并克隆到本地：

   ```bash
   git clone https://github.com/<你的用户名>/university-textbook-map.git
   cd university-textbook-map
   npm install
   ```

2. 复制模板，新建 `data/法学/<id>.yaml`：

   ```yaml
   id: minfaxue-xxx
   title: 书名
   edition: 第几版（多卷本注明「上、下册」）
   authors:
     - 作者 / 主编
   publisher: 出版社
   year: 2022
   isbn: "978-7-xx-xxxxxx-x"
   course: 民法
   tier: "10"          # 1 / 10 / X / 拓展
   category: 马工程教材  # 马工程教材 / 经典教材 / 核心课教材 / 进阶教材 / 写作方法 / 法规原文
   summary: 用自己的话写 1–2 句：这本书是什么、有什么特点。
   tip: 怎么用：搭配哪本、什么阶段读、注意事项。
   links: []
   ```

3. 校验并重新生成站点数据：

   ```bash
   npm run check
   ```

   通过后会提示 `✅ 校验通过` 和 `✅ 已生成 docs/data.js`。`docs/data.js` 由 CI 自动构建、不入库，无需提交。

4. 提交并开 PR：

   ```bash
   git checkout -b add-<id>
   git add data/
   git commit -m "feat(法学): 新增《xxx》"
   git push origin add-<id>
   ```

   然后到 GitHub 发起 Pull Request，按模板勾选自查清单。

## 四、字段说明

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `id` | 是 | 全仓唯一，英文小写 + 连字符，如 `falixue-zhangwenxian` |
| `title` | 是 | 教材书名（不含版次） |
| `edition` | 否 | 版次，如「第五版」「第二版（上、下册）」 |
| `authors` | 是 | 数组；主编/编写组照实写 |
| `publisher` | 是 | 出版社；合出用顿号分隔 |
| `year` | 是 | 4 位出版年份 |
| `isbn` | 是（法规原文可空） | 13 位 ISBN；多卷本可写多个，用顿号分隔 |
| `course` | 是 | 对应课程，尽量使用现有课程名（见站点筛选） |
| `tier` | 是 | `1` 概论 / `10` 必修 / `X` 选修 / `拓展` |
| `category` | 是 | `马工程教材` / `经典教材` / `核心课教材` / `进阶教材` / `写作方法` / `法规原文` |
| `summary` | 是 | 原创简介，1–2 句 |
| `tip` | 否 | 使用建议（强烈推荐写） |
| `links` | 否 | 仅限官方或合法公开链接；格式 `[{label, url}]` |

## 五、校验规则（`npm run validate` 会检查）

- 必填字段齐全；`tier`、`category` 在允许取值内
- `year` 为 4 位年份
- ISBN 为 13 位且校验位正确（非法规原文条目必填）
- `id` 全局唯一，ISBN 不与其他条目重复
- `links` 若填写必须为数组

> 为什么卡这么严？因为「ISBN 对得上」是这个仓库最值钱的地方——同学拿着它去图书馆或买书，必须一次买到对的那本。