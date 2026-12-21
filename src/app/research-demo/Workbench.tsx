"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUp, ChartNoAxesCombined, ChartSpline, ChevronDown, ClipboardCheck, Database, Files, Folder, GitCompareArrows, Library, MessageSquarePlus, PanelLeft, Paperclip, RefreshCcw, Sparkles, Table2 } from "lucide-react";
import { Records, Report } from "./Report";
import s from "./demo.module.css";

const shortcuts = [
  ["项目概况", Database, "请介绍当前数据的概况，包括受试者人数和访视情况。"],
  ["数据核查", ClipboardCheck, "检查数据质量，看看有哪些缺失和无效配对。"],
  ["配对分析", GitCompareArrows, "比较鱼尾纹长度在 D0 和 D28 的变化，绘制配对图，生成三线表和研究报告。"],
  ["绘制配对图", ChartSpline, "绘制鱼尾纹长度的配对变化图。"],
  ["生成三线表", Table2, "生成鱼尾纹长度的三线表。"],
] as const;
const tidy = "这份模拟数据怎么整理成配对表？请用鱼尾纹长度举例，说明缺失和重复怎么处理，简短回答。";
const write = "基于刚才的结果，撰写论文方法和结果段落。";
const replies = {
  hello: "你好！我是颜佳 AI 科研版的皮肤影像科研助手。\n我可以帮你：\n· 查询项目数据、指标和访视信息\n· 设计或执行皮肤影像相关的统计分析\n· 检索文献、方法规范\n· 生成图表、撰写报告或导出结果",
  overview: "当前模拟项目概况：\n· 受试者：48 人\n· 访视：每人均有 D0 和 D28 两次测量\n· 记录/报告：共 96 条记录，对应 96 份模拟报告\n· 指标：4 项\n该数据为合成演示样本。",
  check: "数据质量检查结果：\n· 受试者：48 名\n· 访视：D0、D28，每人均有两次测量\n· 记录：96 次，对应 96 份模拟报告\n· 指标：4 项\n· 缺失/无效配对：未报告缺失，所有模拟指标均为完整配对\n注意：这是模拟合成样本，仅用于演示。",
  tidy: "以“鱼尾纹长度”为例，整理成配对表：\n· 主键：受试者ID + 访视（D0/D28）。\n· 宽表结构：每行一名受试者，列包括 D0_鱼尾纹长度、D28_鱼尾纹长度、差值 = D28 - D0。\n· 缺失处理：任一侧缺失则该行配对不完整；可标记为“不可配对”，不直接填补，除非有明确规则。\n· 重复处理：同一受试者同一访视出现多条记录时，先按时间戳/报告ID去重；若无法判断，保留最新或标记异常，避免重复进入分析。\n当前模拟数据中，48 名受试者均有 D0 和 D28 的完整配对，无缺失。",
  fallback: "这条问题没有对应的录制内容。可以试试下面的真实运行片段，或输入「整理数据」「核查缺失」「配对分析」。",
  cancelled: "已取消本次分析。",
};
type Kind = "explain" | keyof typeof replies | "plan" | "result";
type Turn = { question:string; kind:Kind; view:string };
const projects = [
  { title:"鱼尾纹长度随访", metric:"鱼尾纹长度", view:"配对变化图", test:/配对表怎么做/,
    question:tidy, answer:replies.tidy },
  { title:"皱纹面积变化研究", metric:"皱纹面积占比", view:"三线表", test:/百分点|相对变化率/,
    question:"百分点和相对变化率有什么区别？", answer:"百分点是前后两次占比的绝对差值。相对变化率是绝对差值除以基线占比，反映相对基线的变化幅度。" },
  { title:"粗大毛孔个体差异", metric:"粗大毛孔占比", view:"配对变化图", test:/为什么.*图|个体差异/,
    question:"毛孔占比下降，为什么还要看配对图？", answer:"配对图可直观展示每个人前后变化方向和幅度，帮助识别个体差异、异常值或改善不一致的情况。" },
  { title:"痤疮数量跟踪", metric:"痤疮数量", view:"研究报告", test:/有效|显著|0[.]05/,
    question:"痤疮数量下降但 P 大于 0.05，能说有效吗？", answer:"不能直接说有效。P > 0.05 表示在预设显著性水平下未观察到统计学显著差异，仍需结合效应量、置信区间和临床意义判断。" },
];
type Project = typeof projects[number];

