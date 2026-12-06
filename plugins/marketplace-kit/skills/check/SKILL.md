---
name: check
description: Run the pre-submission checks for a Claude Code plugin marketplace - validate .claude-plugin/marketplace.json and every plugin manifest, and verify the catalog is consistent (entry names match manifests, source directories and READMEs exist). Use before committing or opening a pull request to a marketplace, or when a user says 校验市场 / 检查插件 / validate the marketplace.
allowed-tools:
  - "Bash(claude plugin validate *)"
  - "Bash(bash scripts/validate.sh*)"
  - "Bash(node scripts/check-catalog.mjs*)"
---

# 校验插件市场

你的工作目录是一个插件市场（包含 `.claude-plugin/marketplace.json` 的仓库）。
如果当前目录没有该文件，向上查找；找不到就停下并询问用户市场根目录在哪里。
下文命令都在市场根目录执行。

## 步骤

### 1. 运行校验

如果市场根目录存在 `scripts/validate.sh`，运行它，它会覆盖下面所有检查：

```bash
bash scripts/validate.sh
```

否则逐条运行：

```bash
claude plugin validate --strict .
claude plugin validate --strict plugins/<每个插件目录>
node scripts/check-catalog.mjs .
```

最后一条只在 `scripts/check-catalog.mjs` 存在时运行。

### 2. 处理结果

- 任一命令失败：读输出定位问题，修复后重跑，直到全部通过。
- `Advice (does not change the verdict)` 不算失败，但它指出的 README 缺少安装行，应当补上。
- `claude plugin validate` 不会打开各插件的技能、代理、命令和 MCP 文件，所以每个插件目录都要单独校验，不能只校验市场根目录。

### 3. 汇报

列出运行的命令和各自结果；有修复时说明改了哪些文件。
如果全部通过，告诉用户可以按市场的贡献流程提交 Pull Request。
