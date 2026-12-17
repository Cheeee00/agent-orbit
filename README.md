# AgentOrbit · 智能体星轨

**Multi-Harness Agent Orchestration & Visualization Platform**

多 Harness 智能体协同编排、任务监督与可视化平台。面向 Claude Code、Codex CLI、Gemini CLI 及其他 Harness 的统一工作台。

[网页预览（GitHub Pages 启用后可访问）](https://cheeee00.github.io/agent-orbit/) · V0.1

> 当前是独立的静态 UI 原型，所有会话、任务、消息、资源指标均为模拟数据，不连接真实 Harness、GPU 或数据库。星盘使用 SVG 近似渲染，TriBody 原生渲染引擎尚未迁移。交互行为和界面以目标工作台设计为基准。

## 信息流架构：直接派发 + 独立监督

![新旧工作流架构对比](docs/workflow-comparison.svg)

A（用户专属代理）负责理解需求、建档和直接派发；A-fork（监督中枢）负责持续跟进、协调、验收追踪和关键进展汇总。复杂需求可按需委托 A-fork 协调。共享任务台账为事实来源，避免重复派发和后台消息抢占用户会话。

## 协同星盘

![协同星盘信息流](docs/orbit-information-flow.svg)

蓝色：任务派发；橙色：执行监督；绿色：进展反馈。实际运行时光束应来自可追踪的真实事件。上图为设计示意。

### 四种显示状态

![四种信息流显示状态](docs/orbit-four-modes.svg)

全部链路、任务派发、执行监督、进展反馈。静态 README 图不可点击切换；网页预览中可交互切换。

## V0.1 网页原型

- 会话星盘与列表、任务与 GPU、需求链路、消息流。
- Jarvis 飞船、水滴、TARS 形象切换及星盘控制。
- 模拟数据及明暗主题；不执行真实任务。

打开 `index.html` 即可离线体验，无需构建步骤。GitHub Pages 使用 main 分支、根目录发布。

## 后续架构

通用工作台 → 统一任务及事件模型 → Harness Adapter → Claude Code / Codex CLI / Gemini CLI / 其他 Harness。适配器及真实调度、任务台账和监督闭环均待实现。

## 致谢与第三方许可

UI 设计及轨道可视化参考 [TriBody-Agents](https://github.com/AFangTeam/TriBody-Agents)。

TriBody-Agents — MIT License, Copyright (c) 2026 AFangTeam. 原始许可证见 [licenses/TriBody-Agents-MIT.txt](licenses/TriBody-Agents-MIT.txt)。本次预览是独立 SVG 重建，尚未引入上游原生星盘代码；后续如复用上游代码，将保留版权与许可声明并核查第三方资源许可证。

AgentOrbit 是独立项目，自身代码许可证尚未确定。本仓库不包含公司内部文档、真实业务数据或凭证。
