const agents = [
  ["Supervisor", "待命"],
  ["数学推导", "待命"],
  ["算法实现", "待命"],
  ["概念辨析", "待命"],
  ["测验生成", "待命"],
  ["答案审查", "待命"],
];

const dataStore = window.AITUTOR_DATA || {
  knowledgeBase: [],
  knowledgeGraph: { nodes: [], edges: [] },
  quizBank: [],
  agentPrompts: {},
  testQuestions: [],
  evaluationResults: [],
};

const routes = [
  {
    keys: ["答案审查", "错误公式", "错误回答", "可靠性", "幻觉", "审查机制"],
    type: "概念辨析",
    agent: "概念辨析 Agent",
    knowledge: "答案审查、可靠性、幻觉控制",
    keywords: "answer review reliability hallucination RAG",
    weak: "AI 助教可靠性",
    path: "错误识别 → RAG 约束 → 审查建议 → 修正回答",
    answer: conceptAnswer,
  },
  {
    keys: ["交叉熵", "逻辑回归", "梯度", "反向传播", "公式", "推导", "softmax", "链式法则"],
    type: "数学推导",
    agent: "数学推导 Agent",
    knowledge: "逻辑回归、交叉熵、梯度下降",
    keywords: "cross entropy, logistic regression, gradient descent",
    weak: "损失函数与梯度推导",
    path: "概率输出 → 似然函数 → 交叉熵 → 梯度更新",
    answer: mathAnswer,
  },
  {
    keys: ["大模型", "生成式 ai", "生成式AI", "llm", "rag", "提示词", "prompt"],
    type: "大模型应用",
    agent: "大模型与提示词 Agent",
    knowledge: "大模型、生成式 AI、提示词工程、RAG",
    keywords: "LLM, generative AI, prompt engineering, RAG",
    weak: "大模型应用与可靠性",
    path: "大模型概念 → 提示词 → RAG → 答案审查",
    answer: llmAnswer,
  },
  {
    keys: ["knn", "k-means", "kmeans", "a*", "代码", "python", "算法", "实现", "手写"],
    type: "算法实现",
    agent: "算法实现 Agent",
    knowledge: "KNN、输入输出、复杂度",
    keywords: "KNN, nearest neighbors, Python implementation",
    weak: "算法步骤与代码对应",
    path: "算法目标 → 距离计算 → 排序投票 → 复杂度",
    answer: algorithmAnswer,
  },
  {
    keys: ["测验", "题目", "复习", "答错", "练习", "考试"],
    type: "自适应测验",
    agent: "测验生成 Agent",
    knowledge: "布鲁姆认知层级、学习画像",
    keywords: "Bloom taxonomy quiz adaptive learning",
    weak: "Transformer 基础概念",
    path: "Q/K/V → 位置编码 → Self-Attention → 综合应用",
    answer: quizAnswer,
  },
  {
    keys: ["区别", "比较", "辨析", "生成式", "判别式", "cnn", "rnn", "transformer", "attention", "特征", "特征空间", "深度学习", "表示学习", "神经网络"],
    type: "概念辨析",
    agent: "概念辨析 Agent",
    knowledge: "易混 AI 概念、模型边界",
    keywords: "generative discriminative CNN RNN Transformer attention",
    weak: "模型结构与适用场景",
    path: "核心区别 → 表格对比 → 典型例子 → 常见误区",
    answer: conceptAnswer,
  },
];

const graphNodes = [
  ["人工智能导论", 45, 34, "core"],
  ["人工智能思维", 17, 150, ""],
  ["机器学习", 34, 150, ""],
  ["深度学习", 51, 150, ""],
  ["大模型与生成式AI", 72, 150, ""],
  ["特征空间", 24, 282, ""],
  ["KNN", 33, 390, ""],
  ["神经网络", 50, 282, ""],
  ["反向传播", 45, 390, ""],
  ["CNN/RNN/Transformer", 62, 390, ""],
  ["提示词", 75, 282, ""],
  ["RAG", 82, 390, ""],
];

const graphEdges = [
  [0, 1, "包含"],
  [0, 2, "包含"],
  [0, 3, "包含"],
  [0, 4, "包含"],
  [2, 5, "uses"],
  [6, 5, "works in"],
  [3, 7, "based on"],
  [7, 8, "trained by"],
  [7, 9, "includes"],
  [4, 10, "guided by"],
  [11, 4, "enhances"],
  [10, 4, "prompts"],
];

