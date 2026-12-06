---
name: new-plugin
description: Scaffold a new plugin in a Claude Code plugin marketplace - create plugins/<name>/ with its manifest, README and first skill, register the entry in .claude-plugin/marketplace.json, then validate it. Use when adding, creating or submitting a plugin to a marketplace, or when a contributor says 新增插件 / 提交插件 / add a plugin.
argument-hint: "<plugin-name> [one-line description]"
allowed-tools:
  - "Bash(claude plugin validate *)"
---

# 新增插件并登记到市场

你的工作目录是一个插件市场（包含 `.claude-plugin/marketplace.json` 的仓库）。
如果当前目录没有该文件，向上查找；找不到就停下并询问用户市场根目录在哪里。
下文中的"市场根目录"均指包含 `.claude-plugin/` 的目录。

## 步骤

### 1. 读取市场约定

- 读取 `.claude-plugin/marketplace.json`，记下市场的 `name`（安装 ID 是 `<插件名>@<市场名>`）。
- 如果市场根目录有 `CONTRIBUTING.md`，先读它；它与本技能冲突时，以 `CONTRIBUTING.md` 为准。
- 字段含义和命名规则见同目录下的 `reference.md`，需要时再读。

### 2. 确认入参

需要三项：插件名、一句话描述、作者。参数里没给的，向用户询问，不要自行编造描述。

- 插件名用 kebab-case，只能包含小写字母、数字和连字符。
- 不能以 `claude-`、`anthropic-`、`anthropics-`、`cc-plugin-` 开头，也不要包含 `claude` 或 `anthropic` 字样。
- 如果市场规定插件名带统一前缀（见 `CONTRIBUTING.md`），照规定补上。

### 3. 检查重名

- `marketplace.json` 的 `plugins` 数组里不能已有同名的 `name`。
- 市场根目录下不能已存在同名插件目录。
- 任一条不满足就停下，向用户说明冲突。

### 4. 创建插件目录

在 `CONTRIBUTING.md` 指定的位置创建（默认 `plugins/<name>/`）：

```text
plugins/<name>/
├── .claude-plugin/
│   └── plugin.json
├── README.md
└── skills/
    └── <skill-name>/
        └── SKILL.md
```

- `plugin.json`：`name` 必须与目录名和后面的市场条目名完全一致。填写 `version`、`description`、`author`，以及 `homepage`、`repository`、`license`、`keywords`。字段清单见 `reference.md`。
- `README.md`：写明插件用途、包含的技能及调用方式，并包含一行安装命令 `/plugin install <name>@<市场名>`。缺少这一行时 `claude plugin validate` 会给出 Advice 提示。
- `SKILL.md`：只写用户明确要求的功能。frontmatter 必须有 `description`；需要用户手动触发的流程加 `disable-model-invocation: true`。
- 只创建用得到的组件目录（`skills/`、`agents/`、`hooks/`、`.mcp.json` 等），不要生成空目录。只有 `plugin.json` 放在 `.claude-plugin/` 里，其余组件都放在插件根目录。

### 5. 登记到市场

在 `marketplace.json` 的 `plugins` 数组追加一个条目：

```json
{
  "name": "<name>",
  "source": "./plugins/<name>",
  "description": "<与 plugin.json 相同的描述>",
  "category": "<CONTRIBUTING.md 规定的分类>",
  "tags": ["<若干小写标签>"]
}
```

- `source` 是相对市场根目录的路径，以 `./` 开头，不能包含 `..`。
- 条目里不要写 `version`：版本以 `plugin.json` 为准，两处都写会被 `claude plugin validate` 警告。
- 保持文件原有的缩进风格和数组顺序，只追加，不重排其他条目。
- 如果 `CONTRIBUTING.md` 要求同步更新 README 的插件列表，一并更新。

### 6. 校验

依次运行，全部通过才算完成：

```bash
claude plugin validate --strict plugins/<name>
claude plugin validate --strict .
```

如果市场自带校验脚本（如 `scripts/validate.sh` 或 `scripts/check-catalog.mjs`），也运行一次。
出现错误就修复后重跑；出现警告时同样要处理，`--strict` 下警告会导致失败。

### 7. 汇报

向用户说明：

- 创建和修改了哪些文件。
- 安装命令：`/plugin install <name>@<市场名>`。
- 下一步：按市场的贡献流程提交 Pull Request。
