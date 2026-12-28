"use client";

import { useEffect } from "react";

// 読み込み順 (logic, map, i18n ※3D用の three.min.js / bg3d.js を除外)
const SCRIPTS = ["/js/logic.js", "/js/map.js", "/js/i18n.js"];

function loadScript(src: string) {
  return new Promise<void>((resolve) => {
    const s = document.createElement("script");
    s.src = src;
    s.async = false;
    s.onload = () => resolve();
    s.onerror = () => {
      console.error("[SHIRANGAKE] failed to load", src);
      resolve();
    };
    document.body.appendChild(s);
  });
}

export default function Boot() {
  useEffect(() => {
    const w = window as any;
    const hasHash = Boolean(window.location.hash);
    let cancelled = false;
    let blockAutoScroll = !hasHash;
    let mapUnlockTimer: number | null = null;
    const timers: number[] = [];

    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
      timers.push(id);
      return id;
    };

    const originalScrollIntoView = Element.prototype.scrollIntoView;

    Element.prototype.scrollIntoView = function (...args: any[]) {
      if (blockAutoScroll) return;
      return originalScrollIntoView.apply(
        this,
        args as [boolean | ScrollIntoViewOptions | undefined]
      );
    };

    // 地図エリア(.map-svg)をクリックした直後は下への自動スクロールを止め、
    // 右側の地域パネル(.region-panel)内の選択肢を強調させる
    const handleMapClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest(".map-svg")) {
        blockAutoScroll = true;

        requestAnimationFrame(() => {
          const panel = document.querySelector(".region-panel");
          if (panel) {
            panel.classList.remove("is-updated");
            void (panel as HTMLElement).offsetWidth;
            panel.classList.add("is-updated");
          }
        });

        if (mapUnlockTimer !== null) window.clearTimeout(mapUnlockTimer);
        mapUnlockTimer = schedule(() => {
          blockAutoScroll = false;
          mapUnlockTimer = null;
        }, 500);
      }
    };

    document.addEventListener("click", handleMapClick, true);

    (async () => {
      // Strict Mode の二重マウントや再読み込み時でも重複実行を防ぐ
      if (!w._shirangakeScriptsPromise) {
        w._shirangakeScriptsPromise = (async () => {
          for (const src of SCRIPTS) await loadScript(src);
        })();
      }
      await w._shirangakeScriptsPromise;
      if (cancelled) return;

      if (hasHash) {
        const hashId = decodeURIComponent(window.location.hash.slice(1));
        schedule(() => {
          blockAutoScroll = false;
          const target = document.getElementById(hashId);
          if (target) target.scrollIntoView({ behavior: "auto" });
        }, 150);
      } else {
        schedule(() => {
          blockAutoScroll = false;
        }, 400);
      }
    })();

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
      if (mapUnlockTimer !== null) window.clearTimeout(mapUnlockTimer);
      document.removeEventListener("click", handleMapClick, true);
      Element.prototype.scrollIntoView = originalScrollIntoView;
    };
  }, []);

  return null;
}