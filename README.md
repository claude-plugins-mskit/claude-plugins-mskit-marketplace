# M&Store Claude Code 插件市场

[![Validate marketplace](https://github.com/claude-plugins-mstore/claude-plugins-mstore-marketplace/actions/workflows/validate.yml/badge.svg)](https://github.com/claude-plugins-mstore/claude-plugins-mstore-marketplace/actions/workflows/validate.yml)

M&Store 维护的公开 Claude Code 插件市场。添加一次市场，即可按名称安装插件，并通过 `/plugin marketplace update` 获取后续更新。

## 快速开始

要求 Claude Code v2.1.295 或更高版本。

在 Claude Code 会话中：

```text
/plugin marketplace add claude-plugins-mstore/claude-plugins-mstore-marketplace
/plugin install marketplace-kit@mstore-plugins
```

或在终端执行：

```bash
claude plugin marketplace add claude-plugins-mstore/claude-plugins-mstore-marketplace
claude plugin install marketplace-kit@mstore-plugins
```

> 市场名是 `mstore-plugins`，与仓库名不同。安装 ID 写作 `<插件名>@mstore-plugins`。Claude Code 会拒绝形如 `claude-plugins-...` 的市场名（判定为冒充官方市场），因此没有沿用仓库名。

更新插件：

```bash
claude plugin update <插件名>@mstore-plugins
```

也可以在 `/plugin` 面板的 **Marketplaces** 里为该市场开启自动更新。

## 插件列表

| 插件 | 说明 | 版本 | 安装 |
| :- | :- | :- | :- |
| [`marketplace-kit`](plugins/marketplace-kit/) | 在插件市场里创建、登记并校验插件 | 0.1.0 | `/plugin install marketplace-kit@mstore-plugins` |

完整清单以 [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json) 为准。

## English

A public marketplace of Claude Code plugins maintained by M&Store. Run the two commands below inside a Claude Code session (or their `claude plugin ...` equivalents in a shell):

```text
/plugin marketplace add claude-plugins-mstore/claude-plugins-mstore-marketplace
/plugin install marketplace-kit@mstore-plugins
```

See [CONTRIBUTING.md](CONTRIBUTING.md) to submit a plugin and [SECURITY.md](SECURITY.md) to report a problem.

## 目录结构

```text
.
├── .claude-plugin/
│   └── marketplace.json      # 市场清单：Claude Code 读取的唯一目录文件
├── plugins/
│   └── marketplace-kit/      # 每个插件一个目录
│       ├── .claude-plugin/
│       │   └── plugin.json   # 插件清单
│       ├── README.md
│       └── skills/
├── scripts/
│   ├── validate.sh           # 校验市场、全部插件和目录一致性
│   └── check-catalog.mjs     # 检查条目名、来源路径、README 与清单是否一致
└── .github/
    ├── workflows/validate.yml
    ├── pull_request_template.md
    └── ISSUE_TEMPLATE/
```

## 提交插件

欢迎提交插件，流程见 [CONTRIBUTING.md](CONTRIBUTING.md)：

1. Fork 仓库，在 `plugins/<name>/` 下创建插件，或提供独立仓库作为来源。
2. 在 `.claude-plugin/marketplace.json` 登记，并更新上方的插件列表。
3. 运行 `scripts/validate.sh`，通过后提交 Pull Request。

安装 `marketplace-kit` 后，可以直接让 Claude Code 带你完成这套流程：`/marketplace-kit:new-plugin <name>`。

## 维护

```bash
scripts/validate.sh
```

该脚本会依次运行：

- `claude plugin validate --strict .`：校验市场清单。
- 对 `plugins/` 下每个插件运行 `claude plugin validate --strict`。
- `scripts/check-catalog.mjs`：检查条目名与 `plugin.json` 的 `name` 是否一致、来源目录和 README 是否存在、README 是否列出安装 ID。

同样的检查会在每次 Push 和 Pull Request 上由 GitHub Actions 执行。

插件每次发布都必须递增 `plugin.json` 中的 `version`，否则已安装的用户不会收到更新。详见 [CONTRIBUTING.md](CONTRIBUTING.md#版本与更新)。

## 许可

[MIT](LICENSE)
