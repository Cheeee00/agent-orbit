/* Synthetic demo snapshot; no internal records. */
const DEMO_STATE={
  "seats": [
    {
      "seat_id": "A",
      "name": "用户入口",
      "session_id": "demo-A",
      "role": "用户入口",
      "status": "active",
      "now_text": "受理用户需求",
      "now_updated_at": "2026-01-15T08:40:00.000Z",
      "joined_at": "2026-01-15T08:00:00.000Z",
      "harness": "Claude Code"
    },
    {
      "seat_id": "A-fork",
      "name": "监督中枢",
      "session_id": "demo-A-fork",
      "role": "监督中枢",
      "status": "active",
      "now_text": "监督实验与交付",
      "now_updated_at": "2026-01-15T08:41:00.000Z",
      "joined_at": "2026-01-15T08:00:00.000Z",
      "harness": "Claude Code"
    },
    {
      "seat_id": "B",
      "name": "数据处理",
      "session_id": "demo-B",
      "role": "数据处理",
      "status": "idle",
      "now_text": "等待任务",
      "now_updated_at": "2026-01-15T08:42:00.000Z",
      "joined_at": "2026-01-15T08:00:00.000Z",
      "harness": "Codex CLI"
    },
    {
      "seat_id": "C",
      "name": "实验设计",
      "session_id": "demo-C",
      "role": "实验设计",
      "status": "idle",
      "now_text": "等待任务",
      "now_updated_at": "2026-01-15T08:43:00.000Z",
      "joined_at": "2026-01-15T08:00:00.000Z",
      "harness": "Gemini CLI"
    },
    {
      "seat_id": "D",
      "name": "派单调度",
      "session_id": "demo-D",
      "role": "派单调度",
      "status": "active",
      "now_text": "协调实验资源",
      "now_updated_at": "2026-01-15T08:44:00.000Z",
      "joined_at": "2026-01-15T08:00:00.000Z",
      "harness": "Codex CLI"
    },
    {
      "seat_id": "D1",
      "name": "环境准备",
      "session_id": "demo-D1",
      "role": "环境准备",
      "status": "idle",
      "now_text": "等待任务",
      "now_updated_at": "2026-01-15T08:40:00.000Z",
      "joined_at": "2026-01-15T08:00:00.000Z",
      "harness": "Codex CLI"
    },
    {
      "seat_id": "D2",
      "name": "实验员",
      "session_id": "demo-D2",
      "role": "实验员",
      "status": "active",
      "now_text": "运行推理基线",
      "now_updated_at": "2026-01-15T08:41:00.000Z",
      "joined_at": "2026-01-15T08:00:00.000Z",
      "harness": "Codex CLI"
    },
    {
      "seat_id": "D3",
      "name": "实验员",
      "session_id": "demo-D3",
      "role": "实验员",
      "status": "idle",
      "now_text": "等待任务",
      "now_updated_at": "2026-01-15T08:42:00.000Z",
      "joined_at": "2026-01-15T08:00:00.000Z",
      "harness": "Codex CLI"
    },
    {
      "seat_id": "D4",
      "name": "实验员",
      "session_id": "demo-D4",
      "role": "实验员",
      "status": "idle",
      "now_text": "等待任务",
      "now_updated_at": "2026-01-15T08:43:00.000Z",
      "joined_at": "2026-01-15T08:00:00.000Z",
      "harness": "Codex CLI"
    },
    {
      "seat_id": "E",
      "name": "验收",
      "session_id": "demo-E",
      "role": "验收",
      "status": "active",
      "now_text": "检查交付证据",
      "now_updated_at": "2026-01-15T08:44:00.000Z",
      "joined_at": "2026-01-15T08:00:00.000Z",
      "harness": "Codex CLI"
    },
    {
      "seat_id": "F",
      "name": "工作台",
      "session_id": "demo-F",
      "role": "工作台",
      "status": "active",
      "now_text": "更新三栏需求链路",
      "now_updated_at": "2026-01-15T08:40:00.000Z",
      "joined_at": "2026-01-15T08:00:00.000Z",
      "harness": "Claude Code"
    },
    {
      "seat_id": "F2",
      "name": "工作台",
      "session_id": "demo-F2",
      "role": "工作台",
      "status": "idle",
      "now_text": "等待任务",
      "now_updated_at": "2026-01-15T08:41:00.000Z",
      "joined_at": "2026-01-15T08:00:00.000Z",
      "harness": "Codex CLI"
    },
    {
      "seat_id": "G",
      "name": "汇报",
      "session_id": "demo-G",
      "role": "汇报",
      "status": "idle",
      "now_text": "等待任务",
      "now_updated_at": "2026-01-15T08:42:00.000Z",
      "joined_at": "2026-01-15T08:00:00.000Z",
      "harness": "Gemini CLI"
    },
    {
      "seat_id": "H",
      "name": "咨询策略",
      "session_id": "demo-H",
      "role": "咨询策略",
      "status": "idle",
      "now_text": "等待任务",
      "now_updated_at": "2026-01-15T08:43:00.000Z",
      "joined_at": "2026-01-15T08:00:00.000Z",
      "harness": "Codex CLI"
    }
  ],
  "requests": [
    {
      "request_id": 1,
      "raw_text": "请调整工作台的需求链路布局",
      "said_at": "2026-01-15T08:00:00.000Z",
      "source_session": "demo-A",
      "speaker": "user",
      "jsonl_path": "demo.jsonl",
      "jsonl_line": 1
    },
    {
      "request_id": 2,
      "raw_text": "安排一次模型推理基线实验",
      "said_at": "2026-01-15T08:04:00.000Z",
      "source_session": "demo-A",
      "speaker": "user",
      "jsonl_path": "demo.jsonl",
      "jsonl_line": 2
    },
    {
      "request_id": 3,
      "raw_text": "制定数据清洗检查方案",
      "said_at": "2026-01-15T08:08:00.000Z",
      "source_session": "demo-C",
      "speaker": "user",
      "jsonl_path": "demo.jsonl",
      "jsonl_line": 3
    },
    {
      "request_id": 4,
      "raw_text": "汇总本轮实验与验收记录",
      "said_at": "2026-01-15T08:12:00.000Z",
      "source_session": "demo-A",
      "speaker": "user",
      "jsonl_path": "demo.jsonl",
      "jsonl_line": 4
    },
    {
      "request_id": 5,
      "raw_text": "检查单卡推理资源",
      "said_at": "2026-01-15T08:16:00.000Z",
      "source_session": "demo-A",
      "speaker": "user",
      "jsonl_path": "demo.jsonl",
      "jsonl_line": 5
    },
    {
      "request_id": 6,
      "raw_text": "准备下一轮验证",
      "said_at": "2026-01-15T08:20:00.000Z",
      "source_session": "demo-A",
      "speaker": "user",
      "jsonl_path": "demo.jsonl",
      "jsonl_line": 6
    }
  ],
  "goals": [
    {
      "goal_id": 1,
      "request_id": 1,
      "summary": "三栏追溯工作区",
      "acceptance": "提交可追溯结果，按要求验收",
      "status": "running",
      "created_at": "2026-01-15T08:01:00.000Z"
    },
    {
      "goal_id": 2,
      "request_id": 2,
      "summary": "推理基线验证",
      "acceptance": "提交可追溯结果，按要求验收",
      "status": "running",
      "created_at": "2026-01-15T08:05:00.000Z"
    },
    {
      "goal_id": 3,
      "request_id": 3,
      "summary": "数据准备质量检查",
      "acceptance": "提交可追溯结果，按要求验收",
      "status": "running",
      "created_at": "2026-01-15T08:09:00.000Z"
    },
    {
      "goal_id": 4,
      "request_id": 4,
      "summary": "结果汇总",
      "acceptance": "提交可追溯结果，按要求验收",
      "status": "done",
      "created_at": "2026-01-15T08:13:00.000Z"
    },
    {
      "goal_id": 5,
      "request_id": 5,
      "summary": "单卡资源检查",
      "acceptance": "提交可追溯结果，按要求验收",
      "status": "running",
      "created_at": "2026-01-15T08:17:00.000Z"
    },
    {
      "goal_id": 6,
      "request_id": 6,
      "summary": "实验设计",
      "acceptance": "提交可追溯结果，按要求验收",
      "status": "running",
      "created_at": "2026-01-15T08:21:00.000Z"
    }
  ],
  "goal_requests": [
    {
      "goal_id": 1,
      "request_id": 1,
      "created_at": "2026-12-17T08:31:14+00:00"
    },
    {
      "goal_id": 2,
      "request_id": 2,
      "created_at": "2026-12-17T08:31:14+00:00"
    },
    {
      "goal_id": 3,
      "request_id": 3,
      "created_at": "2026-12-17T08:31:14+00:00"
    },
    {
      "goal_id": 4,
      "request_id": 4,
      "created_at": "2026-12-17T08:31:14+00:00"
    },
    {
      "goal_id": 5,
      "request_id": 5,
      "created_at": "2026-12-17T08:31:14+00:00"
    },
    {
      "goal_id": 6,
      "request_id": 6,
      "created_at": "2026-12-17T08:31:14+00:00"
    }
  ],
  "tasks": [
    {
      "task_id": 1,
      "ext_id": "DEMO-01",
      "goal_id": 1,
      "owner": "F",
      "title": "三栏追溯工作区",
      "machine": "local",
      "gpu": "",
      "status": "running",
      "criteria": "提交结果与证据",
      "updated_at": "2026-01-15T08:30:00.000Z"
    },
    {
      "task_id": 2,
      "ext_id": "DEMO-02",
      "goal_id": 2,
      "owner": "D2",
      "title": "推理基线验证",
      "machine": "12server",
      "gpu": "0",
      "status": "running",
      "criteria": "提交结果与证据",
      "updated_at": "2026-01-15T08:31:00.000Z"
    },
    {
      "task_id": 3,
      "ext_id": "DEMO-03",
      "goal_id": 3,
      "owner": "B",
      "title": "数据准备质量检查",
      "machine": "local",
      "gpu": "",
      "status": "pending",
      "criteria": "提交结果与证据",
      "updated_at": "2026-01-15T08:32:00.000Z"
    },
    {
      "task_id": 4,
      "ext_id": "DEMO-04",
      "goal_id": 4,
      "owner": "G",
      "title": "结果汇总",
      "machine": "local",
      "gpu": "",
      "status": "verified",
      "criteria": "提交结果与证据",
      "updated_at": "2026-01-15T08:33:00.000Z"
    },
    {
      "task_id": 5,
      "ext_id": "DEMO-05",
      "goal_id": 5,
      "owner": "D3",
      "title": "单卡资源检查",
      "machine": "wuhan",
      "gpu": "0",
      "status": "blocked",
      "criteria": "提交结果与证据",
      "updated_at": "2026-01-15T08:34:00.000Z"
    },
    {
      "task_id": 6,
      "ext_id": "DEMO-06",
      "goal_id": 6,
      "owner": "C",
      "title": "实验设计",
      "machine": "local",
      "gpu": "0",
      "status": "verify",
      "criteria": "提交结果与证据",
      "updated_at": "2026-01-15T08:35:00.000Z"
    }
  ],
  "events": [
    {
      "event_id": 1,
      "task_id": 1,
      "goal_id": 1,
      "request_id": 1,
      "actor": "A",
      "action": "create",
      "detail": "登记演示需求及任务",
      "ts": "2026-01-15T08:01:00.000Z",
      "evidence": null,
      "artifact_path": null,
      "md5": null
    },
    {
      "event_id": 2,
      "task_id": 1,
      "goal_id": 1,
      "request_id": 1,
      "actor": "A",
      "action": "dispatched",
      "detail": "派发给 F",
      "ts": "2026-01-15T08:02:00.000Z",
      "evidence": null,
      "artifact_path": null,
      "md5": null
    },
    {
      "event_id": 3,
      "task_id": 1,
      "goal_id": 1,
      "request_id": 1,
      "actor": "F",
      "action": "accepted",
      "detail": "领取任务",
      "ts": "2026-01-15T08:04:00.000Z",
      "evidence": null,
      "artifact_path": null,
      "md5": null
    },
    {
      "event_id": 4,
      "task_id": 1,
      "goal_id": 1,
      "request_id": 1,
      "actor": "F",
      "action": "running",
      "detail": "记录执行状态",
      "ts": "2026-01-15T08:05:00.000Z",
      "evidence": null,
      "artifact_path": null,
      "md5": null
    },
    {
      "event_id": 5,
      "task_id": 2,
      "goal_id": 2,
      "request_id": 2,
      "actor": "A",
      "action": "create",
      "detail": "登记演示需求及任务",
      "ts": "2026-01-15T08:05:00.000Z",
      "evidence": null,
      "artifact_path": null,
      "md5": null
    },
    {
      "event_id": 6,
      "task_id": 2,
      "goal_id": 2,
      "request_id": 2,
      "actor": "A",
      "action": "dispatched",
      "detail": "派发给 D",
      "ts": "2026-01-15T08:06:00.000Z",
      "evidence": null,
      "artifact_path": null,
      "md5": null
    },
    {
      "event_id": 7,
      "task_id": 2,
      "goal_id": 2,
      "request_id": 2,
      "actor": "D",
      "action": "dispatched",
      "detail": "派发给 D2",
      "ts": "2026-01-15T08:07:00.000Z",
      "evidence": null,
      "artifact_path": null,
      "md5": null
    },
    {
      "event_id": 8,
      "task_id": 2,
      "goal_id": 2,
      "request_id": 2,
      "actor": "D2",
      "action": "accepted",
      "detail": "领取任务",
      "ts": "2026-01-15T08:08:00.000Z",
      "evidence": null,
      "artifact_path": null,
      "md5": null
    },
    {
      "event_id": 9,
      "task_id": 2,
      "goal_id": 2,
      "request_id": 2,
      "actor": "D2",
      "action": "running",
      "detail": "记录执行状态",
      "ts": "2026-01-15T08:09:00.000Z",
      "evidence": null,
      "artifact_path": null,
      "md5": null
    },
    {
      "event_id": 10,
      "task_id": 3,
      "goal_id": 3,
      "request_id": 3,
      "actor": "A",
      "action": "create",
      "detail": "登记演示需求及任务",
      "ts": "2026-01-15T08:09:00.000Z",
      "evidence": null,
      "artifact_path": null,
      "md5": null
    },
    {
      "event_id": 11,
      "task_id": 4,
      "goal_id": 4,
      "request_id": 4,
      "actor": "A",
      "action": "create",
      "detail": "登记演示需求及任务",
      "ts": "2026-01-15T08:13:00.000Z",
      "evidence": null,
      "artifact_path": null,
      "md5": null
    },
    {
      "event_id": 12,
      "task_id": 4,
      "goal_id": 4,
      "request_id": 4,
      "actor": "A",
      "action": "dispatched",
      "detail": "派发给 G",
      "ts": "2026-01-15T08:14:00.000Z",
      "evidence": null,
      "artifact_path": null,
      "md5": null
    },
    {
      "event_id": 13,
      "task_id": 4,
      "goal_id": 4,
      "request_id": 4,
      "actor": "G",
      "action": "accepted",
      "detail": "领取任务",
      "ts": "2026-01-15T08:16:00.000Z",
      "evidence": null,
      "artifact_path": null,
      "md5": null
    },
    {
      "event_id": 14,
      "task_id": 4,
      "goal_id": 4,
      "request_id": 4,
      "actor": "G",
      "action": "verified",
      "detail": "记录执行状态",
      "ts": "2026-01-15T08:17:00.000Z",
      "evidence": "demo/report-04.txt",
      "artifact_path": null,
      "md5": null
    },
    {
      "event_id": 15,
      "task_id": 5,
      "goal_id": 5,
      "request_id": 5,
      "actor": "A",
      "action": "create",
      "detail": "登记演示需求及任务",
      "ts": "2026-01-15T08:17:00.000Z",
      "evidence": null,
      "artifact_path": null,
      "md5": null
    },
    {
      "event_id": 16,
      "task_id": 5,
      "goal_id": 5,
      "request_id": 5,
      "actor": "A",
      "action": "dispatched",
      "detail": "派发给 D",
      "ts": "2026-01-15T08:18:00.000Z",
      "evidence": null,
      "artifact_path": null,
      "md5": null
    },
    {
      "event_id": 17,
      "task_id": 5,
      "goal_id": 5,
      "request_id": 5,
      "actor": "D",
      "action": "dispatched",
      "detail": "派发给 D3",
      "ts": "2026-01-15T08:19:00.000Z",
      "evidence": null,
      "artifact_path": null,
      "md5": null
    },
    {
      "event_id": 18,
      "task_id": 5,
      "goal_id": 5,
      "request_id": 5,
      "actor": "D3",
      "action": "accepted",
      "detail": "领取任务",
      "ts": "2026-01-15T08:20:00.000Z",
      "evidence": null,
      "artifact_path": null,
      "md5": null
    },
    {
      "event_id": 19,
      "task_id": 5,
      "goal_id": 5,
      "request_id": 5,
      "actor": "D3",
      "action": "blocked",
      "detail": "等待演示资源释放",
      "ts": "2026-01-15T08:21:00.000Z",
      "evidence": null,
      "artifact_path": null,
      "md5": null
    },
    {
      "event_id": 20,
      "task_id": 6,
      "goal_id": 6,
      "request_id": 6,
      "actor": "A",
      "action": "create",
      "detail": "登记演示需求及任务",
      "ts": "2026-01-15T08:21:00.000Z",
      "evidence": null,
      "artifact_path": null,
      "md5": null
    },
    {
      "event_id": 21,
      "task_id": 6,
      "goal_id": 6,
      "request_id": 6,
      "actor": "A",
      "action": "dispatched",
      "detail": "派发给 C",
      "ts": "2026-01-15T08:22:00.000Z",
      "evidence": null,
      "artifact_path": null,
      "md5": null
    },
    {
      "event_id": 22,
      "task_id": 6,
      "goal_id": 6,
      "request_id": 6,
      "actor": "C",
      "action": "accepted",
      "detail": "领取任务",
      "ts": "2026-01-15T08:24:00.000Z",
      "evidence": null,
      "artifact_path": null,
      "md5": null
    },
    {
      "event_id": 23,
      "task_id": 6,
      "goal_id": 6,
      "request_id": 6,
      "actor": "C",
      "action": "verify",
      "detail": "记录执行状态",
      "ts": "2026-01-15T08:25:00.000Z",
      "evidence": null,
      "artifact_path": null,
      "md5": null
    },
    {
      "event_id": 24,
      "task_id": 4,
      "goal_id": 4,
      "request_id": 4,
      "actor": "G",
      "action": "done",
      "detail": "提交演示结果",
      "ts": "2026-01-15T08:29:00.000Z",
      "evidence": "demo/report-04.txt",
      "artifact_path": null,
      "md5": null
    },
    {
      "event_id": 25,
      "task_id": 4,
      "goal_id": 4,
      "request_id": 4,
      "actor": "E",
      "action": "verified",
      "detail": "独立验收通过",
      "ts": "2026-01-15T08:30:00.000Z",
      "evidence": "demo/check-04.txt",
      "artifact_path": null,
      "md5": null
    }
  ],
  "checks": [
    {
      "check_id": 1,
      "task_id": 4,
      "item": "结果与证据完整性",
      "result": "pass",
      "checked_by": "E",
      "ts": "2026-01-15T08:30:00.000Z",
      "evidence": "demo/check-04.txt"
    }
  ],
  "results": [
    {
      "result_id": 1,
      "task_id": 2,
      "kind": "speed",
      "machine": "12server",
      "model": "DemoModel-1",
      "version": "v1",
      "slot": "D2",
      "metrics": "{\"tokens_s\": 24.0, \"vram_gb\": 18.0, \"latency_s\": 1.6}",
      "source_path": null,
      "md5": null,
      "task_code": "DEMO-02"
    },
    {
      "result_id": 2,
      "task_id": 2,
      "kind": "speed",
      "machine": "12server",
      "model": "DemoModel-2",
      "version": "v1",
      "slot": "D2",
      "metrics": "{\"tokens_s\": 27.1, \"vram_gb\": 19.7, \"latency_s\": 1.5}",
      "source_path": null,
      "md5": null,
      "task_code": "DEMO-02"
    },
    {
      "result_id": 3,
      "task_id": 2,
      "kind": "speed",
      "machine": "12server",
      "model": "DemoModel-1",
      "version": "v2",
      "slot": "D2",
      "metrics": "{\"tokens_s\": 30.2, \"vram_gb\": 21.4, \"latency_s\": 1.4000000000000001}",
      "source_path": null,
      "md5": null,
      "task_code": "DEMO-02"
    },
    {
      "result_id": 4,
      "task_id": 2,
      "kind": "speed",
      "machine": "12server",
      "model": "DemoModel-2",
      "version": "v2",
      "slot": "D2",
      "metrics": "{\"tokens_s\": 33.3, \"vram_gb\": 23.1, \"latency_s\": 1.3}",
      "source_path": null,
      "md5": null,
      "task_code": "DEMO-02"
    }
  ],
  "dispatches": [
    {
      "dispatch_id": 1,
      "request_id": 1,
      "goal_id": 1,
      "task_id": 1,
      "from_seat": "A",
      "to_seat": "F",
      "via": "demo",
      "sent_at": "2026-01-15T08:02:00.000Z",
      "summary": "三栏追溯工作区",
      "msg_ref": 2,
      "recorded_at": "2026-01-15T08:02:00.000Z"
    },
    {
      "dispatch_id": 2,
      "request_id": 2,
      "goal_id": 2,
      "task_id": 2,
      "from_seat": "A",
      "to_seat": "D",
      "via": "demo",
      "sent_at": "2026-01-15T08:06:00.000Z",
      "summary": "推理基线验证",
      "msg_ref": 5,
      "recorded_at": "2026-01-15T08:06:00.000Z"
    },
    {
      "dispatch_id": 3,
      "request_id": 2,
      "goal_id": 2,
      "task_id": 2,
      "from_seat": "D",
      "to_seat": "D2",
      "via": "demo",
      "sent_at": "2026-01-15T08:07:00.000Z",
      "summary": "推理基线验证",
      "msg_ref": 6,
      "recorded_at": "2026-01-15T08:07:00.000Z"
    },
    {
      "dispatch_id": 4,
      "request_id": 4,
      "goal_id": 4,
      "task_id": 4,
      "from_seat": "A",
      "to_seat": "G",
      "via": "demo",
      "sent_at": "2026-01-15T08:14:00.000Z",
      "summary": "结果汇总",
      "msg_ref": 10,
      "recorded_at": "2026-01-15T08:14:00.000Z"
    },
    {
      "dispatch_id": 5,
      "request_id": 5,
      "goal_id": 5,
      "task_id": 5,
      "from_seat": "A",
      "to_seat": "D",
      "via": "demo",
      "sent_at": "2026-01-15T08:18:00.000Z",
      "summary": "单卡资源检查",
      "msg_ref": 13,
      "recorded_at": "2026-01-15T08:18:00.000Z"
    },
    {
      "dispatch_id": 6,
      "request_id": 5,
      "goal_id": 5,
      "task_id": 5,
      "from_seat": "D",
      "to_seat": "D3",
      "via": "demo",
      "sent_at": "2026-01-15T08:19:00.000Z",
      "summary": "单卡资源检查",
      "msg_ref": 14,
      "recorded_at": "2026-01-15T08:19:00.000Z"
    },
    {
      "dispatch_id": 7,
      "request_id": 6,
      "goal_id": 6,
      "task_id": 6,
      "from_seat": "A",
      "to_seat": "C",
      "via": "demo",
      "sent_at": "2026-01-15T08:22:00.000Z",
      "summary": "实验设计",
      "msg_ref": 17,
      "recorded_at": "2026-01-15T08:22:00.000Z"
    }
  ],
  "messages": [
    {
      "msg_id": 1,
      "ts": "2026-01-15T08:00:00.000Z",
      "session_id": "demo-A",
      "session_name": "A",
      "kind": "user",
      "sender": "user",
      "receiver": "A",
      "content": "请调整工作台的需求链路布局",
      "task_id": 1,
      "flow": null,
      "source_file": "synthetic-demo.jsonl",
      "source_line": 1
    },
    {
      "msg_id": 2,
      "ts": "2026-01-15T08:02:00.000Z",
      "session_id": "demo-F",
      "session_name": "F",
      "kind": "agent",
      "sender": "A",
      "receiver": "F",
      "content": "任务指令：三栏追溯工作区",
      "task_id": 1,
      "flow": "send",
      "source_file": "synthetic-demo.jsonl",
      "source_line": 2
    },
    {
      "msg_id": 3,
      "ts": "2026-01-15T08:06:00.000Z",
      "session_id": "demo-A-fork",
      "session_name": "A-fork",
      "kind": "agent",
      "sender": "F",
      "receiver": "A-fork",
      "content": "三栏追溯工作区：running",
      "task_id": 1,
      "flow": "monitor",
      "source_file": "synthetic-demo.jsonl",
      "source_line": 3
    },
    {
      "msg_id": 4,
      "ts": "2026-01-15T08:04:00.000Z",
      "session_id": "demo-A",
      "session_name": "A",
      "kind": "user",
      "sender": "user",
      "receiver": "A",
      "content": "安排一次模型推理基线实验",
      "task_id": 2,
      "flow": null,
      "source_file": "synthetic-demo.jsonl",
      "source_line": 4
    },
    {
      "msg_id": 5,
      "ts": "2026-01-15T08:06:00.000Z",
      "session_id": "demo-D",
      "session_name": "D",
      "kind": "agent",
      "sender": "A",
      "receiver": "D",
      "content": "任务指令：推理基线验证",
      "task_id": 2,
      "flow": "send",
      "source_file": "synthetic-demo.jsonl",
      "source_line": 5
    },
    {
      "msg_id": 6,
      "ts": "2026-01-15T08:07:00.000Z",
      "session_id": "demo-D2",
      "session_name": "D2",
      "kind": "agent",
      "sender": "D",
      "receiver": "D2",
      "content": "任务指令：推理基线验证",
      "task_id": 2,
      "flow": "internal",
      "source_file": "synthetic-demo.jsonl",
      "source_line": 6
    },
    {
      "msg_id": 7,
      "ts": "2026-01-15T08:10:00.000Z",
      "session_id": "demo-A-fork",
      "session_name": "A-fork",
      "kind": "agent",
      "sender": "D2",
      "receiver": "A-fork",
      "content": "推理基线验证：running",
      "task_id": 2,
      "flow": "monitor",
      "source_file": "synthetic-demo.jsonl",
      "source_line": 7
    },
    {
      "msg_id": 8,
      "ts": "2026-01-15T08:08:00.000Z",
      "session_id": "demo-A",
      "session_name": "A",
      "kind": "user",
      "sender": "user",
      "receiver": "A",
      "content": "制定数据清洗检查方案",
      "task_id": 3,
      "flow": null,
      "source_file": "synthetic-demo.jsonl",
      "source_line": 8
    },
    {
      "msg_id": 9,
      "ts": "2026-01-15T08:12:00.000Z",
      "session_id": "demo-A",
      "session_name": "A",
      "kind": "user",
      "sender": "user",
      "receiver": "A",
      "content": "汇总本轮实验与验收记录",
      "task_id": 4,
      "flow": null,
      "source_file": "synthetic-demo.jsonl",
      "source_line": 9
    },
    {
      "msg_id": 10,
      "ts": "2026-01-15T08:14:00.000Z",
      "session_id": "demo-G",
      "session_name": "G",
      "kind": "agent",
      "sender": "A",
      "receiver": "G",
      "content": "任务指令：结果汇总",
      "task_id": 4,
      "flow": "send",
      "source_file": "synthetic-demo.jsonl",
      "source_line": 10
    },
    {
      "msg_id": 11,
      "ts": "2026-01-15T08:18:00.000Z",
      "session_id": "demo-A-fork",
      "session_name": "A-fork",
      "kind": "agent",
      "sender": "G",
      "receiver": "A-fork",
      "content": "结果汇总：verified",
      "task_id": 4,
      "flow": "monitor",
      "source_file": "synthetic-demo.jsonl",
      "source_line": 11
    },
    {
      "msg_id": 12,
      "ts": "2026-01-15T08:16:00.000Z",
      "session_id": "demo-A",
      "session_name": "A",
      "kind": "user",
      "sender": "user",
      "receiver": "A",
      "content": "检查单卡推理资源",
      "task_id": 5,
      "flow": null,
      "source_file": "synthetic-demo.jsonl",
      "source_line": 12
    },
    {
      "msg_id": 13,
      "ts": "2026-01-15T08:18:00.000Z",
      "session_id": "demo-D",
      "session_name": "D",
      "kind": "agent",
      "sender": "A",
      "receiver": "D",
      "content": "任务指令：单卡资源检查",
      "task_id": 5,
      "flow": "send",
      "source_file": "synthetic-demo.jsonl",
      "source_line": 13
    },
    {
      "msg_id": 14,
      "ts": "2026-01-15T08:19:00.000Z",
      "session_id": "demo-D3",
      "session_name": "D3",
      "kind": "agent",
      "sender": "D",
      "receiver": "D3",
      "content": "任务指令：单卡资源检查",
      "task_id": 5,
      "flow": "internal",
      "source_file": "synthetic-demo.jsonl",
      "source_line": 14
    },
    {
      "msg_id": 15,
      "ts": "2026-01-15T08:22:00.000Z",
      "session_id": "demo-A-fork",
      "session_name": "A-fork",
      "kind": "agent",
      "sender": "D3",
      "receiver": "A-fork",
      "content": "资源等待，需协调",
      "task_id": 5,
      "flow": "monitor",
      "source_file": "synthetic-demo.jsonl",
      "source_line": 15
    },
    {
      "msg_id": 16,
      "ts": "2026-01-15T08:20:00.000Z",
      "session_id": "demo-A",
      "session_name": "A",
      "kind": "user",
      "sender": "user",
      "receiver": "A",
      "content": "准备下一轮验证",
      "task_id": 6,
      "flow": null,
      "source_file": "synthetic-demo.jsonl",
      "source_line": 16
    },
    {
      "msg_id": 17,
      "ts": "2026-01-15T08:22:00.000Z",
      "session_id": "demo-C",
      "session_name": "C",
      "kind": "agent",
      "sender": "A",
      "receiver": "C",
      "content": "任务指令：实验设计",
      "task_id": 6,
      "flow": "send",
      "source_file": "synthetic-demo.jsonl",
      "source_line": 17
    },
    {
      "msg_id": 18,
      "ts": "2026-01-15T08:26:00.000Z",
      "session_id": "demo-A-fork",
      "session_name": "A-fork",
      "kind": "agent",
      "sender": "C",
      "receiver": "A-fork",
      "content": "实验设计：verify",
      "task_id": 6,
      "flow": "monitor",
      "source_file": "synthetic-demo.jsonl",
      "source_line": 18
    },
    {
      "msg_id": 19,
      "ts": "2026-01-15T08:42:00.000Z",
      "session_id": "demo-A",
      "session_name": "A",
      "kind": "agent",
      "sender": "A-fork",
      "receiver": "A",
      "content": "关键进展：结果汇总已验收",
      "task_id": 4,
      "flow": "report",
      "source_file": "synthetic-demo.jsonl",
      "source_line": 19
    },
    {
      "msg_id": 20,
      "ts": "2026-01-15T08:43:00.000Z",
      "session_id": "demo-D",
      "session_name": "D",
      "kind": "agent",
      "sender": "A-fork",
      "receiver": "D",
      "content": "督办：协调等待中的演示资源",
      "task_id": 5,
      "flow": "monitor",
      "source_file": "synthetic-demo.jsonl",
      "source_line": 20
    },
    {
      "msg_id": 21,
      "ts": "2026-01-15T08:44:00.000Z",
      "session_id": "demo-F",
      "session_name": "F",
      "kind": "agent",
      "sender": "A",
      "receiver": "F",
      "content": "派发补充指令：核对页面交互",
      "task_id": 1,
      "flow": "send",
      "source_file": "synthetic-demo.jsonl",
      "source_line": 21
    }
  ],
  "v_trace_gaps": [
    {
      "kind": "task_no_dispatch",
      "entity_id": 3
    }
  ],
  "v_request_progress": [
    {
      "request_id": 1,
      "source_session": "demo-A",
      "n_goals": 1,
      "n_tasks": 1
    },
    {
      "request_id": 2,
      "source_session": "demo-A",
      "n_goals": 1,
      "n_tasks": 1
    },
    {
      "request_id": 3,
      "source_session": "demo-C",
      "n_goals": 1,
      "n_tasks": 1
    },
    {
      "request_id": 4,
      "source_session": "demo-A",
      "n_goals": 1,
      "n_tasks": 1
    },
    {
      "request_id": 5,
      "source_session": "demo-A",
      "n_goals": 1,
      "n_tasks": 1
    },
    {
      "request_id": 6,
      "source_session": "demo-A",
      "n_goals": 1,
      "n_tasks": 1
    }
  ],
  "mode": "demo",
  "errors": {},
  "updated_at": "2026-01-15T08:45:00.000Z",
  "gpu": [
    {
      "name": "演示服务器 A · H20",
      "id": "wuhan",
      "cards": [
        {
          "index": 0,
          "name": "H20",
          "total": 96,
          "used": 52.4,
          "util": 62,
          "temp": 58
        }
      ],
      "status": "演示在线"
    },
    {
      "name": "演示服务器 B · 4090",
      "id": "12server",
      "cards": [
        {
          "index": 0,
          "name": "4090",
          "total": 48,
          "used": 21.8,
          "util": 78,
          "temp": 65
        },
        {
          "index": 1,
          "name": "4090",
          "total": 48,
          "used": 16.2,
          "util": 41,
          "temp": 54
        },
        {
          "index": 2,
          "name": "4090",
          "total": 48,
          "used": 0.6,
          "util": 0,
          "temp": 32
        },
        {
          "index": 3,
          "name": "4090",
          "total": 48,
          "used": 0.5,
          "util": 0,
          "temp": 31
        },
        {
          "index": 4,
          "name": "4090",
          "total": 48,
          "used": 33.4,
          "util": 85,
          "temp": 67
        },
        {
          "index": 5,
          "name": "4090",
          "total": 48,
          "used": 0.5,
          "util": 0,
          "temp": 31
        },
        {
          "index": 6,
          "name": "4090",
          "total": 48,
          "used": 0.4,
          "util": 0,
          "temp": 30
        },
        {
          "index": 7,
          "name": "4090",
          "total": 48,
          "used": 0.5,
          "util": 0,
          "temp": 32
        }
      ],
      "status": "演示在线"
    }
  ],
  "versions": [
    {
      "id": "v0",
      "name": "原始样本",
      "description": "示例数据集入口",
      "count": 1200
    },
    {
      "id": "v1",
      "name": "基线样本",
      "description": "清洗和去重后的样本",
      "count": 1080
    },
    {
      "id": "v2",
      "name": "切面聚类",
      "description": "演示分组与聚类标签",
      "count": 960
    },
    {
      "id": "v3",
      "name": "标准化描述",
      "description": "演示结构化文本",
      "count": 900
    },
    {
      "id": "other",
      "name": "基础设施",
      "description": "示例采集与验证配置",
      "count": 8
    },
    {
      "id": "summary",
      "name": "描述归类",
      "description": "演示标签统计",
      "count": 12
    }
  ]
};
