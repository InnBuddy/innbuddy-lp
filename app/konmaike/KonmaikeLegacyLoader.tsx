"use client";

import { useEffect } from "react";

// /legacy.js を更新した時だけこのバージョン値を変える（Date.now() は使わない）
const LEGACY_SCRIPT_SRC = "/legacy.js?v=20261228-2";

export default function KonmaikeLegacyLoader() {
  useEffect(() => {
    const old = document.querySelector('script[data-nippon47-legacy="true"]');
    if (old) old.remove();

    const script = document.createElement("script");
    script.src = LEGACY_SCRIPT_SRC;
    script.setAttribute("data-nippon47-legacy", "true");
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return null;
}