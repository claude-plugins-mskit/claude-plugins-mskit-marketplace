# claude-plugins-mstore-marketplace

Claude Code 插件市场，由 M&Store 维护。插件存放在各自的仓库中，本仓库只保存市场目录 [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json)。

## 使用

在 Claude Code 会话中执行：

```text
/plugin marketplace add claude-plugins-mstore/claude-plugins-mstore-marketplace
/plugin install mstore-mstrade@mstore-plugins
```

## 插件

| 插件 | 仓库 |
| :- | :- |
| [`mstore-mstrade`](https://github.com/claude-plugins-mstore/claude-plugins-mstore-mstrade) | claude-plugins-mstore/claude-plugins-mstore-mstrade |

## 新增插件

在 `.claude-plugin/marketplace.json` 的 `plugins` 数组中追加一条，`name` 需与插件仓库中 `plugin.json` 的 `name` 一致：

```json
{
  "name": "your-plugin",
  "description": "One line describing the plugin",
  "source": {
    "source": "github",
    "repo": "claude-plugins-mstore/your-plugin"
  }
}
```

## License

[MIT](LICENSE)
