"use client";

import Link from "next/link";
import { useState } from "react";
import type { NoteCategory, NoteEntry } from "@/lib/portfolio";

type NotesNotebookProps = {
  notes: NoteEntry[];
  categories: readonly NoteCategory[];
};

export function NotesNotebook({ notes, categories }: NotesNotebookProps) {
  const [activeCategory, setActiveCategory] = useState<NoteCategory | "All">("All");
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();
  const visibleNotes = notes.filter((note) => {
    if (activeCategory !== "All" && !note.categories.includes(activeCategory)) return false;
    if (!normalizedQuery) return true;
    const searchable = [note.title, note.summary, ...note.categories].join(" ").toLowerCase();
    return searchable.includes(normalizedQuery);
  });

  const isFiltered = activeCategory !== "All" || normalizedQuery.length > 0;
  const countFor = (category: NoteCategory | "All") =>
    category === "All"
      ? notes.length
      : notes.filter((note) => note.categories.includes(category)).length;

  function clearFilters() {
    setActiveCategory("All");
    setQuery("");
  }

  return (
    <div className="notebook">
      <aside className="notebook-index" aria-label="笔记索引">
        <p className="meta-label">Index</p>
        <div className="category-group" role="group" aria-label="按分类筛选笔记">
          {(["All", ...categories] as const).map((category) => (
            <button
              key={category}
              type="button"
              className="category-button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              <span>{category}</span>
              <span className="category-count">{String(countFor(category)).padStart(2, "0")}</span>
            </button>
          ))}
        </div>
        <p className="notebook-side-note">
          目前收录了 {notes.length} 篇项目笔记。更多学习记录还在整理，写清楚之后再放上来。
        </p>
      </aside>

      <div className="notebook-main">
        <div className="notebook-toolbar">
          <label className="note-search">
            <span className="meta-label">Search notes</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜索标题、摘要或分类"
              autoComplete="off"
            />
          </label>
          <p className="note-count" aria-live="polite">
            {String(visibleNotes.length).padStart(2, "0")} / {String(notes.length).padStart(2, "0")} 篇
          </p>
        </div>

        {visibleNotes.length > 0 ? (
          <ol className="note-list">
            {visibleNotes.map((note) => (
              <li className="note-item" key={note.id}>
                <div className="note-meta">
                  <time dateTime={note.dateTime}>{note.date}</time>
                  <span aria-hidden="true">/</span>
                  <span>{note.categories.join(" / ")}</span>
                </div>
                <h3 className="note-title">
                  <Link href={note.href}>
                    <span>{note.title}</span>
                    <span className="note-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </Link>
                </h3>
                <p className="note-summary">{note.summary}</p>
              </li>
            ))}
          </ol>
        ) : (
          <div className="notebook-empty" aria-live="polite">
            <p>{normalizedQuery ? "没有找到匹配的笔记。" : "这个分类暂时还没有笔记。"}</p>
            {isFiltered ? (
              <button type="button" className="text-button" onClick={clearFilters}>
                清除筛选
              </button>
            ) : null}
          </div>
        )}

        <p className="notebook-foot">目前的笔记都来自已有的项目详情页。</p>
      </div>
    </div>
  );
}
