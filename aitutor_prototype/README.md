# AITutor 多智能体课程助教原型

这是《人工智能导论》项目二的第一版可演示原型。它不依赖后端和第三方库，直接打开 `index.html` 即可运行。

项目整体说明见仓库根目录 `README.md`。

## 已实现

- 学生问题输入与示例问题
- Supervisor Agent 路由展示
- 数学推导、算法实现、概念辨析、测验生成四类回答模板
- 答案审查 Agent 状态展示
- 学习画像与推荐路径更新
- 自适应测验页面
- 课程知识图谱演示页面
- 模拟 RAG 知识片段命中展示
- 使用模拟题库生成测验卡片
- Agent 调用日志
- 系统测试问题集页面
- 测试结果汇总卡片，包括测试用例数、通过数量、RAG 命中和通过率
- 可筛选、可点击的知识图谱详情面板

## 后续升级方向

- 接入课程 PDF/PPT 的 RAG 检索
- 将静态路由规则替换为真实 LLM Supervisor
- 使用 Neo4j 或 JSON 图谱数据驱动知识图谱
- 保存学生答题记录并更新学习画像
- 启动 `backend/server.py` 并配置 DeepSeek API Key 后，可优先使用真实模型回答

## 暂无课程数据时可继续做的部分

- 完善 Agent 输入输出规范
- 扩展静态知识图谱种子
- 准备答辩演示脚本
- 撰写项目报告初稿
- 增加原型中的 Agent 调用日志和学习画像交互

## 数据来源

原型通过 `data.js` 读取模拟课程数据。该文件由 `data/knowledge_base.json`、`data/knowledge_graph.json`、`data/quiz_bank.json` 和 `data/agent_prompts.json` 汇总生成，方便直接打开 HTML 时使用。

测试问题来自 `data/test_questions.json`，可在页面顶部“测试”标签中查看并载入。

测试结果记录在 `data/evaluation_results.json` 中。
