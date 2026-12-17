import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

const root = path.join(process.cwd(), "content/theory");

export type ManuscriptLocale = "zh" | "en";

export type Chapter = {
  id: string;
  slug: string;
  title: string;
  file: string;
  href: string;
};

marked.setOptions({ gfm: true, breaks: false });

export function slugOf(id: string): string {
  return id.replace(".", "-");
}

export function readManuscript(rel: string): string {
  return fs.readFileSync(path.join(root, rel), "utf8");
}

export function listChapters(locale: ManuscriptLocale): Chapter[] {
  const dir = path.join(root, locale);
  if (!fs.existsSync(dir)) return [];
  const prefix = locale === "zh" ? "/writing" : "/en/writing";
  return fs
    .readdirSync(dir)
    .filter((name) => /^\d+\.\d+\s.+\.md$/.test(name))
    .map((name) => {
      const id = name.match(/^(\d+\.\d+)/)?.[1] ?? name;
      const title = name.slice(id.length).trim().replace(/\.md$/, "");
      const slug = slugOf(id);
      return { id, slug, title, file: `${locale}/${name}`, href: `${prefix}/${slug}` };
    })
    .sort((a, b) => {
      const [aMajor, aMinor] = a.id.split(".").map(Number);
      const [bMajor, bMinor] = b.id.split(".").map(Number);
      return aMajor - bMajor || aMinor - bMinor;
    });
}

function siteHref(href: string, fromFile: string, locale: ManuscriptLocale): string {
  if (/^(https?:|mailto:|#)/i.test(href)) return href;
  const [rawPath, hash = ""] = href.split("#");
  let decoded = rawPath;
  try {
    decoded = decodeURIComponent(rawPath);
  } catch {
    decoded = rawPath;
  }
  const dir = path.posix.dirname(fromFile);
  const target = path.posix.normalize(path.posix.join(dir, decoded));
  const suffix = hash ? `#${hash}` : "";
  if (target === "README.md") return `/${suffix}`;
  if (target === "README.en.md") return `/en${suffix}`;
  if (target === "zh/index.md") return `/writing${suffix}`;
  if (target === "en/index.md") return `/en/writing${suffix}`;
  if (target === "LICENSE_NOTES.md") return `/writing/license${suffix}`;
  if (target === "LICENSE_NOTES.en.md") return `/en/writing/license${suffix}`;
  if (target === "LICENSE") {
    return locale === "zh"
      ? "https://creativecommons.org/licenses/by-nc/4.0/deed.zh-hans"
      : "https://creativecommons.org/licenses/by-nc/4.0/";
  }
  const chapter = target.match(/^(zh|en)\/(\d+\.\d+)\s.+\.md$/);
  if (chapter) {
    const base = chapter[1] === "zh" ? "/writing" : "/en/writing";
    return `${base}/${slugOf(chapter[2])}${suffix}`;
  }
  return href;
}

export function renderMarkdown(markdown: string, fromFile: string, locale: ManuscriptLocale): string {
  const html = marked.parse(markdown, { async: false }) as string;
  return html.replace(/<a href="([^"]+)"/g, (_match, href: string) => {
    const next = siteHref(href, fromFile, locale);
    const external = /^https?:/i.test(next);
    const extra = external ? ' target="_blank" rel="noreferrer noopener"' : "";
    return `<a class="text-link" href="${next}"${extra}`;
  });
}

export function renderManuscript(rel: string, locale: ManuscriptLocale): string {
  return renderMarkdown(readManuscript(rel), rel, locale);
}

export function homeManuscript(markdown: string): string {
  const afterAuthor = markdown.replace(/^[\s\S]*?\n(?:作者：|Author:)[^\n]*\n+/, "");
  const lines = afterAuthor.split("\n");
  const heading = lines.findIndex((line) => /^## (?:阅读入口|Where to start reading)\s*$/.test(line));
  if (heading === -1) return afterAuthor.trim();
  let from = heading;
  while (from > 0 && lines[from - 1].trim() === "") from -= 1;
  if (from > 0 && lines[from - 1].trim() === "---") {
    from -= 1;
    while (from > 0 && lines[from - 1].trim() === "") from -= 1;
  }
  let to = heading + 1;
  while (to < lines.length && !/^## /.test(lines[to])) to += 1;
  const kept = [...lines.slice(0, from), "", ...lines.slice(to)];
  return kept.join("\n").trim() + "\n";
}

export function readmeOpening(markdown: string): { title: string; lead: string } {
  const title = markdown.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? "";
  const afterAuthor = markdown.split(/\n(?:作者：|Author:).*\n/)[1] ?? "";
  const lead = afterAuthor.split(/\n\s*\n/)[0]?.replace(/\s+/g, " ").trim() ?? "";
  return { title, lead };
}

export function pageBody(html: string, lead: string): string {
  const withoutTitle = html.replace(/<h1>[\s\S]*?<\/h1>/, "");
  const target = lead.replace(/\s+/g, "");
  let dropped = false;
  const withoutLead = withoutTitle.replace(/<p>[\s\S]*?<\/p>/g, (paragraph) => {
    const text = paragraph.replace(/<[^>]+>/g, "").replace(/\s+/g, "");
    if (!dropped && text === target) {
      dropped = true;
      return "";
    }
    return paragraph;
  });
  return withoutLead.replace(/^\s*(?:<hr\s*\/?>\s*)+/, "");
}

export function linkedChapterHrefs(html: string): Set<string> {
  return new Set([...html.matchAll(/href="(\/(?:en\/)?writing\/\d+-\d+)"/g)].map((match) => match[1]));
}
