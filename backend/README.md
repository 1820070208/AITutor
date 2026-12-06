# AITutor Backend

This backend lets the AITutor frontend call a DeepSeek-compatible chat API without exposing the API key in browser code.

## 1. Configure API key

Copy:

```bash
cp backend/.env.example backend/.env
```

Then edit `backend/.env`:

```bash
DEEPSEEK_API_KEY=your_real_key
```

## 2. Start backend

```bash
python3 backend/server.py
```

Default address:

```text
http://127.0.0.1:8008
```

Health check:

```text
http://127.0.0.1:8008/api/health
```

## 3. Use with frontend

Open:

```text
aitutor_prototype/index.html
```

The frontend will first try:

```text
http://127.0.0.1:8008/api/ask
```

If the backend is not running or the API key is missing, the frontend falls back to the existing local simulated answer.

## API

### POST `/api/ask`

Request:

```json
{
  "question": "反向传播和梯度下降有什么关系？",
  "route": {
    "type": "数学推导",
    "agent": "数学推导 Agent",
    "knowledge": "逻辑回归、交叉熵、梯度下降"
  },
  "chunks": []
}
```

Response:

```json
{
  "ok": true,
  "answer": "模型生成的教学反馈",
  "model": "deepseek-chat",
  "usage": {}
}
```
