# 贡献指南

本仓库是 Claude Code 插件市场。它的唯一入口是 `.claude-plugin/marketplace.json`，Claude Code 从中读取插件清单并按 `source` 拉取插件。

## 提交方式

| 方式 | 适用场景 | 做法 |
| :- | :- | :- |
| 仓库内插件 | 小型插件，或希望由本仓库统一维护 | 放在 `plugins/<name>/`，条目的 `source` 写成 `"./plugins/<name>"` |
| 外部仓库插件 | 插件已有独立仓库和发布流程 | 条目的 `source` 写成 `{ "source": "github", "repo": "owner/repo", "ref": "v1.2.0" }` |

首次提交建议使用仓库内插件，便于审核。外部来源请固定到 tag 或完整 commit SHA，不要直接跟踪默认分支。

## 提交流程

1. Fork 仓库并创建分支。
2. 按下文"插件规范"创建或修改插件。
3. 在 `.claude-plugin/marketplace.json` 登记，并同步更新 `README.md` 的插件列表。
4. 运行 `scripts/validate.sh`，确认全部通过。
5. 提交 Pull Request，按模板填写说明。涉及 hooks、MCP 服务器或可执行文件的，逐项说明。
6. 等待自动校验和人工审核。

## 插件规范

### 目录结构

```text
plugins/<name>/
├── .claude-plugin/
│   └── plugin.json
├── README.md
└── skills/<skill-name>/SKILL.md
```

- 只有 `plugin.json` 放在 `.claude-plugin/` 里，其余组件都放在插件根目录。
- 只创建用得到的组件目录（`skills/`、`agents/`、`commands/`、`hooks/`、`.mcp.json` 等）。
- 不要提交 `node_modules`、构建产物、日志或任何本地状态。

### 命名

- 插件 `name` 使用 kebab-case：小写字母、数字、连字符。
- 不得以 `claude-`、`anthropic-`、`anthropics-`、`cc-plugin-` 开头，也不要包含 `claude` 或 `anthropic` 字样。
- `marketplace.json` 条目的 `name`、`plugin.json` 的 `name` 和目录名三者必须一致，否则用户按名称安装会失败。
- `name` 一旦发布就不再修改：用户的安装记录和配置都以它为键。只想改显示名时，修改 `displayName`。

### plugin.json

必须包含：`name`、`version`、`description`、`author.name`。
建议包含：`homepage`、`repository`、`license`、`keywords`。

不要在 `marketplace.json` 条目里写 `version`，版本以 `plugin.json` 为准。

### README.md

每个插件根目录都要有 `README.md`，并包含一行安装命令：

```text
/plugin install <name>@mstore-plugins
```

README 需说明插件用途、包含的技能及调用方式、需要的权限（hooks、MCP 服务器、网络访问），以及许可证。

### 技能

- `SKILL.md` 的 frontmatter 必须有 `description`，它决定 Claude 何时加载该技能。
- 只应手动触发的流程加 `disable-model-invocation: true`。
- `allowed-tools` 只放行技能确需的最小命令集合。

### 市场条目

```json
{
  "name": "my-plugin",
  "source": "./plugins/my-plugin",
  "description": "与 plugin.json 相同的描述",
  "category": "developer-tools",
  "tags": ["example", "cli"]
}
```

`category` 取值：`developer-tools`、`productivity`、`language-and-frameworks`、`data-and-analysis`、`writing-and-docs`、`other`。

## 版本与更新

- `plugin.json` 的 `version` 一旦设定，用户就停留在该版本，直到它变化。每次发布都必须递增。
- 修改插件内容却不改 `version`，已安装的用户不会收到更新。
- 从市场移除插件时，在 `marketplace.json` 顶层添加 `renames` 映射，让已安装用户的客户端自动卸载：`"renames": { "old-name": null }`。

## 安全与审核清单

插件会在用户机器上以用户的权限运行。审核时逐项核对：

- [ ] **Hooks**：说明每个 hook 监听的事件和执行的命令。不包含与插件功能无关的 hook。
- [ ] **MCP 服务器**：说明每个服务器启动什么进程或连接哪个地址。
- [ ] **可执行文件**：`bin/` 下的每个脚本都要说明用途，不包含二进制文件。
- [ ] **网络**：列出插件访问的全部主机名，不向清单之外的主机发送数据。
- [ ] **凭据**：不读取与功能无关的凭据或 SSH 密钥；需要令牌时通过 `userConfig`（`sensitive: true`）由用户填写。
- [ ] **代码可见**：不提交混淆或加密的代码，不执行远程下载后直接运行的脚本（如 `curl ... | sh`）。
- [ ] **遥测**：默认不采集任何数据；确需遥测时要披露并默认关闭。
- [ ] **描述真实**：`description` 和 README 准确反映插件功能。
- [ ] **许可证**：包含 `LICENSE` 或在 `plugin.json` 中声明，与仓库兼容。

任一项不满足，Pull Request 不会被合并。

## 本地校验

需要 `claude` CLI（v2.1.295+）和 Node.js 18+：

```bash
scripts/validate.sh
```

也可以手动运行：

```bash
claude plugin validate --strict .
claude plugin validate --strict plugins/<name>
node scripts/check-catalog.mjs
```

想在本机实际安装测试：

```bash
claude plugin marketplace add ./
claude plugin install <name>@mstore-plugins
claude plugin marketplace remove mstore-plugins
```

## 行为准则

保持专业和友善，围绕插件本身讨论问题。安全和隐私问题请按 [SECURITY.md](SECURITY.md) 私密报告，不要在公开 Issue 中披露细节。
