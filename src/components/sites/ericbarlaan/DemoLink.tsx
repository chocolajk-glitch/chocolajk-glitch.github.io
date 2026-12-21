import Link from "next/link";
import { CirclePlay } from "lucide-react";
import styles from "./DemoLink.module.css";

export function DemoLink({ featured = false }: { featured?: boolean }) {
  return (
    <Link href="/research-demo/" className={featured ? styles.feature : styles.inline}>
      <CirclePlay size={21} aria-hidden />
      {featured ? <span>颜佳 AI 科研版 · 进入科研 Agent 对话工作台</span> : null}
      <strong>体验 Demo →</strong>
    </Link>
  );
}
