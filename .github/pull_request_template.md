<!-- 请按实际情况填写；不确定的项写"无"并说明原因。 -->

## 变更类型

- [ ] 新增插件
- [ ] 更新已有插件
- [ ] 移除插件
- [ ] 市场基础设施（脚本、CI、文档）

## 插件信息

- 插件名：
- 来源：仓库内 `plugins/<name>/` / 外部仓库 `<owner>/<repo>` @ `<tag 或 SHA>`
- 版本：
- 分类：

## 说明

<!-- 插件做什么，为谁解决什么问题。 -->

## 包含的组件

- [ ] skills
- [ ] agents
- [ ] commands
- [ ] hooks —— 列出每个 hook 的事件和命令：
- [ ] MCP 服务器 —— 列出每个服务器的命令或地址：
- [ ] `bin/` 可执行文件 —— 列出每个脚本的用途：

## 自检

- [ ] `scripts/validate.sh` 全部通过
- [ ] 已在 `.claude-plugin/marketplace.json` 登记，条目名与 `plugin.json` 的 `name` 一致
- [ ] 已更新 `README.md` 的插件列表
- [ ] 插件 `README.md` 包含安装命令 `/plugin install <name>@mstore-plugins`
- [ ] 已对照 CONTRIBUTING.md 的安全与审核清单逐项核对
- [ ] 不包含密钥、令牌或个人数据
