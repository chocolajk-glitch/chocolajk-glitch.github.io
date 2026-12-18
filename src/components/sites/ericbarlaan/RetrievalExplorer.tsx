"use client";

import { useState } from "react";

const layers = [
  {
    id: "bm25",
    label: "BM25",
    title: "BM25 · 稀疏检索",
    description:
      "基于词项匹配的业务文本检索，与 Chroma 向量检索形成互补，是一阶段召回中的一路。",
  },
  {
    id: "vector",
    label: "CHROMA 向量",
    title: "Chroma · 向量检索",
    description:
      "面向语义相似度召回，与 BM25 共同接入混合检索链路，并支持业务库与向量库双查、溯源。",
  },
  {
    id: "rrf",
    label: "RRF 融合",
    title: "RRF · 倒数排名融合",
    description:
      "融合 BM25 与向量检索的多路结果；通过 Candidate / Ranking Miss Attribution 定位召回与排序瓶颈，并验证 Dense / Sparse 的互补性。",
  },
  {
    id: "rerank",
    label: "RERANK 重排",
    title: "Rerank · 结构上下文重排",
    description: "结合结构上下文优化 Rerank，对融合后的候选结果进行重排。",
  },
] as const;

type LayerId = (typeof layers)[number]["id"];

export function RetrievalExplorer() {
  const [activeId, setActiveId] = useState<LayerId>("bm25");
  const active = layers.find((layer) => layer.id === activeId) ?? layers[0];

  return (
    <div className="explorer">
      <div className="eyebrow">混合检索链路</div>
      <h3>各层如何配合</h3>
      <p>选择一层，查看它在检索链路中的职责。</p>
      <div className="state-buttons" role="group" aria-label="混合检索链路的层">
        {layers.map((layer) => (
          <button
            key={layer.id}
            type="button"
            aria-controls="retrieval-state-panel"
            aria-pressed={layer.id === activeId}
            onClick={() => setActiveId(layer.id)}
          >
            {layer.label}
          </button>
        ))}
      </div>
      <div
        id="retrieval-state-panel"
        className="state-panel"
        aria-live="polite"
        aria-atomic="true"
      >
        <strong>{active.title}</strong>
        <p>{active.description}</p>
      </div>
      <p className="demo-note">
        基于简历中的检索链路整理，仅说明各层职责，不会发起检索请求。
      </p>
    </div>
  );
}
