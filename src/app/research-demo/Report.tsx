import { useState } from "react";
import eyePairs from "./pairs.json";
import samples from "./samples.json";
import s from "./demo.module.css";

// Test results are recorded alongside the fixed cohorts. All descriptive
// values, plots and exports below use the same unrounded paired measurements.
const cohorts = {
  鱼尾纹长度: { pairs: eyePairs, unit: "mm", normality: "0.9712", p: "P < 0.001" },
  皱纹面积占比: { pairs: samples.皱纹面积占比, unit: "%", normality: "0.4519", p: "P < 0.001" },
  粗大毛孔占比: { pairs: samples.粗大毛孔占比, unit: "%", normality: "0.7313", p: "P < 0.001" },
  痤疮数量: { pairs: samples.痤疮数量, unit: "个", normality: "0.356", p: "P = 0.07801" },
};

function cohort(metric: string) {
  if (!Object.hasOwn(cohorts, metric)) throw new Error("没有对应的模拟数据");
  const data = cohorts[metric as keyof typeof cohorts];
  return { ...data, diffUnit: data.unit === "%" ? "个百分点" : data.unit };
}

function describe(values: number[]) {
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  const ss = values.reduce((sum, value) => sum + (value - mean) ** 2, 0);
  return { mean, sd: Math.sqrt(ss / (values.length - 1)) };
}

function summary(metric: string) {
  const { pairs, unit, diffUnit, normality, p } = cohort(metric);
  const n = pairs.length;
  const start = describe(pairs.map(pair => pair[0]));
  const end = describe(pairs.map(pair => pair[1]));
  const change = end.mean - start.mean;
  const test = "双侧配对 t 检验";
  const numbers = [
    [String(n), "有效样本量", "同时有 D0 和 D28 测量的受试者数"],
    ["0", "排除数", n + " 位受试者均有完整配对"],
    [start.mean.toFixed(2) + unit, "基线均值", "D0 测量值之和 ÷ " + n],
    [end.mean.toFixed(2) + unit, "随访均值", "D28 测量值之和 ÷ " + n],
    [change.toFixed(2) + diffUnit, "平均差值", "每对 D28 − D0 的差值之和 ÷ " + n],
    [(100 * change / start.mean).toFixed(2) + "%", "相对变化率", "平均差值 ÷ 基线均值 × 100%，使用未舍入数值"],
    [p, "双侧 P 值", "差值正态性检验 P = " + normality + "，采用" + test],
    [start.sd.toFixed(2) + unit, "基线标准差", "D0 样本标准差，分母为 " + (n - 1)],
    [end.sd.toFixed(2) + unit, "随访标准差", "D28 样本标准差，分母为 " + (n - 1)],
  ];
  const method = "使用固定种子生成的合成配对样本演示统计流程。研究指标为" + metric +
    "，按 D28 减 D0 计算每人的变化量，仅对完整配对计算均值和样本标准差，不填补缺失值。对配对差值进行 Shapiro–Wilk 检验，P ≥ 0.05 时选用配对 t 检验，否则选用符号秩检验。采用" + test + "评估平均差值。";
  const parts = [
    "【固定种子合成样本】" + metric + "纳入", "对，排除", "人。D0 均值为", "，D28 均值为",
    "，平均差值为", "，相对变化率为", "。" + test + "结果为",
    "。合成数据仅供演示。基线和随访的样本标准差分别为", "和",
    "。本分析仅描述纳入配对的组内变化，不能单独据此判断干预效果或因果关系。",
  ];
  const prose = parts.map((t,i) => t + (numbers[i]?.[0] ?? "")).join("");
  return { numbers, method, parts, prose };
}

