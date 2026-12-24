"use client";

import Script from "next/script";
import { useEffect } from "react";
import { siteConfig } from "@/config/site";
import { track } from "@/lib/analytics";

const id = process.env.NEXT_PUBLIC_GA_ID ?? "";
const enabled = /^G-[A-Z0-9]+$/.test(id);

/** The action behind a link worth counting, or null for ordinary links. */
function action(href: string) {
  if (href.startsWith(siteConfig.merchantSignupUrl)) return "start_trial";
  if (href.startsWith("https://wa.me/")) return "whatsapp_click";
  if (href.startsWith("tel:")) return "call_click";
  if (href.startsWith("mailto:")) return "email_click";
  return null;
}

/** Google Analytics, loaded only when NEXT_PUBLIC_GA_ID is set. */
export function Analytics() {
  useEffect(() => {
    if (!enabled) return;
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      const name = link && action(link.href);
      if (name) track(name, { page: window.location.pathname });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  if (!enabled) return null;
  return (
    <>
      <Script id="ga-setup" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config","${id}");`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
    </>
  );
}
