export const DEMO_RESEARCHES = [
  {
    id: "demo-generative-ai-llms",
    isDemo: true,
    topic: "Evolution of Generative AI and LLMs",
    report: `# Evolution of Generative AI and LLMs

## Introduction
Large Language Models (LLMs) and Generative AI have progressed from early statistical n-gram models and recurrent neural networks to transformer-based foundation models capable of reasoning, code generation, and multimodal understanding.

## Key Findings
1. **The Transformer Architecture (2017):** The introduction of self-attention mechanisms replaced sequential recurrence, enabling massive parallelization during training and capturing long-range dependencies across text.
2. **Scaling Laws & Pretraining:** Empirical scaling laws demonstrated predictable performance gains as model parameters, dataset size, and compute increased, leading to general-purpose foundation models.
3. **Alignment & Post-Training:** Techniques such as Supervised Fine-Tuning (SFT) and Reinforcement Learning from Human Feedback (RLHF) transformed raw next-token predictors into helpful, instruction-following assistants.
4. **Tool Use & Agentic Workflows:** Modern LLMs now integrate function calling, retrieval-augmented generation (RAG), and multi-agent orchestration to solve complex, multi-step tasks.

## Conclusion
Generative AI has shifted from isolated text generation to reliable, tool-augmented reasoning systems that power enterprise workflows, software engineering, and automated research.

## Sources (Illustrative References)
- Vaswani et al., "Attention Is All You Need" (2017) — https://arxiv.org/abs/1706.03762
- Kaplan et al., "Scaling Laws for Neural Language Models" (2020) — https://arxiv.org/abs/2001.08361
- Ouyang et al., "Training language models to follow instructions with human feedback" (2022) — https://arxiv.org/abs/2203.02155`,
    feedback: `Score: 9/10

Strengths:
- Clear chronological structure from Transformers to modern agentic workflows.
- Concise, accurate summary of key technical milestones (scaling laws, RLHF, tool use).

Areas to Improve:
- Could include a brief comparison of open-weight vs. proprietary model ecosystems.
- Adding concrete enterprise adoption metrics would strengthen the conclusion.

One line verdict:
A well-structured, technically sound overview of how LLMs evolved into modern reasoning systems.`,
  },
  {
    id: "demo-multi-agent-systems",
    isDemo: true,
    topic: "Multi-Agent AI Systems and Their Applications",
    report: `# Multi-Agent AI Systems and Their Applications

## Introduction
Multi-Agent AI Systems coordinate multiple specialized language model agents—such as planners, researchers, writers, and critics—to collaborate on complex tasks that exceed the reliability of a single monolithic prompt.

## Key Findings
1. **Specialization Improves Reliability:** Dividing responsibilities across focused agents (e.g., search, extraction, synthesis, evaluation) reduces context overload and improves output quality.
2. **Orchestration Patterns:** Common architectures include sequential pipelines, hierarchical supervisor-worker graphs, and iterative reflection loops where a critic agent validates outputs.
3. **Tool & Environment Integration:** Agents equipped with web search, code execution, and APIs can ground their reasoning in live external data rather than static training weights.
4. **Real-World Applications:** Multi-agent workflows are widely applied in automated research, software engineering, customer support triage, and financial analysis.

## Conclusion
Multi-agent architectures represent a practical paradigm for building dependable AI applications by combining modular specialization with structured verification.

## Sources (Illustrative References)
- LangGraph Documentation — Multi-Agent Workflows — https://langchain-ai.github.io/langgraph/
- Wu et al., "AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation" (2023) — https://arxiv.org/abs/2308.08155`,
    feedback: `Score: 8.5/10

Strengths:
- Clearly explains why specialization and reflection loops improve reliability.
- Covers practical orchestration patterns and real-world use cases.

Areas to Improve:
- Could briefly address latency and token-cost trade-offs in multi-agent pipelines.
- Adding a short note on error handling between agent handoffs would be helpful.

One line verdict:
Strong, practical breakdown of multi-agent AI architectures and their real-world value.`,
  },
  {
    id: "demo-rag-vs-finetuning",
    isDemo: true,
    topic: "RAG vs Fine-Tuning: A Technical Comparison",
    report: `# RAG vs Fine-Tuning: A Technical Comparison

## Introduction
When adapting Large Language Models to domain-specific tasks, teams typically choose between Retrieval-Augmented Generation (RAG) and Fine-Tuning—or combine both. Each approach addresses different bottlenecks in knowledge, style, and latency.

## Key Findings
1. **Knowledge Freshness (RAG Advantage):** RAG retrieves up-to-date documents at query time without retraining, making it ideal for dynamic knowledge bases and verifiable citations.
2. **Behavior & Format Control (Fine-Tuning Advantage):** Fine-tuning excels at teaching models specialized tone, domain jargon, or strict output schemas without stuffing examples into every prompt.
3. **Cost & Maintenance:** RAG requires maintaining an embedding pipeline and vector store, whereas fine-tuning incurs upfront training compute and periodic re-training as data changes.
4. **Hybrid Architectures:** Production systems frequently pair a fine-tuned model (for reasoning style) with RAG (for grounded, current facts).

## Conclusion
RAG is best for dynamic, citation-backed knowledge retrieval, while fine-tuning is best for consistent behavior and domain adaptation; combining both yields the strongest results.

## Sources (Illustrative References)
- Lewis et al., "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks" (2020) — https://arxiv.org/abs/2005.11401
- OpenAI Documentation — Fine-Tuning vs. RAG — https://platform.openai.com/docs/guides/fine-tuning`,
    feedback: `Score: 9/10

Strengths:
- Balanced, objective comparison highlighting when to use RAG, fine-tuning, or both.
- Clear distinction between knowledge freshness and behavioral adaptation.

Areas to Improve:
- Could mention context-window caching as a complementary alternative for medium-sized datasets.

One line verdict:
A crisp, actionable technical comparison for engineering teams choosing between RAG and fine-tuning.`,
  },
];
