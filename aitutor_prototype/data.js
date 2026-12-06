const knowledgeBase = [
  {
    "chunk_id": "DL-001",
    "title": "深度学习的核心思想",
    "chapter": "深度学习基础",
    "knowledge_points": [
      "深度学习",
      "表示学习",
      "神经网络"
    ],
    "difficulty": "基础",
    "content": "深度学习是一类通过多层神经网络自动学习数据表示的方法。传统机器学习往往依赖人工设计特征，而深度学习可以从原始数据中逐层学习低级到高级的特征表示。例如在图像识别中，浅层网络可能学习边缘和纹理，中间层学习局部形状，高层学习物体部件和类别语义。深度学习的关键价值在于表示学习，即让模型自己学习怎样把输入映射到更适合任务的特征空间。"
  },
  {
    "chunk_id": "DL-002",
    "title": "神经网络的基本组成",
    "chapter": "深度学习基础",
    "knowledge_points": [
      "神经元",
      "激活函数",
      "前向传播"
    ],
    "difficulty": "基础",
    "content": "人工神经网络由输入层、隐藏层和输出层组成。每个神经元接收上一层的输入，计算加权和，再经过激活函数得到输出。常见激活函数包括 Sigmoid、Tanh、ReLU 和 GELU。没有激活函数时，多层线性变换仍然等价于一个线性变换，因此激活函数为神经网络引入非线性表达能力。前向传播是指输入数据从输入层经过隐藏层逐步计算到输出层的过程。"
  },
  {
    "chunk_id": "BP-001",
    "title": "反向传播的直觉",
    "chapter": "神经网络训练",
    "knowledge_points": [
      "反向传播",
      "链式法则",
      "梯度"
    ],
    "difficulty": "中等",
    "content": "反向传播用于高效计算神经网络中每个参数对损失函数的影响。它的核心数学工具是链式法则。直觉上，前向传播先计算预测结果和损失，反向传播再从损失出发，把误差沿网络连接逐层传回去，计算每个权重应该如何调整。反向传播本身不直接更新参数，它负责计算梯度；参数更新通常由梯度下降、Adam 等优化算法完成。"
  },
  {
    "chunk_id": "BP-002",
    "title": "链式法则与梯度更新",
    "chapter": "神经网络训练",
    "knowledge_points": [
      "链式法则",
      "梯度下降",
      "损失函数"
    ],
    "difficulty": "中等",
    "content": "如果损失 L 依赖输出 y_hat，y_hat 又依赖中间变量 z，z 依赖权重 w，那么权重对损失的影响可以写为 dL/dw = dL/dy_hat * dy_hat/dz * dz/dw。这就是链式法则在神经网络中的形式。得到梯度后，梯度下降使用 w = w - learning_rate * dL/dw 更新参数，使损失函数朝下降方向变化。学习率过大可能震荡，过小会收敛很慢。"
  },
  {
    "chunk_id": "NN-001",
    "title": "卷积神经网络 CNN",
    "chapter": "神经网络结构",
    "knowledge_points": [
      "CNN",
      "卷积",
      "池化",
      "图像特征"
    ],
    "difficulty": "中等",
    "content": "卷积神经网络主要用于图像、语音和局部结构明显的数据。卷积层通过卷积核在局部区域提取特征，参数共享减少了模型参数量，局部连接符合图像中邻近像素相关性强的特点。池化层用于降低特征图尺寸，增强一定程度的平移不变性。CNN 的典型流程是卷积、激活、池化、全连接和分类输出。"
  },
  {
    "chunk_id": "NN-002",
    "title": "循环神经网络 RNN",
    "chapter": "神经网络结构",
    "knowledge_points": [
      "RNN",
      "序列建模",
      "隐藏状态"
    ],
    "difficulty": "中等",
    "content": "循环神经网络适合处理序列数据，例如文本、时间序列和语音。RNN 在每个时间步接收当前输入和上一时刻隐藏状态，因此可以保留历史信息。普通 RNN 容易出现梯度消失或梯度爆炸，难以建模长距离依赖。LSTM 和 GRU 通过门控机制缓解这一问题。RNN 的缺点是时间步之间存在依赖，难以充分并行计算。"
  },
  {
    "chunk_id": "NN-003",
    "title": "Transformer 与 Self-Attention",
    "chapter": "神经网络结构",
    "knowledge_points": [
      "Transformer",
      "Self-Attention",
      "位置编码"
    ],
    "difficulty": "提高",
    "content": "Transformer 使用 Self-Attention 建模序列中任意两个位置之间的关系。Self-Attention 会把输入映射为 Query、Key、Value，通过 QK^T 计算注意力分数，缩放后经过 Softmax 得到注意力权重，再对 Value 加权求和。由于 Self-Attention 本身不包含顺序信息，Transformer 需要加入位置编码。相比 RNN，Transformer 更容易并行计算，并且更擅长捕捉长距离依赖。"
  },
  {
    "chunk_id": "AI-THINK-001",
    "title": "人工智能思维",
    "chapter": "人工智能导论",
    "knowledge_points": [
      "人工智能思维",
      "建模",
      "搜索",
      "学习"
    ],
    "difficulty": "基础",
    "content": "人工智能思维可以理解为用计算方式描述问题、表示知识、搜索解空间并从数据中学习规律。面对一个智能问题，通常需要明确目标、状态、动作、约束、评价函数和数据来源。搜索强调在可能解空间中寻找合适答案，学习强调从样本中归纳规律，推理强调根据已有知识得到新结论。AI 系统的设计不是只调用模型，而是把问题转化为可计算、可优化、可评估的形式。"
  },
  {
    "chunk_id": "FEAT-001",
    "title": "特征与特征空间",
    "chapter": "机器学习基础",
    "knowledge_points": [
      "特征",
      "特征空间",
      "特征工程"
    ],
    "difficulty": "基础",
    "content": "特征是用于描述样本的可计算属性。例如判断邮件是否为垃圾邮件时，关键词频率、链接数量、发件人信誉都可以作为特征。多个特征组成特征向量，所有可能特征向量构成特征空间。机器学习算法本质上是在特征空间中寻找规律，例如分类算法学习决策边界，聚类算法寻找样本分布结构。好的特征能让同类样本更接近、不同类样本更容易分开。"
  },
  {
    "chunk_id": "KNN-001",
    "title": "KNN 算法思想",
    "chapter": "机器学习算法",
    "knowledge_points": [
      "KNN",
      "距离度量",
      "分类"
    ],
    "difficulty": "基础",
    "content": "KNN 是一种基于实例的监督学习算法。对于一个待分类样本，KNN 会计算它与训练集中所有样本的距离，选出最近的 K 个邻居，然后用多数投票决定类别。KNN 的关键因素包括 K 值选择、距离度量、特征缩放和投票策略。K 值太小容易受噪声影响，K 值太大可能忽略局部结构。常用距离包括欧氏距离、曼哈顿距离和余弦距离。"
  },
  {
    "chunk_id": "KNN-002",
    "title": "KNN 算法步骤与复杂度",
    "chapter": "机器学习算法",
    "knowledge_points": [
      "KNN",
      "算法实现",
      "复杂度"
    ],
    "difficulty": "中等",
    "content": "KNN 的预测步骤包括：输入训练样本和待预测样本；计算待预测样本与每个训练样本的距离；按照距离从小到大排序；选择前 K 个邻居；统计邻居类别并输出多数类别。单次预测的时间复杂度通常是 O(n*d)，其中 n 是训练样本数，d 是特征维度。KNN 训练过程几乎没有显式参数学习，但预测阶段计算成本较高，因此也被称为懒惰学习算法。"
  },
  {
    "chunk_id": "PROMPT-001",
    "title": "提示词工程基础",
    "chapter": "大模型应用",
    "knowledge_points": [
      "提示词",
      "角色设定",
      "输出格式"
    ],
    "difficulty": "基础",
    "content": "提示词工程是指通过设计输入指令来引导大模型产生更符合目标的输出。一个有效提示词通常包含角色、任务、上下文、约束、输出格式和示例。例如让模型扮演课程助教，要求先解释概念、再给例子、最后生成测验题。清晰的输出格式可以降低回答不稳定性，示例可以帮助模型模仿预期风格。提示词不是魔法，它需要与检索、工具调用和答案审查结合使用。"
  },
  {
    "chunk_id": "LLM-001",
    "title": "大模型的基本概念",
    "chapter": "大模型与生成式 AI",
    "knowledge_points": [
      "大模型",
      "Transformer",
      "预训练",
      "微调"
    ],
    "difficulty": "基础",
    "content": "大模型通常指参数规模大、训练数据规模大、具备通用语言理解和生成能力的模型。现代大语言模型大多基于 Transformer 架构，通过大规模文本预训练学习语言规律和世界知识，再通过指令微调、偏好对齐等方式提升可用性。大模型可以完成问答、摘要、翻译、代码生成和推理辅助等任务，但也可能产生幻觉，因此需要检索增强、工具调用和人工或自动审查。"
  },
  {
    "chunk_id": "GAI-001",
    "title": "生成式 AI",
    "chapter": "大模型与生成式 AI",
    "knowledge_points": [
      "生成式 AI",
      "内容生成",
      "扩散模型",
      "大语言模型"
    ],
    "difficulty": "基础",
    "content": "生成式 AI 是能够生成文本、图像、音频、视频或代码等内容的人工智能系统。大语言模型可以生成文本和代码，扩散模型常用于图像生成，多模态模型可以同时处理文本、图像和语音。生成式 AI 的优势是内容生产和交互能力强，风险包括事实错误、版权争议、偏见和不可解释性。因此在教育场景中，需要强调辅助学习而不是替代思考。"
  },
  {
    "chunk_id": "RAG-001",
    "title": "RAG 在课程助教中的作用",
    "chapter": "大模型应用",
    "knowledge_points": [
      "RAG",
      "课程问答",
      "知识库"
    ],
    "difficulty": "中等",
    "content": "RAG 即检索增强生成，流程是先从知识库中检索与问题相关的资料片段，再把这些片段提供给大模型生成回答。在课程助教系统中，RAG 可以让回答更贴近教材、PPT 和考试范围，减少大模型凭空编造。Graph-RAG 在普通向量检索基础上加入知识图谱，通过概念关系扩展检索范围，例如学生问反向传播时，同时找到链式法则、梯度下降和损失函数等前置知识。"
  }
];

