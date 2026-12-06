# Marketplace Kit

Scaffold, register and validate plugins in a Claude Code plugin marketplace.

This is the reference plugin of the `mstore-plugins` marketplace: it is small, has no hooks, MCP servers or executables, and shows the layout every plugin in this marketplace follows.

## 安装 / Install

先添加市场，再安装插件（Add the marketplace once, then install the plugin）：

```text
/plugin marketplace add claude-plugins-mstore/claude-plugins-mstore-marketplace
/plugin install marketplace-kit@mstore-plugins
```

在终端里执行（Or from your shell）：

```bash
claude plugin marketplace add claude-plugins-mstore/claude-plugins-mstore-marketplace
claude plugin install marketplace-kit@mstore-plugins
```

要求 Claude Code v2.1.295 或更高版本（Claude Code v2.1.295 or later）。

## 技能 / Skills

| 命令 | 作用 |
| :- | :- |
| `/marketplace-kit:new-plugin <name> [description]` | 在 `plugins/<name>/` 下创建清单、README 和第一个技能，登记到 `marketplace.json`，然后运行校验 |
| `/marketplace-kit:check` | 校验市场清单、每个插件的清单，并检查目录与清单是否一致 |

两个技能都要求当前目录是一个插件市场仓库（包含 `.claude-plugin/marketplace.json`）。
`new-plugin` 会遵循市场根目录的 `CONTRIBUTING.md`，因此可以在其他市场里直接使用。

## 权限 / Permissions

- 不包含 hooks、MCP 服务器或可执行文件，安装后不会自动运行任何代码。
- 技能预先放行的命令只有 `claude plugin validate`，以及市场自带的 `scripts/validate.sh` 和 `scripts/check-catalog.mjs`。

## 许可 / License

MIT
