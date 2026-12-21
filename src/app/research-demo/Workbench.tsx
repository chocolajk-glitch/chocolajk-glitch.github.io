"use client";

import { useState } from "react";
import { Check, FileSpreadsheet, RotateCcw, Sparkles } from "lucide-react";
import s from "./demo.module.css";

const visits = ["D0", "D14", "D28"] as const;
type Day = typeof visits[number];
const input: [string, string, number][] = [
  ["S01", "基线", 12], ["s01 ", "第28天", 9], ["S01", "第28天", 9],
  ["S02", "D0", 10], ["S02", "D28", 8], ["S03", "基线", 14],
  ["S01", "D14", 11], ["S02", "第14天", 9], ["S03", "D14", 13],
  ["S04", "D0", 11], ["S04", "D14", 12], ["S04", "D28", 12],
  ["S05", "基线", 13], ["S05", "D14", 12], ["S05", "D28", 11],
];
const aliases: Record<string, Day> = { 基线: "D0", 第14天: "D14", 第28天: "D28", D0: "D0", D14: "D14", D28: "D28" };
type Cell = { value: number; row: number };
const subjects = new Map<string, Partial<Record<Day, Cell>>>();
const duplicates: number[] = [];
input.forEach(([rawId, visit, value], i) => {
  const id = rawId.trim().toUpperCase();
  const day = aliases[visit];
  const cells = subjects.get(id) ?? {};
  if (cells[day]?.value === value) duplicates.push(i + 1);
  else if (cells[day]) throw new Error("同一访视存在不同测量值，请先核查");
  else cells[day] = { value, row: i + 1 };
  subjects.set(id, cells);
});
const rows = Array.from(subjects.entries());
const steps = ["原始数据", "配对核查", "确认方案", "研究报告"];
const prompts = [
  "请整理这份鱼尾纹测量表，看看哪些人能做前后对比。",
  "已统一编号和访视名称。请核对缺失项，选择要比较的时间点。",
  "请确认分析方案。确认后，我会按同一批受试者计算前后变化。",
  "报告已生成。点击带下划线的数字，核对原始记录和计算过程。",
];
const actions = ["整理访视表", "生成分析方案", "确认执行并生成报告", "修改方案"];