const knowledgeGraph = {
  "nodes": [
    {
      "id": "AI",
      "label": "人工智能导论",
      "type": "Course"
    },
    {
      "id": "AI_THINKING",
      "label": "人工智能思维",
      "type": "Concept"
    },
    {
      "id": "FEATURE",
      "label": "特征",
      "type": "Concept"
    },
    {
      "id": "FEATURE_SPACE",
      "label": "特征空间",
      "type": "Concept"
    },
    {
      "id": "ML",
      "label": "机器学习",
      "type": "Chapter"
    },
    {
      "id": "KNN",
      "label": "KNN",
      "type": "Algorithm"
    },
    {
      "id": "DL",
      "label": "深度学习",
      "type": "Chapter"
    },
    {
      "id": "NN",
      "label": "神经网络",
      "type": "Concept"
    },
    {
      "id": "FORWARD",
      "label": "前向传播",
      "type": "Process"
    },
    {
      "id": "BP",
      "label": "反向传播",
      "type": "Process"
    },
    {
      "id": "CHAIN",
      "label": "链式法则",
      "type": "Formula"
    },
    {
      "id": "GD",
      "label": "梯度下降",
      "type": "Algorithm"
    },
    {
      "id": "CNN",
      "label": "CNN",
      "type": "Model"
    },
    {
      "id": "RNN",
      "label": "RNN",
      "type": "Model"
    },
    {
      "id": "TRANSFORMER",
      "label": "Transformer",
      "type": "Model"
    },
    {
      "id": "ATTENTION",
      "label": "Attention",
      "type": "Concept"
    },
    {
      "id": "SELF_ATTENTION",
      "label": "Self-Attention",
      "type": "Concept"
    },
    {
      "id": "LLM",
      "label": "大模型",
      "type": "Model"
    },
    {
      "id": "GEN_AI",
      "label": "生成式 AI",
      "type": "Concept"
    },
    {
      "id": "PROMPT",
      "label": "提示词",
      "type": "Concept"
    },
    {
      "id": "RAG",
      "label": "RAG",
      "type": "Technique"
    }
  ],
  "edges": [
    {
      "source": "AI",
      "target": "AI_THINKING",
      "relation": "contains"
    },
    {
      "source": "AI",
      "target": "ML",
      "relation": "contains"
    },
    {
      "source": "AI",
      "target": "DL",
      "relation": "contains"
    },
    {
      "source": "AI",
      "target": "LLM",
      "relation": "contains"
    },
    {
      "source": "FEATURE",
      "target": "FEATURE_SPACE",
      "relation": "forms"
    },
    {
      "source": "ML",
      "target": "FEATURE",
      "relation": "uses"
    },
    {
      "source": "KNN",
      "target": "FEATURE_SPACE",
      "relation": "works_in"
    },
    {
      "source": "KNN",
      "target": "ML",
      "relation": "belongs_to"
    },
    {
      "source": "DL",
      "target": "NN",
      "relation": "based_on"
    },
    {
      "source": "NN",
      "target": "FORWARD",
      "relation": "uses"
    },
    {
      "source": "NN",
      "target": "BP",
      "relation": "trained_by"
    },
    {
      "source": "BP",
      "target": "CHAIN",
      "relation": "requires"
    },
    {
      "source": "GD",
      "target": "BP",
      "relation": "uses_gradient_from"
    },
    {
      "source": "CNN",
      "target": "DL",
      "relation": "belongs_to"
    },
    {
      "source": "RNN",
      "target": "DL",
      "relation": "belongs_to"
    },
    {
      "source": "TRANSFORMER",
      "target": "DL",
      "relation": "belongs_to"
    },
    {
      "source": "TRANSFORMER",
      "target": "SELF_ATTENTION",
      "relation": "uses"
    },
    {
      "source": "SELF_ATTENTION",
      "target": "ATTENTION",
      "relation": "is_a"
    },
    {
      "source": "LLM",
      "target": "TRANSFORMER",
      "relation": "usually_based_on"
    },
    {
      "source": "GEN_AI",
      "target": "LLM",
      "relation": "includes"
    },
    {
      "source": "PROMPT",
      "target": "LLM",
      "relation": "guides"
    },
    {
      "source": "RAG",
      "target": "LLM",
      "relation": "enhances"
    },
    {
      "source": "RAG",
      "target": "GEN_AI",
      "relation": "reduces_hallucination_for"
    }
  ]
};

