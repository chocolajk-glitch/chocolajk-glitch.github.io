import { useState } from "react";
import pairs from "./pairs.json";
import s from "./demo.module.css";

const numbers = [
  ["48","有效样本量","同时有 D0 和 D28 测量的受试者数"],
  ["0","排除数","48 位受试者均有完整配对"],
  ["17.49mm","基线均值","D0 测量值之和 ÷ 48"],
  ["15.70mm","随访均值","D28 测量值之和 ÷ 48"],
  ["-1.79mm","平均差值","每对 D28 − D0 的差值之和 ÷ 48"],
  ["-10.24%","相对变化率","平均差值 ÷ 基线均值 × 100%，使用未舍入数值"],
  ["P < 0.001","双侧 P 值","差值正态性检验 P = 0.9712，采用双侧配对 t 检验"],
  ["2.54mm","基线标准差","D0 样本标准差，分母为 47"],
  ["3.03mm","随访标准差","D28 样本标准差，分母为 47"],
];
const method = "使用固定种子生成的合成配对样本演示统计流程。研究指标为鱼尾纹长度，按D28减D0计算每人的变化量，仅对完整配对计算均值和样本标准差，不填补缺失值。对配对差值进行 Shapiro–Wilk 检验，P ≥ 0.05 时选用配对 t 检验，否则选用符号秩检验。采用双侧配对 t 检验评估平均差值。";
const parts = ["【固定种子合成样本】鱼尾纹长度纳入","对，排除","人。D0均值为","，D28均值为","，平均差值为","，相对变化率为","。双侧配对 t 检验结果为","。合成数据仅供演示。基线和随访的样本标准差分别为","和","。 本分析仅描述纳入配对的组内变化，不能单独据此判断干预效果或因果关系。"];
const prose = parts.map((t,i)=>t+(numbers[i]?.[0]??"")).join("");
const csv = ["序号,D0 (mm),D28 (mm),差值 (mm)", ...pairs.map(([a,b],i)=>[i+1,a,b,(b-a).toFixed(3)].join(","))].join("\n");

export function Records(){
  return <details><summary>配对明细 · 48 对模拟数据</summary>
    <a download="paired.csv" href={"data:text/csv;charset=utf-8,"+encodeURIComponent("\uFEFF"+csv)}>下载整理后的 CSV ↓</a>
    <table><thead><tr><th>序号</th><th>D0</th><th>D28</th><th>差值 (mm)</th></tr></thead>
      <tbody>{pairs.map(([a,b],i)=><tr key={i}><td>{i+1}</td><td>{a}</td><td>{b}</td><td>{(b-a).toFixed(3)}</td></tr>)}</tbody>
    </table></details>;
}

function Chart(){
  const y=(v:number)=>245-(v-8)*13;
  return <figure><b>鱼尾纹长度 (mm) · 每条线代表一位受试者</b>
    <svg viewBox="0 0 500 285" className={s.chart} role="img" aria-label="48 对测量，蓝线为下降，橙线为上升">
      {[8,12,16,20,24].map(v=><g key={v}><text x="8" y={y(v)+5} fill="#aaa">{v}</text><path d={"M40 "+y(v)+"h430"} stroke="#444"/></g>)}
      {pairs.map(([a,b],i)=><g key={i} stroke={a>b?"#71bdf9":"#ffbd79"} opacity=".67">
        <title>{i+1} · {a} → {b} mm</title><line x1="90" x2="420" y1={y(a)} y2={y(b)} strokeWidth="1.6"/>
        <circle cx="90" cy={y(a)} r="3"/><circle cx="420" cy={y(b)} r="3"/>
      </g>)}
      <g fill="white" textAnchor="middle"><text x="90" y="272">D0</text><text x="420" y="272">D28</text></g>
    </svg><small>蓝色表示缩短，橙色表示增长。</small></figure>;
}

export function Report({view}:{view:string}){
  const [index,setIndex]=useState(-1);
  const [pane,setPane]=useState(view);
  const writing=view==="论文";
  return <>
    {writing && <><b>方法</b><p>{method}</p><b>结果</b></>}
    <p>{numbers.slice(0,writing?9:7).map(([v,label],i)=><span key={label}>{parts[i]}<button className={s.value} title={label} onClick={()=>setIndex(index===i?-1:i)}>{v}</button></span>)}{writing?parts[9]:"。合成数据仅供演示。"}</p>
    {index>=0 && <div className={s.plan}><b>数字溯源 · {numbers[index][1]}</b><p>{numbers[index][2]}　→　{numbers[index][0]}</p><Records/></div>}
    <div className={s.actions}>{["配对变化图","三线表","研究报告","数字溯源"].map(name=><button key={name} aria-pressed={pane===name} onClick={()=>setPane(pane===name?"":name)}>{name}</button>)}</div>
    {pane && pane!=="论文" && <div className={s.plan}>
      {pane==="配对变化图" && <Chart/>}
      {pane==="三线表" && <><b>鱼尾纹长度</b><table><thead><tr><th>时间点</th><th>配对数</th><th>均值</th><th>样本标准差</th></tr></thead><tbody><tr><td>D0</td><td>48</td><td>17.49mm</td><td>2.54mm</td></tr><tr><td>D28</td><td>48</td><td>15.70mm</td><td>3.03mm</td></tr></tbody></table></>}
      {pane==="研究报告" && <><b>鱼尾纹长度 · 方法与结果</b><p>{method}</p><p>{prose}</p><a download="report.md" href={"data:text/plain;charset=utf-8,"+encodeURIComponent("# 鱼尾纹长度 · 合成数据\n\n"+method+"\n\n"+prose)}>下载报告 ↓</a></>}
      {pane==="数字溯源" && <><p>点击上方任一带下划线的数字查看计算依据。</p><Records/></>}
    </div>}
  </>;
}