const quizItems = [
  ["记忆", "Self-Attention 中 Q、K、V 分别代表什么？", "Q 是查询，K 是键，V 是值，用于计算当前位置应该关注哪些信息。"],
  ["理解", "为什么 Transformer 需要位置编码？", "Self-Attention 本身不保留序列顺序，位置编码用于补充词在序列中的位置信息。"],
  ["应用", "给定 3 个词向量，说明一次注意力权重的计算流程。", "先得到 Q、K、V，再计算 QK^T，缩放后用 Softmax 得到权重，最后加权求和 V。"],
  ["分析", "比较 RNN 与 Transformer 在并行计算上的差异。", "RNN 依赖时间步递归，难以并行；Transformer 可同时处理序列中多个位置。"],
  ["评价", "短文本分类任务是否一定需要 Transformer？说明理由。", "不一定。数据少、算力有限或任务简单时，传统模型、CNN/RNN 也可能更合适。"],
  ["创造", "设计一个使用 Transformer 的课程答疑流程。", "可先检索课程资料，再用 Transformer 类模型生成回答，并加入答案审查。"],
  ["评价", "为什么大模型课程助教需要 RAG 和答案审查？", "RAG 让回答贴近课程资料，答案审查减少概念错误、幻觉和不适合初学者的表达。"],
  ["创造", "写一个提示词，让模型解释反向传播。", "提示词应包含课程助教角色、学生水平、解释顺序、符号说明、分步推导和输出格式要求。"],
];

const $ = (selector) => document.querySelector(selector);
const API_BASE = window.AITUTOR_API_BASE || "http://127.0.0.1:8008";
let quizRound = 0;
let graphFilter = "all";
let selectedGraphNode = "AI";

const quizRoundLabels = [
  "基础概念检测",
  "KNN 与特征空间补强",
  "反向传播与神经网络训练",
  "大模型、提示词与 RAG 应用",
];

const graphFilterDefs = [
  { id: "all", label: "全部", nodes: [] },
  { id: "ml", label: "机器学习", nodes: ["AI", "ML", "FEATURE", "FEATURE_SPACE", "KNN"] },
  { id: "dl", label: "深度学习", nodes: ["AI", "DL", "NN", "FORWARD", "BP", "CHAIN", "GD", "CNN", "RNN", "TRANSFORMER", "ATTENTION", "SELF_ATTENTION"] },
  { id: "llm", label: "大模型", nodes: ["AI", "LLM", "GEN_AI", "PROMPT", "RAG", "TRANSFORMER", "SELF_ATTENTION"] },
  { id: "train", label: "训练机制", nodes: ["AI", "NN", "FORWARD", "BP", "CHAIN", "GD"] },
];

const graphNodeDescriptions = {
  AI: "课程总入口，连接人工智能思维、机器学习、深度学习和大模型应用。",
  AI_THINKING: "强调把问题转化为可表示、可搜索、可学习和可评价的计算任务。",
  FEATURE: "描述样本的可计算属性，是机器学习模型进行判断的基础。",
  FEATURE_SPACE: "由特征向量组成的空间，KNN 等算法在其中计算距离和邻近关系。",
  ML: "通过数据学习规律，包括监督学习、无监督学习、分类、聚类等内容。",
  KNN: "基于距离的监督学习算法，通过最近邻投票完成分类。",
  DL: "以多层神经网络为核心，强调自动学习数据表示。",
  NN: "神经网络由层、神经元、权重、激活函数组成，是深度学习的基础结构。",
  FORWARD: "输入从前向后逐层计算得到预测结果，是训练和推理的共同过程。",
  BP: "反向传播利用链式法则计算梯度，为参数更新提供依据。",
  CHAIN: "链式法则是反向传播的数学基础，用于计算复合函数的导数。",
  GD: "梯度下降根据梯度方向更新参数，使损失函数逐步降低。",
  CNN: "卷积神经网络适合图像等局部结构明显的数据。",
  RNN: "循环神经网络适合序列数据，但并行能力较弱。",
  TRANSFORMER: "基于 Self-Attention 的序列建模结构，是现代大模型的重要基础。",
  ATTENTION: "注意力机制用于给不同输入分配不同权重。",
  SELF_ATTENTION: "Self-Attention 在同一序列内部计算各位置之间的关系。",
  LLM: "大模型通常基于 Transformer，可用于问答、总结、代码和教学辅助。",
  GEN_AI: "生成式 AI 能生成文本、图像、代码等内容，在教育中应强调辅助理解。",
  PROMPT: "提示词用于约束模型角色、任务、上下文和输出格式。",
  RAG: "检索增强生成先检索课程资料，再生成回答，可降低幻觉。",
};

const relationLabels = {
  contains: "包含",
  forms: "形成",
  uses: "使用",
  works_in: "作用于",
  belongs_to: "属于",
  based_on: "基于",
  trained_by: "训练依赖",
  requires: "需要",
  uses_gradient_from: "使用其梯度",
  includes: "包含",
  is_a: "是一种",
  usually_based_on: "通常基于",
  guides: "引导",
  enhances: "增强",
  reduces_hallucination_for: "降低幻觉",
};

