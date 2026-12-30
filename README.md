# SomniaGraph 插件源

在 SomniaGraph 的「应用插件」中选择 **SomniaGraph**，选中插件，点「下载并检查」，核对组件和来源后确认安装。支持自定义源的客户端也可添加 `keiqkeqi321/somnia-plugins`。

[市场清单](.claude-plugin/marketplace.json) 使用 Claude Code 的目录结构。客户端按需读取插件，添加源不会运行其中的代码。

| 插件 | 来源 | 用途 |
| --- | --- | --- |
| [release-notes](plugins/release-notes/skills/release-notes/SKILL.md) | 官方 | 从变更记录提炼发布说明与升级提示 |
| [repro-brief](plugins/repro-brief/skills/repro-brief/SKILL.md) | 官方 | 整理复现步骤、证据与排查线索 |
| [frontend-design](https://github.com/anthropics/claude-plugins-official/tree/2495147df4e7bba2ecf3365c8ddd2a5e0e3bf7c5/plugins/frontend-design) | Anthropic | 规划界面视觉方向与交互细节 |

下列插件收录自 [SomniaGraphCommunityplugins](https://github.com/keiqkeqi321/SomniaGraphCommunityplugins)，
源文件与宿主适配说明在各自的 `SOURCE.md`，实现来自 [ZCode](https://github.com/zai-org/ZCode) 官方市场同名插件。

| 插件 | 来源 | 用途 |
| --- | --- | --- |
| [pdf](https://github.com/keiqkeqi321/SomniaGraphCommunityplugins/tree/main/plugins/pdf) | Z.ai | PDF 制作：报告、简历、海报、封面的排版与渲染输出，以及既有 PDF 的提取、合并、拆分与表单填写 |
| [documents](https://github.com/keiqkeqi321/SomniaGraphCommunityplugins/tree/main/plugins/documents) | Z.ai | Word（DOCX）文档的制作、编辑、排版、审阅与批注 |
| [spreadsheets](https://github.com/keiqkeqi321/SomniaGraphCommunityplugins/tree/main/plugins/spreadsheets) | Z.ai | Excel（XLSX）电子表格的制作、编辑、分析与图表 |
| [presentations](https://github.com/keiqkeqi321/SomniaGraphCommunityplugins/tree/main/plugins/presentations) | Z.ai | PowerPoint（PPTX）演示文稿的制作、编辑与排版 |
| [github](https://github.com/keiqkeqi321/SomniaGraphCommunityplugins/tree/main/plugins/github) | Z.ai | 基于 GitHub CLI 的工作流：提交、PR、Issue、Release、Actions、仓库与 Codespaces |
| [gitlab](https://github.com/keiqkeqi321/SomniaGraphCommunityplugins/tree/main/plugins/gitlab) | Z.ai | 基于 GitLab CLI 的工作流：Merge Request、Issue、CI/CD、仓库、Release 与 API |
| [alibaba-cloud-cli](https://github.com/keiqkeqi321/SomniaGraphCommunityplugins/tree/main/plugins/alibaba-cloud-cli) | Z.ai | 阿里云 CLI 工作流：凭证与 profile 配置，并安全执行云资源查询和操作 |
| [lark-cli](https://github.com/keiqkeqi321/SomniaGraphCommunityplugins/tree/main/plugins/lark-cli) | Z.ai | 飞书 / Lark CLI 工作流：文档、表格、多维表格、日历、消息等资源 |
| [cloudbase-skills](https://github.com/keiqkeqi321/SomniaGraphCommunityplugins/tree/main/plugins/cloudbase-skills) | 腾讯云 CloudBase | CloudBase 开发技能与 MCP 集成，覆盖 Web、小程序、数据库、云函数、云托管、存储与 AI 项目 |
| [obsidian](https://github.com/keiqkeqi321/SomniaGraphCommunityplugins/tree/main/plugins/obsidian) | Z.ai | Obsidian 笔记写作：Bases、JSON Canvas、Excalidraw 与 Mermaid 图表，以及 Obsidian CLI 的准备与使用 |
| [unity](https://github.com/keiqkeqi321/SomniaGraphCommunityplugins/tree/main/plugins/unity) | Z.ai | Unity 场景搭建、物体与资源编辑、C# 脚本编写，以及游戏原型的运行与调试 |
| [godot](https://github.com/keiqkeqi321/SomniaGraphCommunityplugins/tree/main/plugins/godot) | ZCode | 使用官方 Godot CLI 开发游戏，并在原版桌面编辑器中查看每轮场景与运行效果 |
| [unreal-engine](https://github.com/keiqkeqi321/SomniaGraphCommunityplugins/tree/main/plugins/unreal-engine) | Z.ai | 连接本机 Unreal Editor，读写场景对象、蓝图、材质等编辑器状态，并扩展 UE 工具集 |
| [blender](https://github.com/keiqkeqi321/SomniaGraphCommunityplugins/tree/main/plugins/blender) | Z.ai | 使用官方 Blender CLI，逐轮打开界面建模，实际看图后调整同一项目 |
| [hyper3d-rodin](https://github.com/keiqkeqi321/SomniaGraphCommunityplugins/tree/main/plugins/hyper3d-rodin) | Deemos | 用 Hyper3D Rodin 把文字或参考图片生成 3D 模型，拆分模型部件并下载到项目 |
| [zcode-generation](https://github.com/keiqkeqi321/SomniaGraphCommunityplugins/tree/main/plugins/zcode-generation) | SomniaGraph | 通过 ZCode 登录使用 Seedream 生图、Seedance 生视频和 Hyper3D 生成 3D 模型；安装前请阅读该插件 README 的「使用风险」 |

## 维护目录

- 官方插件放在 `plugins/<name>/`，包含 `.claude-plugin/plugin.json` 和实际组件。用 `"./plugins/<name>"` 引用。发布时同步更新两份版本号。
- 第三方插件只收录公开 GitHub 链接。子目录用 `{"source":"git-subdir","url":"https://github.com/owner/repo.git","path":"plugins/example","sha":"完整的 40 位提交摘要"}`。整仓可用 `{"source":"github","repo":"owner/repo","sha":"完整的 40 位提交摘要"}`。
- 提交收录请求时请写明作者、上游、许可、用途和所需权限，检查脚本、Hook 和 MCP 配置。更新时审查两次提交之间的差异，替换 SHA 并重新检查安装。上游代码遵循各自许可。本仓库的 MIT 许可适用于自研内容。
- `logo` 是 SomniaGraph 的可选扩展。使用 `"logo":{"plugin":"./assets/icon.png"}` 指定相对目标插件根的文件，或用 `"logo":{"marketplace":"./logos/example.png"}` 指向本仓库的自定义图标。二选一，仅支持不超过 5 MiB 的 PNG。自定义图标不修改上游。省略时仍可在检查包后识别常见图标。
- 使用 Node.js 22 或更高版本运行 `node scripts/check.mjs` 检查本地目录。加 `--online` 还会核对固定提交中的上游清单和指定图标。CI 对推送和 PR 执行在线检查。合并前在 SomniaGraph 中验证预览、安装和卸载。