export function Workbench() {
  const [step, setStep] = useState(0);
  const [day, setDay] = useState<"D14" | "D28">("D28");
  const [expanded, setExpanded] = useState(false);
  const [trace, setTrace] = useState("");
  const [version, setVersion] = useState(1);
  const pairs = rows.flatMap(([id, cells]) => {
    const start = cells.D0;
    const end = cells[day];
    return start && end ? [{ id, start, end, diff: end.value - start.value }] : [];
  });
  const excluded = rows.filter(([, cells]) => !cells.D0 || !cells[day]).map(([id]) => id);
  const n = pairs.length;
  const mean = (values: number[]) => (values.reduce((a,b) => a+b,0) / n).toFixed(2);
  const start = mean(pairs.map(p => p.start.value));
  const end = mean(pairs.map(p => p.end.value));
  const delta = mean(pairs.map(p => p.diff));
  const results = [
    ["配对人数", String(n), pairs.map(p => p.id).join("、") + " 均有两次记录"],
    ["D0 均值", start, pairs.map(p => p.start.value).join(" + ")],
    [day + " 均值", end, pairs.map(p => p.end.value).join(" + ")],
    ["平均变化", delta, pairs.map(p => "(" + p.diff + ")").join(" + ")],
  ];
  const evidence = results.find(([label]) => label === trace);
  const selection = <p>纳入 {n} 人。{excluded.length ? excluded.join("、") + " 缺少 " + day + " 记录，排除且不填补。" : "所有受试者均可配对。"}</p>;

  function move(next: number) {
    setStep(next);
    setTrace("");
    if (next === 0) {
      setDay("D28");
      setExpanded(false);
      setVersion(1);
    } else if (step === 3) setVersion(version + 1);
    document.getElementById("desk")?.scrollIntoView({behavior:"instant", block:"nearest"});
  }

  return <section className={s.desk} id="desk">
    <aside>
      <b>科研工作台</b>
      <ol>{steps.map((name,i) => <li key={name} aria-current={i === step ? "step" : undefined}>
        <span>{i < step ? <Check size={14}/> : "0" + (i+1)}</span>{name}
      </li>)}</ol>
      <button onClick={() => move(0)}><RotateCcw size={14}/> 重新开始</button>
    </aside>
    <div className={s.panel}>
      <div className={s.top}><b><Sparkles size={17}/> {step ? "科研助手" : "研究任务"}</b><small>合成数据 · 本地演示</small></div>
      <p aria-live="polite">{prompts[step]}</p>
      <div className={s.sheet}>
        {step === 0 && <>
          <h2><FileSpreadsheet size={19}/> 鱼尾纹长度.csv　·　{input.length} 行</h2>
          <table><thead><tr><th>行</th><th>编号</th><th>访视</th><th>长度 (mm)</th></tr></thead>
            <tbody>{input.slice(0,expanded ? input.length : 6).map(([id,d,v],i) =>
              <tr key={i} className={duplicates.includes(i+1) ? s.warn : undefined}><td>{i+1}</td><td>{id}</td><td>{d}</td><td>{v}</td></tr>)}</tbody>
          </table>
          <button onClick={() => setExpanded(!expanded)}>{expanded ? "收起 ↑" : "查看全部记录 ↓"}</button>
          <p>第 2、3 行的编号大小写不同，统一后是同一次测量。整理时只保留第 2 行。</p>
        </>}
        {step === 1 && <>
          <h2>配对表 · 鱼尾纹长度 (mm)</h2>
          <p>合并 {duplicates.length} 条重复记录，保留 {input.length - duplicates.length} 条。基线统一为 D0。</p>
          <table><thead><tr><th>编号</th>{visits.map(d => <th key={d}>{d}</th>)}</tr></thead>
            <tbody>{rows.map(([id,cells]) => <tr key={id}><td>{id}</td>{visits.map(d =>
              <td key={d} className={!cells[d] ? s.warn : day === d ? s.active : undefined}>{cells[d]?.value ?? "缺访"}</td>)}</tr>)}</tbody>
          </table>
          <div className={s.choice}>比较基线与 {(["D14","D28"] as const).map(d => <button key={d} aria-pressed={day===d} onClick={() => setDay(d)}>{d}</button>)}</div>
          {selection}
        </>}
        {step === 2 && <>
          <small>待确认　/　方案 v{version}</small>
          <h2>第 {day.slice(1)} 天，鱼尾纹长度平均变化了多少？</h2>
          <p><b>分析对象</b>　仅保留 D0 和 {day} 都有测量值的受试者。</p>
          {selection}
          <p><b>统计方法</b>　先计算每人的 {day} 长度减去 D0 长度，再对差值取平均。负值表示缩短。</p>
          <p><b>交付内容</b>　均值对比图、结果段落和可回查的配对明细。</p>
        </>}
        {step === 3 && <>
          <small>数据快照 01　/　方案 v{version}</small>
          <h2>鱼尾纹长度变化 · D0 至 {day}</h2>
          <figure aria-label="平均长度对比，单位毫米">{results.slice(1,3).map(([label,value]) =>
            <div key={label} className={s.bar}>{label.split(" ")[0]}<div><i style={{width: Number(value)/15*100+"%"}}/></div>{value} mm</div>)}</figure>
          <p>共纳入 {results.map(([label,value],i) => <span key={label}>
            <button className={s.number} aria-pressed={trace===label} onClick={() => setTrace(trace === label ? "" : label)}>{value}</button>
            {[" 人，平均长度从 "," mm 变为 "," mm，平均变化为 "," mm。"][i]}</span>)}</p>
          <p>仅描述合成样本的变化，不能据此判断疗效。</p>
          {evidence && <div className={s.trace} aria-live="polite">
            <b>{trace} · 计算依据</b>
            <p>{trace === "配对人数" ? evidence[2] : "("+evidence[2]+") ÷ "+n+" = "+evidence[1]+" mm"}</p>
            <table><thead><tr><th>编号</th><th>D0</th><th>{day}</th><th>差值</th><th>源行</th></tr></thead>
              <tbody>{pairs.map(p => <tr key={p.id}><td>{p.id}</td><td>{p.start.value}</td><td>{p.end.value}</td><td>{p.diff}</td><td>{p.start.row} / {p.end.row}</td></tr>)}</tbody>
            </table>
            {selection}
          </div>}
        </>}
      </div>
      <footer>
        {(step===1 || step===2) && <button onClick={() => move(step-1)}>← 上一步</button>}
        <button className={s.primary} onClick={() => move(step===3 ? 1 : step+1)}>{actions[step]} →</button>
      </footer>
    </div>
  </section>;
}
