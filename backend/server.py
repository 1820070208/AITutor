#!/usr/bin/env python3
"""AITutor backend for DeepSeek-compatible chat completion APIs.

Run:
  python3 backend/server.py

Environment:
  DEEPSEEK_API_KEY=sk-...
  DEEPSEEK_BASE_URL=https://api.deepseek.com
  DEEPSEEK_MODEL=deepseek-chat
"""

from __future__ import annotations

import json
import os
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import urllib.error
import urllib.request


ROOT = Path(__file__).resolve().parents[1]
ENV_PATH = ROOT / "backend" / ".env"
DEFAULT_HOST = "127.0.0.1"
DEFAULT_PORT = 8008


def load_dotenv(path: Path) -> None:
    if not path.exists():
        return
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        os.environ.setdefault(key, value)


def env(name: str, default: str = "") -> str:
    return os.environ.get(name, default).strip()


def json_response(handler: BaseHTTPRequestHandler, status: int, payload: dict) -> None:
    body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    handler.send_response(status)
    handler.send_header("Content-Type", "application/json; charset=utf-8")
    handler.send_header("Content-Length", str(len(body)))
    handler.send_header("Access-Control-Allow-Origin", "*")
    handler.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
    handler.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
    handler.end_headers()
    handler.wfile.write(body)


def read_json(handler: BaseHTTPRequestHandler) -> dict:
    length = int(handler.headers.get("Content-Length", "0") or "0")
    if length <= 0:
        return {}
    raw = handler.rfile.read(length)
    return json.loads(raw.decode("utf-8"))


def build_system_prompt(route: dict) -> str:
    agent = route.get("agent", "课程助教 Agent")
    question_type = route.get("type", "课程问答")
    knowledge = route.get("knowledge", "人工智能导论")
    return (
        f"你是《人工智能导论》课程的{agent}。"
        f"当前问题类型是：{question_type}。相关知识点：{knowledge}。"
        "请面向初学者回答，要求准确、清晰、有教学性。"
        "如果涉及公式，请先讲直觉，再解释符号和推导步骤。"
        "如果涉及代码，请说明算法思想、核心步骤、复杂度和常见错误。"
        "如果涉及概念辨析，请先给一句话区别，再用表格或分点说明。"
        "回答最后给出一句学习建议。不要声称自己访问了真实教材，只能说参考了当前提供的课程片段。"
    )


def build_user_prompt(question: str, route: dict, chunks: list[dict]) -> str:
    context_lines = []
    for index, chunk in enumerate(chunks, start=1):
        title = chunk.get("title", f"片段 {index}")
        content = chunk.get("content", "")
        points = "、".join(chunk.get("knowledge_points", []))
        context_lines.append(f"[片段{index}] {title} | 知识点：{points}\n{content}")
    context = "\n\n".join(context_lines) if context_lines else "当前没有命中课程片段，请基于通用课程知识谨慎回答。"
    return (
        f"学生问题：{question}\n\n"
        f"Supervisor 路由结果：{json.dumps(route, ensure_ascii=False)}\n\n"
        f"可参考课程片段：\n{context}\n\n"
        "请输出最终教学反馈。回答不需要写 JSON。"
    )


def call_deepseek(question: str, route: dict, chunks: list[dict]) -> dict:
    api_key = env("DEEPSEEK_API_KEY")
    if not api_key:
        return {
            "ok": False,
            "error": "DEEPSEEK_API_KEY is not set",
            "answer": "",
        }

    base_url = env("DEEPSEEK_BASE_URL", "https://api.deepseek.com").rstrip("/")
    model = env("DEEPSEEK_MODEL", "deepseek-chat")
    timeout = float(env("DEEPSEEK_TIMEOUT", "30"))
    temperature = float(env("DEEPSEEK_TEMPERATURE", "0.3"))
    url = f"{base_url}/chat/completions"

    payload = {
        "model": model,
        "temperature": temperature,
        "messages": [
            {"role": "system", "content": build_system_prompt(route)},
            {"role": "user", "content": build_user_prompt(question, route, chunks)},
        ],
    }
    body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    request = urllib.request.Request(
        url,
        data=body,
        method="POST",
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        },
    )

    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            data = json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        error_body = exc.read().decode("utf-8", errors="replace")
        return {"ok": False, "error": f"HTTP {exc.code}: {error_body}", "answer": ""}
    except Exception as exc:
        return {"ok": False, "error": str(exc), "answer": ""}

    answer = ""
    try:
        answer = data["choices"][0]["message"]["content"]
    except (KeyError, IndexError, TypeError):
        return {"ok": False, "error": "Unexpected API response", "raw": data, "answer": ""}

    return {
        "ok": True,
        "answer": answer,
        "model": model,
        "usage": data.get("usage", {}),
    }


class AITutorHandler(BaseHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:
        print(f"[AITutor] {self.address_string()} - {format % args}")

    def do_OPTIONS(self) -> None:
        json_response(self, 200, {"ok": True})

    def do_GET(self) -> None:
        if self.path == "/api/health":
            json_response(
                self,
                200,
                {
                    "ok": True,
                    "service": "AITutor backend",
                    "model": env("DEEPSEEK_MODEL", "deepseek-chat"),
                    "has_api_key": bool(env("DEEPSEEK_API_KEY")),
                },
            )
            return
        json_response(self, 404, {"ok": False, "error": "Not found"})

    def do_POST(self) -> None:
        if self.path != "/api/ask":
            json_response(self, 404, {"ok": False, "error": "Not found"})
            return

        try:
            payload = read_json(self)
        except Exception as exc:
            json_response(self, 400, {"ok": False, "error": f"Invalid JSON: {exc}"})
            return

        question = str(payload.get("question", "")).strip()
        route = payload.get("route") or {}
        chunks = payload.get("chunks") or []
        if not question:
            json_response(self, 400, {"ok": False, "error": "question is required"})
            return

        result = call_deepseek(question, route, chunks)
        status = 200 if result.get("ok") else 503
        json_response(self, status, result)


def main() -> None:
    load_dotenv(ENV_PATH)
    host = env("AITUTOR_HOST", DEFAULT_HOST)
    port = int(env("AITUTOR_PORT", str(DEFAULT_PORT)))
    server = ThreadingHTTPServer((host, port), AITutorHandler)
    print(f"AITutor backend running at http://{host}:{port}")
    print("Health check: /api/health")
    server.serve_forever()


if __name__ == "__main__":
    main()