function examples(project:Project):Turn[][] {
  const {metric,question,view}=project;
  const analysis:Turn={question:"比较"+metric+"在 D0 和 D28 的变化，自动选择统计方法，生成配对图和三线表。", kind:"result",view};
  return [
    [analysis],
    [{question,kind:"explain",view:""}],
    [{question:shortcuts[1][2],kind:"check",view:""},analysis,{question:write,kind:"result",view:"论文"}],
    [{question:shortcuts[0][2],kind:"overview",view:""}],
  ];
}

function route(question:string, analyzed:boolean, project:Project):Turn {
  let kind:Kind="fallback";
  let view="";
  if (projects.some(p=>p!==project && question.includes(p.metric)) || /D14|第14天|wilcoxon/i.test(question)) return {question,kind,view};
  if (question===project.question || project.test.test(question)) kind="explain";
  else if (/整理|清洗|去重|配对表|宽表|重复/.test(question)) kind="tidy";
  else if (/核查|检查|缺失|无效|质量|缺访/.test(question)) kind="check";
  else if (/概况|介绍|多少|概览|人数|指标|有哪些|访视情况/.test(question) && !/检验|分析|绘制|变化|差值/.test(question)) kind="overview";
  else if (/差值|分析|配对|报告|检验|变化|对比|比较|图|三线表|论文|撰写|溯源|鱼尾纹|执行/.test(question)) {
    kind=analyzed?"result":"plan";
    view=/论文|撰写/.test(question)?"论文":/溯源/.test(question)?"数字溯源":/图/.test(question)?"配对变化图":/三线表/.test(question)?"三线表":"研究报告";
  } else if (/你好|您好|hello|^hi|能做什么/i.test(question)) kind="hello";
  return {question,kind,view};
}

