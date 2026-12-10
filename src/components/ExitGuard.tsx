"use client";

import { useEffect } from "react";

/**
 * Sayfa/sekme kapatılırken çıkış onayı ("Programdan çıkmak istiyor musunuz?").
 * Not: Tarayıcılar güvenlik gereği özel metni göstermez; kendi standart onay kutusunu açar.
 * Site içi gezinme (Next Link) bu onayı tetiklemez.
 */
export default function ExitGuard() {
  useEffect(() => {
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "Programdan çıkmak istiyor musunuz?";
      return e.returnValue;
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, []);
  return null;
}
