# AITutor 模拟课程数据

这些数据用于在暂时没有真实教材、PPT、试题的情况下支撑 AITutor 原型、报告和答辩演示。

## 文件说明

- `knowledge_base.json`：模拟课程知识片段，可作为 RAG 文档切片。
- `knowledge_graph.json`：课程知识图谱种子节点与关系。
- `quiz_bank.json`：按知识点、难度和布鲁姆层级组织的题库。
- `agent_prompts.json`：多 Agent 的角色提示词。
- `test_questions.json`：用于验证路由、知识点命中和回答质量的测试问题集。
- `evaluation_results.json`：原型阶段测试结果记录。

## 覆盖主题

- 深度学习
- 神经网络
- 反向传播与链式法则
- CNN、RNN、Transformer
- 人工智能思维
- 特征与特征空间
- KNN 知识点与算法
- 提示词工程
- 大模型与生成式 AI
- RAG 与课程助教

## 后续接入方式

1. 将 `knowledge_base.json` 的每条 `content` 作为一个知识片段。
2. 使用 `knowledge_points` 字段进行知识点过滤。
3. 使用 `chapter` 和 `difficulty` 字段控制课程范围与回答难度。
4. 使用 `knowledge_graph.json` 辅助问题路由和前置知识扩展。
5. 使用 `quiz_bank.json` 生成自适应测验。
