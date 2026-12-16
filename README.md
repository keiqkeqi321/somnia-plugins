# SomniaGraph 插件源

在 SomniaGraph 的「应用插件」中选择 **SomniaGraph**，选中插件，点「下载并检查」，核对组件和来源后确认安装。支持自定义源的客户端也可添加 `keiqkeqi321/somnia-plugins`。

[市场清单](.claude-plugin/marketplace.json) 使用 Claude Code 的目录结构。客户端按需读取插件，添加源不会运行其中的代码。

| 插件 | 来源 | 用途 |
| --- | --- | --- |
| [release-notes](plugins/release-notes/skills/release-notes/SKILL.md) | 官方 | 从变更记录提炼发布说明与升级提示 |
| [repro-brief](plugins/repro-brief/skills/repro-brief/SKILL.md) | 官方 | 整理复现步骤、证据与排查线索 |
| [frontend-design](https://github.com/anthropics/claude-plugins-official/tree/2495147df4e7bba2ecf3365c8ddd2a5e0e3bf7c5/plugins/frontend-design) | Anthropic | 规划界面视觉方向与交互细节 |

## 维护目录

- 官方插件放在 `plugins/<name>/`，包含 `.claude-plugin/plugin.json` 和实际组件。用 `"./plugins/<name>"` 引用。发布时同步更新两份版本号。
- 第三方插件只收录公开 GitHub 链接。子目录用 `{"source":"git-subdir","url":"https://github.com/owner/repo.git","path":"plugins/example","sha":"完整的 40 位提交摘要"}`。整仓可用 `{"source":"github","repo":"owner/repo","sha":"完整的 40 位提交摘要"}`。
- 提交收录请求时请写明作者、上游、许可、用途和所需权限，检查脚本、Hook 和 MCP 配置。更新时审查两次提交之间的差异，替换 SHA 并重新检查安装。上游代码遵循各自许可。本仓库的 MIT 许可适用于自研内容。
- `logo` 是 SomniaGraph 的可选扩展。使用 `"logo":{"plugin":"./assets/icon.png"}` 指定相对目标插件根的文件，或用 `"logo":{"marketplace":"./logos/example.png"}` 指向本仓库的自定义图标。二选一，仅支持不超过 5 MiB 的 PNG。自定义图标不修改上游。省略时仍可在检查包后识别常见图标。
- 使用 Node.js 22 或更高版本运行 `node scripts/check.mjs` 检查本地目录。加 `--online` 还会核对固定提交中的上游清单和指定图标。CI 对推送和 PR 执行在线检查。合并前在 SomniaGraph 中验证预览、安装和卸载。
