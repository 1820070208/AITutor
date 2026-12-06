# AITutor 多智能体课程助教

《人工智能导论》课程期末作业项目。一个面向课程答疑的多智能体（Multi-Agent）教学助教原型：前端负责路由展示、答案审查、学习画像、自适应测验和知识图谱可视化，后端可选接入 DeepSeek 兼容的对话接口提供真实模型回答。

## 目录结构

| 路径 | 内容 |
| --- | --- |
| `aitutor_prototype/` | 前端原型，纯 HTML/CSS/JS，无第三方依赖，双击 `index.html` 即可运行 |
| `backend/` | Python 后端，转发 DeepSeek 兼容 API，避免在浏览器代码中暴露密钥 |
| `data/` | 模拟课程数据：知识片段、知识图谱种子、题库、Agent 提示词、测试问题集与测试结果 |

> 课程论文与演示视频不包含在本仓库中。

## 已实现的功能

**前端原型**
- 学生问题输入与示例问题
- Supervisor Agent 路由展示（数学推导 / 算法实现 / 概念辨析 / 测验生成四类）
- 答案审查 Agent 状态展示
- 学习画像与推荐路径更新
- 自适应测验页面
- 课程知识图谱演示页面，支持筛选与点击查看详情
- 模拟 RAG 知识片段命中展示
- Agent 调用日志
- 系统测试问题集页面与测试结果汇总

**后端**
- `POST /api/ask` 调用 DeepSeek 兼容对话接口
- `GET /api/health` 健康检查
- 前端优先尝试后端，后端未启动或未配置密钥时自动回退到本地模拟回答

## 快速开始

### 方式一：只跑前端（无需任何配置）

直接用浏览器打开：

```text
aitutor_prototype/index.html
```

前端通过 `data.js` 读取模拟课程数据，全部功能可离线演示。

### 方式二：接入真实模型

```bash
cp backend/.env.example backend/.env
# 编辑 backend/.env，填入你的 DEEPSEEK_API_KEY
python3 backend/server.py
```

服务默认监听 `http://127.0.0.1:8008`，健康检查 `http://127.0.0.1:8008/api/health`。

后端仅使用 Python 标准库，无需安装第三方依赖。

## 环境要求

- 前端：现代浏览器（Chrome / Edge / Safari / Firefox）
- 后端：Python 3.9+，无第三方依赖

## 权限与数据处理

- 前端原型不发起任何外部网络请求（未配置后端时），所有数据来自本地 `data.js`。
- 配置后端后，前端会向 `127.0.0.1:8008` 发送用户输入的问题、路由结果和命中的知识片段；后端再转发到 `DEEPSEEK_BASE_URL`（默认 `https://api.deepseek.com`）。
- API Key 只存在于服务端 `backend/.env`，不会进入浏览器代码，也**不应提交到仓库**（已在 `.gitignore` 中排除）。
- 本项目不收集、不存储用户账号信息。

## 测试边界

- 已完成：前端原型在浏览器中的功能演示，以及 `data/test_questions.json` 对应的路由与知识点命中验证，结果记录在 `data/evaluation_results.json`。
- 未做自动化测试：本仓库没有 CI 配置和单元测试套件，功能验证依赖人工浏览器演示。
- 后端真实模型调用依赖你自己的 API Key 和网络环境，仓库内未做端到端验证。

## 数据说明

`data/` 下的课程知识片段、知识图谱、题库和测试问题均为**模拟数据**，用于在缺少真实教材、PPT、试题时支撑原型演示和答辩，不来自任何真实课程教材。

## 后续升级方向

- 接入课程 PDF / PPT 的真实 RAG 检索
- 将静态路由规则替换为真实 LLM Supervisor
- 使用 Neo4j 或 JSON 图谱数据驱动知识图谱
- 持久化学生答题记录并更新学习画像

## 许可

见 [LICENSE](LICENSE)。
