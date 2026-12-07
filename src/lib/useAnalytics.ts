import { useEffect } from "react";

/**
 * Contador de visitas GoatCounter: sem cookies e sem dados pessoais, então
 * não precisa de banner de consentimento. Só liga com um código configurado
 * em profile.goatcounter e nunca conta visitas em localhost.
 */
export function useAnalytics(code: string) {
  useEffect(() => {
    if (!/^[a-z0-9-]+$/i.test(code)) return;
    if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname)) return;
    if (document.querySelector("script[data-goatcounter]")) return;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://gc.zgo.at/count.js";
    script.dataset.goatcounter = `https://${code}.goatcounter.com/count`;
    document.body.appendChild(script);
  }, [code]);
}
