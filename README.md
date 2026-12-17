# AgentOrbit · 智能体星轨

**Multi-Harness Agent Orchestration & Visualization Platform**

多 Harness 智能体协同编排、任务监督与可视化平台。面向 Claude Code、Codex CLI、Gemini CLI 及其他 Harness 的统一工作台。

[网页预览 · GitHub Pages](https://orange0323.github.io/agent-orbit/#orbit) · V0.6

> 当前是独立的静态 UI 原型，所有会话、任务、消息、资源指标均为模拟数据，不连接真实 Harness、GPU 或数据库。星盘直接基于 TriBody 原始 `web/orbit.js` Canvas 三维投影引擎改造，支持多席位、飞船、卫星及分类通信。交互行为和界面以目标工作台设计为基准。

## 信息流架构：直接派发 + 独立监督

![新旧工作流架构对比](docs/workflow-comparison.svg)

A（用户专属代理）负责理解需求、建档和直接派发；A-fork（监督中枢）负责持续跟进、协调、验收追踪和关键进展汇总。复杂需求可按需委托 A-fork 协调。共享任务台账为事实来源，避免重复派发和后台消息抢占用户会话。

## 协同星盘

[![协同星盘信息流 · 点击进入交互星盘](docs/orbit-information-flow.svg)](https://orange0323.github.io/agent-orbit/#orbit)

蓝色：任务派发；橙色：执行监督；绿色：进展反馈。实际运行时光束应来自可追踪的真实事件。上图为设计示意。

点击上方星盘进入 [交互演示](https://orange0323.github.io/agent-orbit/#orbit)，可切换全部链路、任务派发、执行监督、进展反馈四种状态，以及六种用户代理形象。

## V0.6 网页原型

- 会话星盘与列表、任务与 GPU、需求链路、消息流。
- Jarvis 飞船、水滴、TARS、Endurance 永恒号、死星、千年隼号六种形象切换及星盘控制。TARS 默认选中，采用 V7 邮件中的 Gemini 原始 Three.js 几何及状态动画，嵌入 TriBody Canvas；静态演示交替展示思考和交互动作。Three.js CDN 或 WebGL 不可用时采用带动画的 Canvas 后备版本。
- 模拟数据及明暗主题；不执行真实任务。

静态网站无需构建步骤。使用 `python -m http.server 8000` 可在本地访问；GitHub Pages 直接加载相对路径下的脚本。GitHub Pages 使用 main 分支、根目录发布。

## 演示数据库

`demo/data.js` 为浏览器读取的结构化合成快照；`demo/seed.sql` 可初始化本地 SQLite 演示数据库，包含会话、需求、目标、任务、派发、消息、执行事件、验收和结果等关联表。运行 `sqlite3 demo.db < demo/seed.sql` 即可建立本地示例库。Pages 不运行 SQLite 后端，网页读取的是相同示例数据的静态快照。

14 个席位、96 条需求、96 个目标、120 个任务、667 条事件、456 条消息、148 条派发、94 条验收、6 个数据版本（142 条明细）、69 条速度/显存和 24 条评测记录、2 组模拟 GPU；所有值为虚构样例。

## 界面设计

工作台样式参考 [claude-design-style](https://github.com/catyiqian/claude-design-style)，采用暖白、陶土橙、衬线标题及克制的圆角与留白。为保持轨道场景的语义辨识度，星盘继续采用深色背景与原有信息流颜色。影视形象为自主绘制的简化示意，非官方模型或贴图；六种外观共用 A 席位。

## 后续架构

通用工作台 → 统一任务及事件模型 → Harness Adapter → Claude Code / Codex CLI / Gemini CLI / 其他 Harness。适配器及真实调度、任务台账和监督闭环均待实现。

## 致谢与第三方许可

UI 设计及轨道可视化参考 [TriBody-Agents](https://github.com/AFangTeam/TriBody-Agents)。

TriBody-Agents — MIT License, Copyright (c) 2026 AFangTeam. 原始许可证见 [licenses/TriBody-Agents-MIT.txt](licenses/TriBody-Agents-MIT.txt)。V0.6 直接改造上游 `web/orbit.js`（原始 blob `c87f7036b919de433914c36271cae84af59948a4`），保留原始 Canvas 投影、深度排序、光流、卫星、相机与调度机制。适配层为 `web/adapter.js`，完整原始 MIT 许可随项目提供。

AgentOrbit 是独立项目，自身代码许可证尚未确定。本仓库不包含公司内部文档、真实业务数据或凭证。