export function Records({metric}: {metric: string}) {
  const { pairs, unit, diffUnit } = cohort(metric);
  const rows = pairs.map(([a,b],i) => [i+1, a, b, (b-a).toFixed(unit === "个" ? 0 : 3)]);
  const headings = ["序号", "D0 (" + unit + ")", "D28 (" + unit + ")", "差值 (" + diffUnit + ")"];
  const csv = [headings, ...rows].map(row => row.join(",")).join("\n");
  return <details>
    <summary>配对明细 · {metric} · {pairs.length} 对模拟数据</summary>
    <a download={metric + "-paired.csv"} href={"data:text/csv;charset=utf-8,"+encodeURIComponent("\uFEFF"+csv)}>下载整理后的 CSV ↓</a>
    <table>
      <thead><tr>{headings.map(h => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{rows.map(row => <tr key={row[0]}>{row.map((v,i) => <td key={i}>{v}</td>)}</tr>)}</tbody>
    </table>
  </details>;
}

function Chart({metric}: {metric: string}) {
  const { pairs, unit } = cohort(metric);
  const values = pairs.flat();
  const min = Math.floor(Math.min(...values) / 4) * 4;
  const step = Math.ceil((Math.max(...values) - min) / 4);
  const ticks = Array.from({length: 5}, (_,i) => min + i * step);
  const y = (v:number) => 245 - (v-min) * 52 / step;
  return <figure>
    <b>{metric} ({unit}) · 每条线代表一位受试者</b>
    <svg viewBox="0 0 500 285" className={s.chart} role="img" aria-label={metric+"配对变化图"}>
      {ticks.map(v => <g key={v}>
        <text x="8" y={y(v)+5} fill="#aaa">{v}</text>
        <path d={"M40 "+y(v)+"h430"} stroke="#444"/>
      </g>)}
      {pairs.map(([a,b],i) => <g key={i} stroke={a>b?"#71bdf9":a<b?"#ffbd79":"#bbb"} opacity=".67">
        <title>{i+1} · {a} → {b} {unit}</title>
        <line x1="90" x2="420" y1={y(a)} y2={y(b)} strokeWidth="1.6"/>
        <circle cx="90" cy={y(a)} r="3"/><circle cx="420" cy={y(b)} r="3"/>
      </g>)}
      <g fill="white" textAnchor="middle"><text x="90" y="272">D0</text><text x="420" y="272">D28</text></g>
    </svg>
    <small>蓝色表示下降，橙色表示上升，灰色表示不变。</small>
  </figure>;
}

export function Report({view,metric}: {view:string;metric:string}) {
  const [index,setIndex] = useState(-1);
  const [pane,setPane] = useState(view);
  const {numbers, method, parts, prose} = summary(metric);
  const writing = view === "论文";
  return <>
    {writing && <><b>方法</b><p>{method}</p><b>结果</b></>}
    <p>{numbers.slice(0,writing?9:7).map(([v,label],i) =>
      <span key={label}>{parts[i]}<button className={s.value} title={label} onClick={()=>setIndex(index===i?-1:i)}>{v}</button></span>
    )}{writing?parts[9]:"。合成数据仅供演示。"}</p>
    {index>=0 && <div className={s.plan}>
      <b>数字溯源 · {numbers[index][1]}</b>
      <p>{numbers[index][2]}　→　{numbers[index][0]}</p>
      <Records metric={metric}/>
    </div>}
    <div className={s.actions}>{["配对变化图","三线表","研究报告","数字溯源"].map(name =>
      <button key={name} aria-pressed={pane===name} onClick={()=>setPane(pane===name?"":name)}>{name}</button>
    )}</div>
    {pane && pane!=="论文" && <div className={s.plan}>
      {pane==="配对变化图" && <Chart metric={metric}/>}
      {pane==="三线表" && <><b>{metric}</b><table>
        <thead><tr><th>时间点</th><th>配对数</th><th>均值</th><th>样本标准差</th></tr></thead>
        <tbody>{["D0","D28"].map((day,i) =>
          <tr key={day}><td>{day}</td><td>{numbers[0][0]}</td><td>{numbers[i+2][0]}</td><td>{numbers[i+7][0]}</td></tr>
        )}</tbody>
      </table></>}
      {pane==="研究报告" && <>
        <b>{metric} · 方法与结果</b><p>{method}</p><p>{prose}</p>
        <a download={metric+"-report.md"} href={"data:text/plain;charset=utf-8,"+encodeURIComponent("# "+metric+" · 合成数据\n\n"+method+"\n\n"+prose)}>下载报告 ↓</a>
      </>}
      {pane==="数字溯源" && <><p>点击上方任一带下划线的数字查看计算依据。</p><Records metric={metric}/></>}
    </div>}
  </>;
}
