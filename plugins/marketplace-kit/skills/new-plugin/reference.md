# 字段参考

供 `new-plugin` 技能查阅。以官方文档为准：<https://code.claude.com/docs/en/plugins/manifest-reference>、<https://code.claude.com/docs/en/plugins/marketplace-reference>

## 命名规则

| 对象 | 规则 |
| :- | :- |
| 市场 `name` | 字母、数字、`.`、`_`、`-`，以字母或数字开头，不能有 `..`。不得冒充官方市场（如 `claude-plugins-v2`），`claude-plugins-official` 等为保留名 |
| 插件 `name` | kebab-case。不能含空格、`@`、`:`、路径分隔符。以 `claude-`、`anthropic-`、`anthropics-`、`cc-plugin-` 开头会被拒绝；其他位置出现 `claude`、`anthropic` 会收到警告 |
| 技能 `name` | 插件内唯一。调用方式是 `/<插件名>:<技能名>` |
| 相对路径 `source` | 从市场根目录算起，以 `./` 开头，不能含 `..` 或反斜杠 |

## plugin.json 字段

| 字段 | 类型 | 说明 |
| :- | :- | :- |
| `name` | string | 必填，唯一必填项 |
| `displayName` | string | 界面显示名，可含空格 |
| `version` | string | 版本号。设定后用户停留在该版本，直到它变化 |
| `description` | string | 简短说明 |
| `author` | object | `name` 必填；`email`、`url` 可选 |
| `homepage` | string | 必须是合法 URL |
| `repository` | string | 源码仓库 URL |
| `license` | string | SPDX 标识符，如 `MIT` |
| `keywords` | string[] | 发现用的标签 |
| `defaultEnabled` | boolean | 默认 `true` |
| `dependencies` | array | 依赖的其他插件，`"name"` 或 `"name@marketplace"` |
| `skills` | 路径或数组 | 追加扫描的技能目录（默认仍扫描 `skills/`） |
| `commands` | 路径、数组或对象 | 替代默认的 `commands/` 扫描 |
| `agents` | `.md` 文件路径或数组 | 替代默认的 `agents/` 扫描 |
| `hooks` | 路径、对象或数组 | 与 `hooks/hooks.json` 合并加载 |
| `mcpServers` | 路径、对象或数组 | 与 `.mcp.json` 合并加载 |
| `userConfig` | object | 启用时向用户询问的配置项 |

组件路径必须相对插件根目录、以 `./` 开头、真实存在且不逃出插件根目录。
未知顶层字段会被剥离并触发 `claude plugin validate` 警告。

## 默认目录

| 组件 | 位置 |
| :- | :- |
| 清单 | `.claude-plugin/plugin.json` |
| 技能 | `skills/<name>/SKILL.md` |
| 命令 | `commands/*.md` |
| 子代理 | `agents/*.md` |
| 钩子 | `hooks/hooks.json` |
| MCP 服务器 | `.mcp.json` |
| 可执行文件 | `bin/` |

## 市场条目字段（marketplace.json 的 plugins[]）

| 字段 | 类型 | 说明 |
| :- | :- | :- |
| `name` | string | 必填。安装 ID 中 `@` 前的部分，应与 `plugin.json` 的 `name` 相同 |
| `source` | string 或 object | 必填。相对路径字符串，或 `{ "source": "github", "repo": "owner/repo" }` 等对象 |
| `description` | string | `/plugin` 列表中显示的说明 |
| `category` | string | 自由分类 |
| `tags` | string[] | 搜索用标签 |
| `homepage` | string | 主页链接 |
| `strict` | boolean | 默认 `true`，`plugin.json` 是否为组件的权威来源 |
| `dependencies` | array | 依赖的插件 |
| `relevance` | object | 让 Claude Code 在合适时机推荐该插件 |

- 条目里的 `version` 与 `plugin.json` 冲突时以 `plugin.json` 为准，并触发警告，所以不要在条目里写 `version`。
- 远程来源（`github`、`git-subdir` 等）在安装前只能显示条目自身的字段，因此条目要写全 `description`、`author`、`homepage` 等。

## SKILL.md frontmatter

```yaml
---
name: my-skill
description: 做什么、何时使用
disable-model-invocation: true   # 仅手动 /plugin:skill 触发时使用
allowed-tools:
  - "Bash(some-command *)"
---
```

- `description` 建议必写，Claude 依据它判断何时加载技能；与 `when_to_use` 合计超过 1,536 字符会被截断。
- 开头的 `---` 必须是文件第一行，否则 frontmatter 不生效。