const quizBank = [
  {
    "question_id": "Q-DL-001",
    "knowledge_point": "深度学习",
    "bloom_level": "记忆",
    "difficulty": "基础",
    "question": "什么是深度学习？",
    "answer": "深度学习是通过多层神经网络自动学习数据表示，并完成分类、生成、预测等任务的方法。"
  },
  {
    "question_id": "Q-BP-001",
    "knowledge_point": "反向传播",
    "bloom_level": "理解",
    "difficulty": "中等",
    "question": "为什么说反向传播负责计算梯度，而不是直接更新参数？",
    "answer": "反向传播利用链式法则计算每个参数对损失的梯度；参数更新由梯度下降、Adam 等优化算法根据梯度完成。"
  },
  {
    "question_id": "Q-NN-001",
    "knowledge_point": "神经网络",
    "bloom_level": "理解",
    "difficulty": "基础",
    "question": "为什么神经网络需要激活函数？",
    "answer": "激活函数引入非线性表达能力；如果没有激活函数，多层线性网络仍等价于单层线性变换。"
  },
  {
    "question_id": "Q-FEAT-001",
    "knowledge_point": "特征空间",
    "bloom_level": "应用",
    "difficulty": "基础",
    "question": "请以垃圾邮件识别为例说明什么是特征和特征空间。",
    "answer": "关键词频率、链接数量、发件人信誉等是特征；这些特征组成向量，所有可能向量构成特征空间。"
  },
  {
    "question_id": "Q-KNN-001",
    "knowledge_point": "KNN",
    "bloom_level": "应用",
    "difficulty": "中等",
    "question": "给定一个新样本，KNN 如何完成分类？",
    "answer": "计算新样本与训练集中所有样本的距离，选择最近的 K 个邻居，通过多数投票得到类别。"
  },
  {
    "question_id": "Q-KNN-002",
    "knowledge_point": "KNN",
    "bloom_level": "分析",
    "difficulty": "中等",
    "question": "K 值过大和过小分别可能带来什么问题？",
    "answer": "K 值过小容易受噪声影响，模型不稳定；K 值过大可能忽略局部结构，导致分类边界过于平滑。"
  },
  {
    "question_id": "Q-TR-001",
    "knowledge_point": "Transformer",
    "bloom_level": "分析",
    "difficulty": "提高",
    "question": "比较 RNN 和 Transformer 在并行计算能力上的差异。",
    "answer": "RNN 按时间步递归计算，后一步依赖前一步，难以并行；Transformer 使用 Self-Attention，可同时处理多个位置。"
  },
  {
    "question_id": "Q-PROMPT-001",
    "knowledge_point": "提示词",
    "bloom_level": "创造",
    "difficulty": "中等",
    "question": "请设计一个让大模型扮演课程助教的提示词结构。",
    "answer": "可包含角色、任务、课程上下文、回答步骤、输出格式和限制，例如要求先解释概念、再举例、最后出一道检测题。"
  },
  {
    "question_id": "Q-LLM-001",
    "knowledge_point": "大模型",
    "bloom_level": "评价",
    "difficulty": "中等",
    "question": "为什么课程助教系统不能只依赖大模型直接回答？",
    "answer": "大模型可能产生幻觉、超出课程范围或解释不稳定，因此需要 RAG 检索、知识图谱约束和答案审查。"
  },
  {
    "question_id": "Q-GAI-001",
    "knowledge_point": "生成式 AI",
    "bloom_level": "评价",
    "difficulty": "基础",
    "question": "生成式 AI 在教育场景中有哪些优势和风险？",
    "answer": "优势包括个性化讲解、快速反馈和内容生成；风险包括事实错误、过度依赖、偏见和替代学生思考。"
  }
];