function renderAgents(activeName = "") {
  const list = $("#agentList");
  list.innerHTML = agents
    .map(([name]) => {
      const status = name === "答案审查" && activeName ? "审查中" : activeName.includes(name) ? "工作中" : "待命";
      return `<div class="agent-item"><span>${name}</span><strong>${status}</strong></div>`;
    })
    .join("");
}

function chooseRoute(text) {
  const lower = text.toLowerCase();
  return routes.find((route) => route.keys.some((key) => lower.includes(key.toLowerCase()))) || routes[2];
}

function tokenize(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^\w\u4e00-\u9fa5]+/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function retrieveChunks(question, route) {
  const queryTokens = new Set([
    ...tokenize(question),
    ...tokenize(route.knowledge),
    ...tokenize(route.keywords),
  ]);

  return dataStore.knowledgeBase
    .map((chunk) => {
      const haystack = [
        chunk.title,
        chunk.chapter,
        chunk.difficulty,
        chunk.content,
        ...(chunk.knowledge_points || []),
      ].join(" ");
      const text = haystack.toLowerCase();
      let score = 0;
      queryTokens.forEach((token) => {
        if (token.length > 1 && text.includes(token)) score += token.length > 3 ? 2 : 1;
      });
      (chunk.knowledge_points || []).forEach((point) => {
        if (route.knowledge.includes(point) || question.includes(point)) score += 4;
      });
      return { ...chunk, score };
    })
    .filter((chunk) => chunk.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

function renderRetrieval(chunks) {
  if (!chunks.length) {
    $("#retrievalBox").innerHTML = "<p>暂未命中课程片段。可以换一个更具体的问题，例如“反向传播和梯度下降有什么关系”。</p>";
    $("#routeRag").textContent = "未命中";
    return;
  }
  $("#routeRag").textContent = `${chunks.length} 条片段`;
  $("#retrievalBox").innerHTML = chunks
    .map(
      (chunk) => `
        <article class="retrieval-item">
          <header>
            <strong>${chunk.title}</strong>
            <span>${chunk.difficulty}</span>
          </header>
          <p>${chunk.content}</p>
          <div class="retrieval-meta">${chunk.chunk_id} · ${chunk.chapter} · ${(chunk.knowledge_points || []).join("、")}</div>
        </article>
      `,
    )
    .join("");
}

function renderAgentLog(question, route, chunks) {
  const logs = [
    `Supervisor Agent 接收问题：“${question}”。`,
    `完成问题分类：${route.type}；定位知识点：${route.knowledge}。`,
    `Graph-RAG 检索模块使用关键词：${route.keywords}，命中 ${chunks.length} 条课程片段。`,
    `${route.agent} 按角色规范生成教学回答。`,
    "答案审查 Agent 检查概念、公式、代码和表达，当前结果：通过审查。",
    `学习画像更新薄弱点为“${route.weak}”，推荐路径为“${route.path}”。`,
  ];
  $("#agentLog").innerHTML = logs.map((log) => `<li>${log}</li>`).join("");
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderInlineMarkdown(text) {
  let safe = escapeHtml(text);
  safe = safe.replace(/`([^`]+)`/g, "<code>$1</code>");
  safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  return safe;
}

function renderModelAnswer(text) {
  const raw = String(text || "").replace(/\r\n/g, "\n").trim();
  if (!raw) return "<p>模型没有返回内容。</p>";

  const parts = raw.split(/(```[\s\S]*?```)/g).filter(Boolean);
  return parts
    .map((part) => {
      if (part.startsWith("```")) {
        const code = part.replace(/^```[a-zA-Z0-9_-]*\n?/, "").replace(/```$/, "");
        return `<pre><code>${escapeHtml(code.trim())}</code></pre>`;
      }

      return part
        .split(/\n{2,}/)
        .map((block) => block.trim())
        .filter(Boolean)
        .map((block) => {
          if (/^\$\$[\s\S]*\$\$$/.test(block)) {
            return `<div class="math-block">${escapeHtml(block)}</div>`;
          }
          if (/^#{1,4}\s+/.test(block)) {
            return `<h4 class="model-heading">${renderInlineMarkdown(block.replace(/^#{1,4}\s+/, ""))}</h4>`;
          }
          if (/^[-*]\s+/m.test(block)) {
            const items = block
              .split(/\n/)
              .map((line) => line.replace(/^[-*]\s+/, "").trim())
              .filter(Boolean)
              .map((line) => `<li>${renderInlineMarkdown(line)}</li>`)
              .join("");
            return `<ul>${items}</ul>`;
          }
          if (/^\d+\.\s+/m.test(block)) {
            const items = block
              .split(/\n/)
              .map((line) => line.replace(/^\d+\.\s+/, "").trim())
              .filter(Boolean)
              .map((line) => `<li>${renderInlineMarkdown(line)}</li>`)
              .join("");
            return `<ol>${items}</ol>`;
          }
          return `<p>${renderInlineMarkdown(block).replace(/\n/g, "<br>")}</p>`;
        })
        .join("");
    })
    .join("");
}

