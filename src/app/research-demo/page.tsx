import Link from "next/link";
import { Workbench } from "./Workbench";
import styles from "./demo.module.css";

export const metadata = {
  title: "颜佳 AI 科研版 · 交互演示",
  description: "用合成访视表体验科研 Agent 的数据整理、配对分析与报告数字溯源。",
  alternates: { canonical: "/research-demo/" },
};

export default function ResearchDemo() {
  return (
    <main className={styles.demo}>
      <nav><Link href="/#notes">← 杜逸剑 / 笔记</Link><Link href="/projects/deerflow-agent/">项目详情 ↗</Link></nav>
      <header>
        <small>YANJIA AI　/　交互演示</small>
        <h1>颜佳 AI 科研版</h1>
        <p>从一张杂乱的访视表，到每个数字都能回查的研究报告。</p>
      </header>
      <Workbench />
      <details className={styles.engineering}>
        <summary>技术实现与我的参与</summary>
        <p>我参与了颜佳 AI 科研版的后端开发。这个案例选取了两个环节，展示为什么要在计算前确认方案，以及如何核对报告里的数字。</p>
        <p><b>方案审批</b>　DeerFlow 的主 Agent 将研究问题整理成结构化方案，LangGraph 保存任务状态。研究者确认指标、时间点和纳入规则后，受限的 MCP 工具才执行计算。</p>
        <p><b>数字溯源</b>　分析绑定数据快照与方案版本。报告引用统计结果，查证时可以沿着计算公式回到配对记录。改动时间点需要重新确认，避免沿用旧结果。</p>
        <p><b>演示范围</b>　对话和审批流程为模拟，表格整理、统计与图表由浏览器本地计算。仅使用合成数据，不连接公司系统或模型，刷新后重置。</p>
      </details>
    </main>
  );
}