export function Workbench() {
  const [project,setProject]=useState(projects[0]);
  const [history,setHistory]=useState(()=>projects.map(examples));
  const id=projects.indexOf(project);
  const threads=history[id];
  function setThreads(next:Turn[][]){
    setHistory(history.map((group,i)=>i===id?next:group));
  }
  const {metric}=project;
  const adapt=(text:string)=>text.replaceAll("鱼尾纹长度",metric);
  function switchProject(next:Project){
    setProject(next);
    select(-1);
  }
  const [active,setActive]=useState(-1);
  const [draft,setDraft]=useState("");
  const [sidebar,setSidebar]=useState("");
  const [info,setInfo]=useState("");
  const [busy,setBusy]=useState("");

  const input=useRef<HTMLTextAreaElement>(null);
  const feed=useRef<HTMLDivElement>(null);
  const turns=threads[active]??[];
  const last=turns.at(-1);
  const pending=last?.kind==="plan";
  const analyzed=turns.some(t=>t.kind==="result");

  useEffect(()=>{
    if(!busy)return;
    const timer=setTimeout(()=>setBusy(""),busy.includes("统计")?1200:750);
    return ()=>clearTimeout(timer);
  },[busy]);
  useEffect(()=>{
    const box=feed.current;
    if(box && box.lastElementChild instanceof HTMLElement) {
      box.scrollTop=box.lastElementChild.offsetTop-box.offsetTop-12;
    }
  },[threads,active,busy]);

  function select(i:number){
    setActive(i);setDraft("");setBusy("");setInfo("");setSidebar("");
  }
  function fill(text:string){
    setDraft(text);setInfo("");input.current?.focus();
  }
  function send(text:string){
    if(busy || pending || !text.trim())return;
    const turn=route(text.trim(),analyzed,project);
    if(active<0 || active>=threads.length-4){setThreads([[...turns,turn],...threads]);setActive(0);}
    else setThreads(threads.map((t,i)=>i===active?[...t,turn]:t));
    setDraft("");setInfo("");setBusy(turn.kind==="fallback"?"匹配回放…":"正在思考…");
  }
  function confirm(ok:boolean){
    if(!last)return;
    const next:Turn={...last,kind:ok?"result":"cancelled"};
    setThreads(threads.map((t,i)=>i===active?[...t.slice(0,-1),next]:t));
    if(ok)setBusy("正在进行统计检验，生成图表和报告…");
  }
  const toolbar=<div className={s.shortcuts}>{shortcuts.map(([name,Icon,text])=>
    <button key={name} onClick={()=>fill(adapt(text))}><Icon size={15}/>{name}</button>)}</div>;
  const composer=<div className={s.composer}>
    <textarea ref={input} value={draft} maxLength={600} onChange={e=>setDraft(e.target.value)}
      aria-label="研究问题" placeholder={pending?"请先确认或取消分析计划":last?"继续提问…":"有什么想聊的？"}
      disabled={!!busy||pending} onKeyDown={e=>{
        if(e.key==="Enter"&&!e.shiftKey&&!e.nativeEvent.isComposing){e.preventDefault();send(draft);}
      }}/>
    <div className={s.tools}>
      <button aria-label="选择数据表" onClick={()=>setInfo("数据表")}><Paperclip size={16}/></button>
      <button onClick={()=>setInfo("模型")}>Qwen3.8-27B <ChevronDown size={12}/></button>
      <button onClick={()=>setInfo("指标")}><ChartNoAxesCombined size={15}/>{metric}<ChevronDown size={12}/></button>
      <i/><button className={s.send} aria-label="发送" disabled={!draft.trim()||!!busy||pending} onClick={()=>send(draft)}><ArrowUp size={17}/></button>
    </div>
  </div>;
  const note=<small>模拟数据 · 真实运行回放，输入仅在本页匹配预设对话</small>;
  return <main className={s.app}>
    {sidebar==="open" && <button className={s.overlay} aria-label="关闭菜单" onClick={()=>setSidebar("")}/>}
    <aside className={[s.sidebar,s[sidebar]].join(" ")}>
      <div className={s.brand}>颜佳 AI 科研版<button aria-label="收起侧栏" onClick={()=>setSidebar("hidden")}><PanelLeft size={15}/></button></div>
      <button className={s.newChat} onClick={()=>select(-1)}><MessageSquarePlus size={16}/>新对话</button>
      <div className={s.label}>科研项目</div>
      {projects.map(p=><button key={p.metric} className={s.project} aria-current={project===p} onClick={()=>switchProject(p)}><Folder size={16}/>{p.title}</button>)}
      {threads.length>4 && <div className={s.label}>最近的对话</div>}
      {threads.slice(0,-4).map((t,i)=><button key={i} className={s.history} aria-current={i===active} onClick={()=>select(i)}>{t[0].question}</button>)}
      <div className={s.label}>示例对话</div>
      {["查看"+metric+"分析",id===0?"怎么整理配对表、处理缺失和重复？":project.question,"从数据核查到论文撰写","这个项目有多少人参与？"].map((title,i)=>
        <button key={title} className={s.example} aria-current={active===threads.length-4+i} onClick={()=>select(threads.length-4+i)}>{title}</button>)}
      <Link className={s.back} href="/projects/deerflow-agent/">← 颜佳 AI 科研版 · 项目详情</Link>
    </aside>
    <section className={s.main}>
      <header className={s.top}>
        <button aria-label="打开侧栏" onClick={()=>setSidebar("open")}><PanelLeft size={16}/></button>
        <span className={s.badge}><Folder size={13}/>{project.title}</span><small>模拟数据</small><i/>
        <small>负责人</small>
        <button title="项目资料" onClick={()=>setInfo("项目资料")}><Library size={16}/></button>
        <button title="项目成果" onClick={()=>setInfo("项目成果")}><Files size={16}/></button>
        <button title="重新开始" onClick={()=>select(-1)}><RefreshCcw size={16}/></button>
      </header>
      {!last?<div className={s.welcome}>
        <h1>👋 你好，欢迎回来！</h1>
        <p>可以聊聊你的研究思路，也可以查询项目数据、核对指标或生成报告。</p>
        {composer}{toolbar}<button className={s.quick} onClick={()=>select(threads.length-3)}>{id===0?"怎么整理配对表、处理缺失和重复？":project.question} →</button>{note}
      </div>:<>
        <div className={s.feed} ref={feed} aria-live="polite">
          {turns.map(({question,kind,view},i)=>{
            const current=i===turns.length-1;
            const working=current && busy;
            return <div key={metric+"-"+active+"-"+i} className={s.turn}>
              <div className={s.user}>{question}</div>
              <div className={s.assistant}>
                <b><Sparkles size={15}/> {kind==="fallback"?"回放提示":"颜佳 AI 科研版"}</b>　<small>{kind!=="fallback" && "Qwen3.8-27B · 回放"}</small>
                {working?<p>{busy}</p>:<>
                  {(kind==="plan"||kind==="result") && <details><summary>工具调用 · 3 项</summary><p>✓ 检索指标与区域　 ✓ 核查访视与配对　 ✓ 核对分析条件</p></details>}
                  {kind==="plan"?<>
                    <p>用户要求比较 D0 和 D28 的变化，未明确指定统计方法，故使用自动选择。</p>
                    <div className={s.plan}><h3>确认分析计划</h3><p>确认后将配对样本、执行统计检验并生成图表和报告。</p>
                      <p>测量指标　{metric}<br/>统计方法　自动选择<br/>基线访视　D0　　随访访视　D28</p>
                      <div className={s.actions}><button className={s.primary} onClick={()=>confirm(true)}>确认执行</button><button onClick={()=>confirm(false)}>取消任务</button></div>
                    </div></>:kind==="result"?<Report metric={metric} view={view}/>:<p>{kind==="explain"?project.answer:adapt(replies[kind])}</p>}
                  {(kind==="tidy" || (kind==="explain" && id===0)) && <Records metric={metric}/>}
                  {current && !pending && <div className={s.actions}>
                    {id!==0 && kind!=="explain" && <button onClick={()=>fill(project.question)}>解读结果</button>}
                    {analyzed?<>{view!=="论文" && <button onClick={()=>fill(write)}>撰写结果</button>}<button onClick={()=>fill(adapt(tidy))}>整理数据</button></>:<>
                      {kind!=="check" && <button onClick={()=>fill(shortcuts[1][2])}>数据核查</button>}
                      {kind!=="tidy" && <button onClick={()=>fill(adapt(tidy))}>整理数据</button>}
                      <button onClick={()=>fill(adapt(shortcuts[2][2]))}>配对分析</button></>}
                  </div>}
                </>}
              </div>
            </div>;
          })}
        </div>
        <div className={s.dock}>{composer}{note}</div>
      </>}
    </section>
    {info && <div className={s.modal} onClick={()=>setInfo("")}>
      <div role="dialog" aria-label={info} onClick={e=>e.stopPropagation()}>
        <button aria-label="关闭" onClick={()=>setInfo("")}>×</button><h3>{info}</h3>
        {info==="指标"?<>{projects.map(p=><button key={p.metric} onClick={()=>switchProject(p)}>{p.metric}{p===project?" ✓":""}</button>)}<p>选择指标会进入对应的示例项目，已有对话会保留。</p></>:
        info==="项目成果"?<button onClick={()=>select(threads.length-4)}>查看{metric}分析、配对图和研究报告 →</button>:
        info==="模型"?<p>Qwen3.8-27B · 使用模拟项目实际运行的问答和工具结果。问题按主题匹配，部分回复按指标节选和整理，图表由合成数据重绘。访客输入不会发送给模型。</p>:
        <><p>{project.title} · 模拟数据<br/>四个示例项目使用同一模拟队列，按指标分开展示。48 名受试者，96 份报告，访视 D0 / D28。演示仅使用内置数据，不接收上传。</p><button onClick={()=>{select(-1);fill(adapt(tidy));}}>使用{metric}数据整理配对表 →</button></>}
      </div>
    </div>}
  </main>;
}