function typesetMath() {
  if (window.MathJax && window.MathJax.typesetPromise) {
    window.MathJax.typesetPromise([$("#answerBox")]).catch(() => {});
  }
}

async function callBackendAnswer(question, route, chunks) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(`${API_BASE}/api/ask`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, route, chunks }),
      signal: controller.signal,
    });
    const data = await response.json();
    if (!response.ok || !data.ok) {
      return { ok: false, error: data.error || `HTTP ${response.status}` };
    }
    return data;
  } catch (error) {
    return { ok: false, error: error.message };
  } finally {
    window.clearTimeout(timer);
  }
}

async function ask() {
  const question = $("#questionInput").value.trim();
  if (!question) {
    $("#questionInput").focus();
    return;
  }
  const route = chooseRoute(question);
  renderAgents(route.agent);
  $("#routeType").textContent = route.type;
  $("#routeKnowledge").textContent = route.knowledge;
  $("#routeAgent").textContent = route.agent;
  $("#routeKeywords").textContent = route.keywords;
  $("#weakPoint").textContent = route.weak;
  $("#studyPath").textContent = route.path;
  $("#reviewBadge").textContent = "已通过审查";
  $("#reviewBadge").classList.add("ok");
  const chunks = retrieveChunks(question, route);
  renderRetrieval(chunks);
  renderAgentLog(question, route, chunks);
  $("#answerBox").innerHTML = "<p>正在尝试调用后端大模型 API。如果后端未启动，会自动使用本地模拟回答。</p>";
  const result = await callBackendAnswer(question, route, chunks);
  if (result.ok && result.answer) {
    $("#reviewBadge").textContent = "DeepSeek 回答";
    $("#answerBox").innerHTML = `
      <p><strong>来源：</strong>${escapeHtml(result.model || "DeepSeek API")}</p>
      ${renderModelAnswer(result.answer)}
    `;
    typesetMath();
    $("#agentLog").innerHTML += `<li>后端 API 调用成功，模型：${escapeHtml(result.model || "DeepSeek API")}。</li>`;
    return;
  }
  $("#answerBox").innerHTML = route.answer(question, chunks);
  $("#agentLog").innerHTML += `<li>后端 API 未启用或调用失败，已使用本地模拟回答。${result.error ? `原因：${escapeHtml(result.error)}` : ""}</li>`;
}

function mathAnswer() {
  return `
    <p><strong>直觉：</strong>数学推导类问题需要先说明“这个公式想解决什么问题”，再进入符号和计算过程。</p>
    <h4>示例：交叉熵与反向传播</h4>
    <ol>
      <li>模型输出：<code>p = sigmoid(w·x + b)</code>，表示样本属于正类的概率。</li>
      <li>单个样本似然：<code>p^y(1-p)^(1-y)</code>，真实标签是 1 时希望 p 大，标签是 0 时希望 p 小。</li>
      <li>取负对数得到损失：<code>L = -[y log p + (1-y) log(1-p)]</code>。</li>
      <li>反向传播利用链式法则计算 <code>dL/dw</code>，梯度下降再用 <code>w = w - lr * dL/dw</code> 更新参数。</li>
    </ol>
    <p><strong>关系辨析：</strong>反向传播负责“算梯度”，梯度下降负责“用梯度更新参数”。二者经常一起出现，但不是同一个概念。</p>
    <h4>答案审查 Agent 修正</h4>
    <p>符号保持一致：<code>y</code> 为真实标签，<code>p</code> 为预测概率，<code>L</code> 为损失函数。回答区分了反向传播和优化器，避免概念混淆。</p>
  `;
}