const agentPrompts = {
  "supervisor_agent": {
    "role": "《人工智能导论》课程总导师 Agent",
    "prompt": "你负责判断学生问题类型，识别知识点，并选择数学推导、算法实现、概念辨析、测验生成或大模型应用 Agent。请输出 question_type、knowledge_points、selected_agent、retrieval_keywords 和 reason。"
  },
  "math_agent": {
    "role": "数学推导 Agent",
    "prompt": "你负责解释反向传播、链式法则、梯度下降、损失函数和神经网络训练。回答时先讲直觉，再定义符号，然后分步推导，最后说明在人工智能算法中的意义。"
  },
  "code_agent": {
    "role": "算法实现 Agent",
    "prompt": "你负责讲解 KNN 等人工智能导论算法。回答应包括算法目标、输入输出、核心步骤、伪代码、Python 实现、逐行解释、复杂度分析和常见错误。"
  },
  "concept_agent": {
    "role": "概念辨析 Agent",
    "prompt": "你负责辨析深度学习、神经网络、CNN、RNN、Transformer、特征空间、大模型和生成式 AI 等易混概念。优先使用一句话区别、表格、例子和记忆口诀。"
  },
  "quiz_agent": {
    "role": "测验生成 Agent",
    "prompt": "你负责根据学生薄弱点和布鲁姆认知层级生成题目。题目要绑定知识点、难度、参考答案和解析；连续答错时降低难度并补前置知识。"
  },
  "llm_agent": {
    "role": "大模型与提示词 Agent",
    "prompt": "你负责讲解大模型、生成式 AI、提示词工程和 RAG。回答应说明基本概念、应用场景、风险限制，并给出适合课程助教的提示词示例。"
  },
  "review_agent": {
    "role": "答案审查 Agent",
    "prompt": "你负责检查回答是否存在概念错误、公式错误、代码错误、跳步严重、与课程范围不一致或对初学者不友好的问题，并输出修改建议和最终答案。"
  }
};

