import type { Locale, Localized } from "./types";

export function textOf(value: Localized, locale: Locale): string {
  return value[locale];
}

export const ui = {
  zh: {
    loading: "正在读取这张网。",
    error: "这张网没有读出来。",
    points: "信息点",
    detail: "这个点里的信息",
    links: "相连的线",
    weight: "粗细",
    toward: "指向",
    from: "来自",
    empty: "还没有点。",
    drag: "拖动可以转动。点一个点，读里面的信息。",
    spin: "拖动可以转动。",
    move: "拖动可以移动画面，滚轮可以缩放。",
    flow: "拖动可以移动画面，滚轮可以缩放。点一个点，读里面的信息。",
  },
  en: {
    loading: "Loading this graph.",
    error: "This graph did not load.",
    points: "Points",
    detail: "What this point holds",
    links: "Connected lines",
    weight: "Weight",
    toward: "Toward",
    from: "From",
    empty: "There are no points yet.",
    drag: "Drag to turn it. Choose a point to read what it holds.",
    spin: "Drag to turn it.",
    move: "Drag to move the view, scroll to zoom.",
    flow: "Drag to move the view, scroll to zoom. Choose a point to read what it holds.",
  },
} as const;