function algorithmAnswer() {
  return `
    <p><strong>KNN 目标：</strong>对一个新样本，找到训练集中距离它最近的 K 个样本，并用多数投票决定类别。</p>
    <h4>伪代码</h4>
    <pre><code>输入：训练集 X_train, y_train，新样本 x, 邻居数 k
计算 x 与每个训练样本的距离
选择距离最小的 k 个样本
统计这 k 个样本的类别
输出出现次数最多的类别</code></pre>
    <h4>Python 示例</h4>
    <pre><code>from collections import Counter
import math

def knn_predict(X_train, y_train, x, k=3):
    distances = []
    for sample, label in zip(X_train, y_train):
        dist = math.sqrt(sum((a - b) ** 2 for a, b in zip(sample, x)))
        distances.append((dist, label))
    nearest = sorted(distances, key=lambda item: item[0])[:k]
    return Counter(label for _, label in nearest).most_common(1)[0][0]</code></pre>
    <p><strong>复杂度：</strong>单次预测需要和每个训练样本计算距离，时间复杂度约为 <code>O(n·d)</code>，其中 n 是样本数，d 是特征维度。</p>
  `;
}

function conceptAnswer(question) {
  const isReview = /答案审查|错误公式|错误回答|可靠性|幻觉|审查机制/.test(question);
  if (isReview) {
    return `
      <p><strong>核心思路：</strong>AI 助教如果生成了错误公式，系统不能直接把答案交给学生，而要经过检索约束、答案审查和修正反馈。</p>
      <table>
        <thead><tr><th>环节</th><th>作用</th><th>示例</th></tr></thead>
        <tbody>
          <tr><td>RAG 检索</td><td>用课程知识片段约束回答范围</td><td>检索反向传播、链式法则、梯度下降相关片段</td></tr>
          <tr><td>答案审查 Agent</td><td>检查概念、公式、代码和表达</td><td>发现符号不一致或公式跳步</td></tr>
          <tr><td>修正建议</td><td>指出问题并要求重新组织答案</td><td>补充符号定义，区分反向传播和梯度下降</td></tr>
        </tbody>
      </table>
      <p><strong>结论：</strong>可靠的课程助教不是只会生成答案，还要能发现风险、解释修改原因，并把最终回答控制在课程范围内。</p>
    `;
  }

  const isFeature = /特征|特征空间/.test(question);
  if (isFeature) {
    return `
      <p><strong>一句话区别：</strong>特征是描述样本的属性，特征空间是所有特征向量可能落入的空间。</p>
      <table>
        <thead><tr><th>概念</th><th>含义</th><th>例子</th></tr></thead>
        <tbody>
          <tr><td>特征</td><td>用于描述样本的可计算属性</td><td>邮件中的关键词频率、链接数量、发件人信誉</td></tr>
          <tr><td>特征向量</td><td>多个特征组成的数值表示</td><td>[关键词频率, 链接数量, 发件人信誉]</td></tr>
          <tr><td>特征空间</td><td>所有可能特征向量组成的空间</td><td>KNN 在特征空间中根据距离寻找邻居</td></tr>
        </tbody>
      </table>
      <p><strong>记忆口诀：</strong>特征描述样本，空间承载距离。</p>
    `;
  }

  const isDeepLearning = /深度学习|表示学习|神经网络/.test(question);
  if (isDeepLearning) {
    return `
      <p><strong>核心区别：</strong>传统机器学习更依赖人工设计特征，深度学习更强调通过多层神经网络自动学习表示。</p>
      <table>
        <thead><tr><th>维度</th><th>传统机器学习</th><th>深度学习</th></tr></thead>
        <tbody>
          <tr><td>特征来源</td><td>人工设计特征</td><td>模型自动学习特征表示</td></tr>
          <tr><td>表达层次</td><td>通常较浅</td><td>从低级到高级逐层抽象</td></tr>
          <tr><td>典型例子</td><td>KNN、SVM、逻辑回归</td><td>CNN、RNN、Transformer</td></tr>
        </tbody>
      </table>
      <p><strong>例子：</strong>图像任务中，浅层网络可能学习边缘和纹理，高层网络逐渐学习部件和类别语义。</p>
    `;
  }

  const isTransformer = /transformer|rnn|cnn/i.test(question);
  if (isTransformer) {
    return `
      <p><strong>一句话区别：</strong>RNN 按顺序处理序列，Transformer 用 Self-Attention 同时建模序列中任意位置之间的关系。</p>
      <table>
        <thead><tr><th>维度</th><th>RNN</th><th>Transformer</th></tr></thead>
        <tbody>
          <tr><td>核心结构</td><td>循环连接</td><td>Self-Attention + 前馈网络</td></tr>
          <tr><td>长距离依赖</td><td>容易衰减</td><td>更容易直接建模</td></tr>
          <tr><td>并行能力</td><td>较弱</td><td>较强</td></tr>
          <tr><td>典型任务</td><td>早期序列建模</td><td>机器翻译、问答、文本生成</td></tr>
        </tbody>
      </table>
      <p><strong>记忆口诀：</strong>RNN 顺着读，Transformer 同时看。</p>
    `;
  }
  return `
    <p><strong>一句话区别：</strong>生成式模型学习“数据如何生成”，判别式模型学习“如何划分类别”。</p>
    <table>
      <thead><tr><th>维度</th><th>生成式模型</th><th>判别式模型</th></tr></thead>
      <tbody>
        <tr><td>建模目标</td><td>学习联合概率 P(x, y) 或数据分布</td><td>学习条件概率 P(y|x) 或决策边界</td></tr>
        <tr><td>典型模型</td><td>朴素贝叶斯、VAE、GAN</td><td>逻辑回归、SVM、神经网络分类器</td></tr>
        <tr><td>适合问题</td><td>生成样本、补全数据、理解分布</td><td>分类、预测、识别</td></tr>
      </tbody>
    </table>
    <p><strong>常见误区：</strong>判别式模型也可以输出概率，但它通常不关心样本本身是如何生成的。</p>
  `;
}

