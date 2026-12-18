# claude-plugins-mskit-marketplace

Claude Code 插件市场，由 M&Store 维护。插件存放在各自的仓库中，本仓库只保存市场目录 [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json)。

## 使用

在 Claude Code 会话中执行：

```text
/plugin marketplace add claude-plugins-mskit/claude-plugins-mskit-marketplace
/plugin install mskit-trade@mskit-marketplace
```

## 插件

| 插件 | 版本 | 仓库 |
| :- | :- | :- |
| [`mskit-trade`](https://github.com/claude-plugins-mskit/claude-plugins-mskit-trade) | 2.1.0 | claude-plugins-mskit/claude-plugins-mskit-trade |
| [`mskit-ima`](https://github.com/claude-plugins-mskit/claude-plugins-mskit-ima) | 1.4.1 | claude-plugins-mskit/claude-plugins-mskit-ima |
| [`mskit-seedream`](https://github.com/claude-plugins-mskit/claude-plugins-mskit-seedream) | 4.3.2 | claude-plugins-mskit/claude-plugins-mskit-seedream |
| [`mskit-topease`](https://github.com/claude-plugins-mskit/claude-plugins-mskit-topease) | 0.2.0 | claude-plugins-mskit/claude-plugins-mskit-topease |

## 新增插件

在 `.claude-plugin/marketplace.json` 的 `plugins` 数组中追加一条，`name` 需与插件仓库中 `plugin.json` 的 `name` 一致：

```json
{
  "name": "your-plugin",
  "description": "One line describing the plugin",
  "source": {
    "source": "github",
    "repo": "claude-plugins-mskit/your-plugin"
  }
}
```

## License

[MIT](LICENSE)