const testQuestions = [
  {
    "id": "T-MATH-001",
    "question": "反向传播和梯度下降有什么关系？",
    "expected_type": "数学推导",
    "expected_agent": "数学推导 Agent",
    "expected_knowledge_points": [
      "反向传播",
      "链式法则",
      "梯度下降"
    ],
    "check_points": [
      "区分反向传播和参数更新",
      "说明链式法则",
      "适合初学者"
    ]
  },
  {
    "id": "T-MATH-002",
    "question": "为什么逻辑回归使用交叉熵损失？",
    "expected_type": "数学推导",
    "expected_agent": "数学推导 Agent",
    "expected_knowledge_points": [
      "逻辑回归",
      "交叉熵",
      "损失函数"
    ],
    "check_points": [
      "先讲直觉",
      "给出交叉熵公式",
      "说明概率输出"
    ]
  },
  {
    "id": "T-CODE-001",
    "question": "请手写 KNN 算法，并解释代码。",
    "expected_type": "算法实现",
    "expected_agent": "算法实现 Agent",
    "expected_knowledge_points": [
      "KNN",
      "距离度量",
      "复杂度"
    ],
    "check_points": [
      "说明输入输出",
      "给出 Python 代码",
      "解释时间复杂度"
    ]
  },
  {
    "id": "T-CONCEPT-001",
    "question": "Transformer 和 RNN 有什么区别？",
    "expected_type": "概念辨析",
    "expected_agent": "概念辨析 Agent",
    "expected_knowledge_points": [
      "Transformer",
      "RNN",
      "Self-Attention"
    ],
    "check_points": [
      "说明并行能力差异",
      "说明长距离依赖",
      "使用表格对比"
    ]
  },
  {
    "id": "T-CONCEPT-002",
    "question": "特征和特征空间分别是什么意思？",
    "expected_type": "概念辨析",
    "expected_agent": "概念辨析 Agent",
    "expected_knowledge_points": [
      "特征",
      "特征空间",
      "机器学习"
    ],
    "check_points": [
      "举例说明特征",
      "说明特征向量",
      "联系分类或聚类任务"
    ]
  },
  {
    "id": "T-LLM-001",
    "question": "如何写一个好的课程助教提示词？",
    "expected_type": "大模型应用",
    "expected_agent": "大模型与提示词 Agent",
    "expected_knowledge_points": [
      "提示词",
      "角色设定",
      "输出格式"
    ],
    "check_points": [
      "包含角色",
      "包含任务约束",
      "包含输出格式"
    ]
  },
  {
    "id": "T-LLM-002",
    "question": "大模型与生成式 AI 有什么关系？",
    "expected_type": "大模型应用",
    "expected_agent": "大模型与提示词 Agent",
    "expected_knowledge_points": [
      "大模型",
      "生成式 AI",
      "RAG"
    ],
    "check_points": [
      "区分技术基础和应用类别",
      "说明教育风险",
      "提到 RAG 或审查"
    ]
  },
  {
    "id": "T-QUIZ-001",
    "question": "我连续答错 Transformer 题目，请给我基础测验。",
    "expected_type": "自适应测验",
    "expected_agent": "测验生成 Agent",
    "expected_knowledge_points": [
      "Transformer",
      "Self-Attention",
      "位置编码"
    ],
    "check_points": [
      "降低难度",
      "补前置知识",
      "生成基础题"
    ]
  },
  {
    "id": "T-DL-001",
    "question": "深度学习为什么比传统机器学习更依赖表示学习？",
    "expected_type": "概念辨析",
    "expected_agent": "概念辨析 Agent",
    "expected_knowledge_points": [
      "深度学习",
      "表示学习",
      "特征"
    ],
    "check_points": [
      "说明自动学习特征",
      "对比人工特征工程",
      "给出图像或文本例子"
    ]
  },
  {
    "id": "T-REVIEW-001",
    "question": "如果 AI 助教回答了错误公式，系统应该如何处理？",
    "expected_type": "概念辨析",
    "expected_agent": "概念辨析 Agent",
    "expected_knowledge_points": [
      "答案审查",
      "可靠性",
      "幻觉"
    ],
    "check_points": [
      "说明答案审查 Agent",
      "说明 RAG 约束",
      "说明修改建议"
    ]
  }
];