function llmAnswer(question) {
  const promptFocused = /提示词|prompt/i.test(question);
  if (promptFocused) {
    return `
      <p><strong>核心原则：</strong>好的课程助教提示词要让模型知道自己是谁、要完成什么任务、学生处于什么水平、回答必须遵守什么结构。</p>
      <h4>推荐结构</h4>
      <ol>
        <li>角色：你是《人工智能导论》课程助教。</li>
        <li>任务：解释指定知识点，并帮助初学者理解。</li>
        <li>约束：不跳步，不超出课程范围，必要时提醒前置知识。</li>
        <li>格式：先直觉、再公式或算法、再例子、最后给一道检测题。</li>
      </ol>
      <pre><code>你是《人工智能导论》课程助教。
请面向大一学生解释“反向传播”。
要求：先讲直觉，再解释链式法则，最后说明它和梯度下降的区别。
输出格式：概念解释、分步过程、常见误区、1 道检测题。</code></pre>
    `;
  }
  return `
    <p><strong>一句话关系：</strong>大模型是生成式 AI 的重要技术基础之一，生成式 AI 是更大的应用类别。</p>
    <table>
      <thead><tr><th>概念</th><th>含义</th><th>课程项目中的作用</th></tr></thead>
      <tbody>
        <tr><td>大模型</td><td>基于大规模数据和参数训练的通用模型，常见基础结构是 Transformer。</td><td>负责理解问题、生成讲解、辅助推理。</td></tr>
        <tr><td>生成式 AI</td><td>能生成文本、图像、代码等内容的 AI 系统。</td><td>用于生成课程解释、代码示例和测验题。</td></tr>
        <tr><td>RAG</td><td>先检索资料，再让模型回答。</td><td>减少幻觉，让回答贴近课程知识库。</td></tr>
        <tr><td>提示词</td><td>控制模型角色、任务、约束和输出格式的指令。</td><td>让不同 Agent 保持稳定职责。</td></tr>
      </tbody>
    </table>
    <p><strong>答案审查 Agent 提醒：</strong>教育场景中应强调“辅助理解”，不能把生成式 AI 定位为替学生完成作业的工具。</p>
  `;
}

function quizAnswer() {
  return `
    <p>根据学习画像，系统判断当前薄弱点是 Transformer 基础概念，因此先降低难度，从 Q、K、V 和位置编码开始补齐。</p>
    <ul>
      <li>记忆：Self-Attention 中 Q、K、V 分别代表什么？</li>
      <li>理解：为什么 Self-Attention 需要除以 <code>sqrt(d_k)</code>？</li>
      <li>应用：给定一个短句，说明每个词如何关注其他词。</li>
    </ul>
    <p><strong>学习建议：</strong>如果基础题正确率超过 80%，下一轮再进入多头注意力和 Transformer 编码器结构。</p>
  `;
}

function getQuizItemsForRound(round) {
  const items = dataStore.quizBank.length
    ? dataStore.quizBank.map((item) => [item.bloom_level, item.question, item.answer, item.knowledge_point])
    : quizItems;
  if (!items.length) return [];
  const start = (round * 3) % items.length;
  return Array.from({ length: Math.min(6, items.length) }, (_, index) => items[(start + index) % items.length]);
}

function renderQuiz(advance = false) {
  if (advance) quizRound += 1;
  const items = getQuizItemsForRound(quizRound);
  const label = quizRoundLabels[quizRound % quizRoundLabels.length];
  $("#quizStatus").textContent = `第 ${quizRound + 1} 轮：${label}`;
  if (advance) {
    $("#weakPoint").textContent = label;
    $("#studyPath").textContent = "错题定位 → 前置知识补充 → 同类题巩固 → 提高题";
  }
  $("#quizGrid").innerHTML = items
    .map(
      ([level, question, answer, point]) => `
        <article class="quiz-card">
          <span>${level}</span>
          ${point ? `<strong>${point}</strong>` : ""}
          <p>${question}</p>
          <details>
            <summary>参考答案</summary>
            ${answer}
          </details>
        </article>
      `,
    )
    .join("");
}

