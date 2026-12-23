import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLocation } from "react-router-dom";
import { X } from "lucide-react";
import "../../styles/analytics.css";

const key = "ka.analytics.v2";
const counter = 115348966;
type Choice = "allow" | "deny" | null;
type Ym = ((id: number, method: string, ...args: unknown[]) => void) & {
  a?: IArguments[];
  l?: number;
};
const host = window as Window & { ym?: Ym };

function readChoice(): Choice {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "null")?.choice;
    if (!value && JSON.parse(localStorage.getItem("ka.analytics.v1") || "null")?.choice === "deny")
      return "deny";
    if (value === "allow" || value === "deny") return value;
  } catch { /* Хранилище может быть недоступно. */ }
  return null;
}

function start() {
  if (!host.ym) {
    const queue: Ym = function () { (queue.a ??= []).push(arguments); };
    queue.l = Date.now();
    host.ym = queue;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://mc.yandex.ru/metrika/tag.js?id=" + counter;
    script.referrerPolicy = "origin";
    document.head.append(script);
  }
  host.ym(counter, "init", {
    defer: true, webvisor: true, clickmap: true, trackLinks: true,
    accurateTrackBounce: true, sendTitle: false, referrer: "",
    url: location.origin + location.pathname,
  });
}

export function Analytics() {
  const { pathname } = useLocation();
  const [choice, setChoice] = useState(readChoice);
  const [editing, setEditing] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const visible = editing || !choice;
  const enabled = choice === "allow";

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === key || event.key === null) {
        setChoice(readChoice());
        setEditing(false);
      }
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    start();
    return () => host.ym?.(counter, "destruct");
  }, [enabled]);

  useEffect(() => {
    if (enabled) host.ym?.(counter, "hit", location.origin + pathname, { referer: "" });
  }, [enabled, pathname]);

  useEffect(() => {
    const node = panel.current;
    if (!visible || !node) return;
    if (editing) node.focus({ preventScroll: true });
    const observer = new ResizeObserver(() => {
      document.body.style.setProperty("--notice-space", node.offsetHeight + 42 + "px");
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      document.body.style.removeProperty("--notice-space");
    };
  }, [visible, editing]);

  function save(next: Choice) {
    try {
      if (next !== choice) {
        localStorage.setItem(key, JSON.stringify({ choice: next, date: new Date().toISOString() }));
        localStorage.removeItem("ka.analytics.v1");
      }
    } catch { /* Выбор сохраняется в памяти текущей страницы. */ }
    setChoice(next);
    if (editing) trigger.current?.focus({ preventScroll: true });
    setEditing(false);
  }

  return <>
    <button className="analytics-settings" ref={trigger} aria-expanded={visible}
      onClick={() => setEditing(true)}>Настройки аналитики</button>
    {visible && createPortal(
      <aside className="analytics" aria-labelledby="analytics-title" ref={panel} tabIndex={-1}
        onKeyDown={e => { if (e.key === "Escape") save(choice ?? "deny"); }}>
        <div>
          <strong id="analytics-title">{choice ? enabled ? "Аналитика включена" : "Аналитика отключена" : "Мы используем cookie"}</strong>
          <p>С вашего разрешения Яндекс Метрика использует cookie и записывает действия на страницах через Вебвизор. Это помогает нам оценивать посещаемость и улучшать сайт.</p>
          <a href="/analytics-consent.html" target="_blank" rel="noreferrer">Согласие на обработку данных</a>
          {" · "}
          <a href="/privacy.html" target="_blank" rel="noreferrer">Политика конфиденциальности</a>
        </div>
        <div className="analytics-actions">
          <button className="button" onClick={() => save("allow")}>Разрешить</button>
          <button className="button" onClick={() => save("deny")}>{enabled ? "Отключить" : "Отказаться"}</button>
        </div>
        <button className="analytics-close" aria-label={choice ? "Закрыть без изменений" : "Закрыть без согласия"}
          onClick={() => save(choice ?? "deny")}><X size={20} /></button>
      </aside>, document.body)}
  </>;
}