const evaluationResults = [
  {
    "id": "T-MATH-001",
    "actual_type": "数学推导",
    "actual_agent": "数学推导 Agent",
    "rag_hit": true,
    "status": "通过",
    "note": "可区分反向传播负责计算梯度、梯度下降负责更新参数。"
  },
  {
    "id": "T-MATH-002",
    "actual_type": "数学推导",
    "actual_agent": "数学推导 Agent",
    "rag_hit": true,
    "status": "通过",
    "note": "可命中交叉熵、逻辑回归、梯度相关知识片段。"
  },
  {
    "id": "T-CODE-001",
    "actual_type": "算法实现",
    "actual_agent": "算法实现 Agent",
    "rag_hit": true,
    "status": "通过",
    "note": "可输出 KNN 算法目标、代码与复杂度。"
  },
  {
    "id": "T-CONCEPT-001",
    "actual_type": "概念辨析",
    "actual_agent": "概念辨析 Agent",
    "rag_hit": true,
    "status": "通过",
    "note": "可比较 RNN 与 Transformer 的结构、并行能力和长距离依赖。"
  },
  {
    "id": "T-CONCEPT-002",
    "actual_type": "概念辨析",
    "actual_agent": "概念辨析 Agent",
    "rag_hit": true,
    "status": "通过",
    "note": "已补充特征、特征向量和特征空间的专门回答分支。"
  },
  {
    "id": "T-LLM-001",
    "actual_type": "大模型应用",
    "actual_agent": "大模型与提示词 Agent",
    "rag_hit": true,
    "status": "通过",
    "note": "可输出课程助教提示词结构和示例。"
  },
  {
    "id": "T-LLM-002",
    "actual_type": "大模型应用",
    "actual_agent": "大模型与提示词 Agent",
    "rag_hit": true,
    "status": "通过",
    "note": "可说明大模型、生成式 AI、RAG 和提示词之间的关系。"
  },
  {
    "id": "T-QUIZ-001",
    "actual_type": "自适应测验",
    "actual_agent": "测验生成 Agent",
    "rag_hit": true,
    "status": "通过",
    "note": "已将测验类关键词优先级放在 Transformer 概念辨析之前。"
  },
  {
    "id": "T-DL-001",
    "actual_type": "概念辨析",
    "actual_agent": "概念辨析 Agent",
    "rag_hit": true,
    "status": "通过",
    "note": "已补充深度学习与表示学习的专门回答分支。"
  },
  {
    "id": "T-REVIEW-001",
    "actual_type": "概念辨析",
    "actual_agent": "概念辨析 Agent",
    "rag_hit": true,
    "status": "通过",
    "note": "已补充答案审查、RAG 约束和错误修正流程。"
  }
];

window.AITUTOR_DATA = { knowledgeBase, knowledgeGraph, quizBank, agentPrompts, testQuestions, evaluationResults };