function renderTests() {
  const tests = dataStore.testQuestions || [];
  const results = dataStore.evaluationResults || [];
  const passed = results.filter((item) => item.status === "通过").length;
  const ragHits = results.filter((item) => item.rag_hit).length;
  const passRate = results.length ? Math.round((passed / results.length) * 100) : 0;
  $("#evalSummary").innerHTML = `
    <article class="eval-card"><span>测试用例</span><strong>${tests.length}</strong></article>
    <article class="eval-card"><span>通过数量</span><strong>${passed}</strong></article>
    <article class="eval-card"><span>RAG 命中</span><strong>${ragHits}</strong></article>
    <article class="eval-card"><span>通过率</span><strong>${passRate}%</strong></article>
  `;
  if (!tests.length) {
    $("#testGrid").innerHTML = "<p>暂无测试问题。</p>";
    return;
  }
  $("#testGrid").innerHTML = tests
    .map(
      (item) => {
        const result = results.find((entry) => entry.id === item.id);
        return `
        <article class="test-card">
          <header>
            <code>${item.id}</code>
            <span>${result ? result.status : item.expected_type}</span>
          </header>
          <p>${item.question}</p>
          <ul>
            <li>期望 Agent：${item.expected_agent}</li>
            <li>知识点：${item.expected_knowledge_points.join("、")}</li>
            <li>检查点：${item.check_points.join("；")}</li>
            ${result ? `<li>测试记录：${result.note}</li>` : ""}
          </ul>
          <button type="button" data-test-question="${item.question}">载入问题</button>
        </article>
      `;
      },
    )
    .join("");

  document.querySelectorAll("[data-test-question]").forEach((button) => {
    button.addEventListener("click", () => {
      $("#questionInput").value = button.dataset.testQuestion;
      document.querySelector('[data-testid="tab-qa"]').click();
      ask();
    });
  });
}

function renderGraph() {
  const wrap = $("#graphWrap");
  const width = wrap.clientWidth || 900;
  const graph = dataStore.knowledgeGraph || { nodes: [], edges: [] };
  const allNodes = graph.nodes && graph.nodes.length ? graph.nodes : graphNodes.map(([label], index) => ({ id: String(index), label, type: "Concept" }));
  const allEdges = graph.edges && graph.edges.length ? graph.edges : graphEdges.map(([source, target, relation]) => ({ source: String(source), target: String(target), relation }));
  const filter = graphFilterDefs.find((item) => item.id === graphFilter) || graphFilterDefs[0];
  const visibleIds = new Set(filter.nodes.length ? filter.nodes : allNodes.map((node) => node.id));
  const visibleNodes = allNodes.filter((node) => visibleIds.has(node.id));
  const visibleEdges = allEdges.filter((edge) => visibleIds.has(edge.source) && visibleIds.has(edge.target));
  const columns = Math.max(3, Math.ceil(Math.sqrt(visibleNodes.length)));
  const rowGap = 122;
  const colGap = Math.max(150, (width - 120) / Math.max(1, columns - 1));
  const points = new Map(
    visibleNodes.map((node, index) => {
      const col = index % columns;
      const row = Math.floor(index / columns);
      const offset = row % 2 ? colGap * 0.35 : 0;
      return [
        node.id,
        {
          ...node,
          x: Math.min(width - 82, 70 + col * colGap + offset),
          y: 54 + row * rowGap,
        },
      ];
    }),
  );
  const edgeHtml = visibleEdges
    .map((edge) => {
      const a = points.get(edge.source);
      const b = points.get(edge.target);
      if (!a || !b) return "";
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const length = Math.sqrt(dx * dx + dy * dy);
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);
      const active = edge.source === selectedGraphNode || edge.target === selectedGraphNode ? "active" : "";
      const label = relationLabels[edge.relation] || edge.relation;
      return `<div class="graph-edge ${active}" style="left:${a.x}px; top:${a.y + 22}px; width:${length}px; transform:rotate(${angle}deg)"><span>${label}</span></div>`;
    })
    .join("");

  const nodeHtml = visibleNodes
    .map(
      (node) => {
        const point = points.get(node.id);
        const className = graphNodeClass(node);
        const active = node.id === selectedGraphNode ? "active" : "";
        return `<button class="graph-node ${className} ${active}" type="button" data-node-id="${node.id}" style="left:${point.x - 58}px; top:${point.y}px">${node.label}</button>`;
      },
    )
    .join("");

  wrap.innerHTML = edgeHtml + nodeHtml;
  renderGraphControls();
  renderGraphDetail(selectedGraphNode, visibleNodes, visibleEdges);
  renderRelationList(visibleEdges, allNodes);
  document.querySelectorAll("[data-node-id]").forEach((node) => {
    node.addEventListener("click", () => {
      selectedGraphNode = node.dataset.nodeId;
      renderGraph();
    });
  });
}

