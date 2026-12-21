import { Workbench } from "./Workbench";

export const metadata = {
  title: "颜佳 AI 科研版 · Agent 对话回放",
  description: "在科研工作台体验数据核查、配对分析、图表与论文撰写。模拟数据，真实运行回放。",
  alternates: { canonical: "/research-demo/" },
};
export const viewport = { themeColor: "#201f1e", colorScheme: "dark" };

export default function ResearchDemo() {
  return <Workbench />;
}