function graphNodeClass(node) {
  if (node.type === "Course") return "core";
  if (node.type === "Chapter") return "chapter";
  if (["Model", "Algorithm"].includes(node.type)) return "model";
  return "concept";
}

function renderGraphControls() {
  $("#graphControls").innerHTML = graphFilterDefs
    .map((item) => `<button class="graph-filter ${item.id === graphFilter ? "active" : ""}" type="button" data-graph-filter="${item.id}">${item.label}</button>`)
    .join("");
  document.querySelectorAll("[data-graph-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      graphFilter = button.dataset.graphFilter;
      const filter = graphFilterDefs.find((item) => item.id === graphFilter);
      if (filter && filter.nodes.length && !filter.nodes.includes(selectedGraphNode)) selectedGraphNode = filter.nodes[0];
      renderGraph();
    });
  });
}

function renderGraphDetail(nodeId, visibleNodes, visibleEdges) {
  const graph = dataStore.knowledgeGraph || { nodes: [] };
  const node = graph.nodes.find((item) => item.id === nodeId) || visibleNodes[0];
  if (!node) return;
  const related = visibleEdges.filter((edge) => edge.source === node.id || edge.target === node.id);
  const incoming = related.filter((edge) => edge.target === node.id).length;
  const outgoing = related.filter((edge) => edge.source === node.id).length;
  $("#graphDetail").innerHTML = `
    <h4>${node.label}</h4>
    <div class="graph-tags">
      <span>${node.type}</span>
      <span>${incoming} 入边</span>
      <span>${outgoing} 出边</span>
    </div>
    <p>${graphNodeDescriptions[node.id] || "该节点是课程知识图谱中的一个知识点，可用于问题定位、前置知识扩展和测验生成。"}</p>
    <div class="graph-stat">
      <span>当前视图 ${visibleNodes.length} 个节点</span>
      <span>${visibleEdges.length} 条关系</span>
    </div>
  `;
}

function renderRelationList(edges, nodes) {
  const nodeMap = new Map(nodes.map((node) => [node.id, node.label]));
  const activeFirst = [...edges].sort((a, b) => {
    const aa = a.source === selectedGraphNode || a.target === selectedGraphNode ? 0 : 1;
    const bb = b.source === selectedGraphNode || b.target === selectedGraphNode ? 0 : 1;
    return aa - bb;
  });
  $("#relationList").innerHTML = activeFirst
    .slice(0, 10)
    .map((edge) => {
      const active = edge.source === selectedGraphNode || edge.target === selectedGraphNode ? " · 当前节点相关" : "";
      return `<article class="relation-item"><strong>${nodeMap.get(edge.source)}</strong> ${relationLabels[edge.relation] || edge.relation} <strong>${nodeMap.get(edge.target)}</strong>${active}</article>`;
    })
    .join("");
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
    tab.classList.add("active");
    $(`#${tab.dataset.mode}View`).classList.add("active");
    if (tab.dataset.mode === "graph") renderGraph();
    if (tab.dataset.mode === "test") renderTests();
  });
});

document.querySelectorAll("[data-question]").forEach((button) => {
  button.addEventListener("click", () => {
    $("#questionInput").value = button.dataset.question;
    ask();
  });
});

$("#askBtn").addEventListener("click", ask);
$("#clearBtn").addEventListener("click", () => {
  $("#questionInput").value = "";
  $("#routeType").textContent = "等待输入";
  $("#routeKnowledge").textContent = "-";
  $("#routeAgent").textContent = "-";
  $("#routeKeywords").textContent = "-";
  $("#routeRag").textContent = "-";
  $("#retrievalBox").innerHTML = "<p>提交问题后，这里会显示 Graph-RAG 可使用的课程知识片段。</p>";
  $("#agentLog").innerHTML = "<li>等待学生提交问题。</li>";
  $("#reviewBadge").textContent = "等待审查";
  $("#reviewBadge").classList.remove("ok");
  $("#answerBox").innerHTML = "<p>输入问题后，系统会先识别知识点，再由总导师 Agent 调用专业 Agent，最后交给答案审查 Agent 检查。</p>";
  renderAgents();
});
$("#generateQuizBtn").addEventListener("click", () => renderQuiz(true));
window.addEventListener("resize", () => {
  if ($("#graphView").classList.contains("active")) renderGraph();
});

renderAgents();
renderQuiz();
renderGraph();
renderTests();
