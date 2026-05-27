"use client";

import { useEffect } from "react";
import { useI18n } from "@/lib/i18n";

export function PageMeta() {
  const { t } = useI18n();

  useEffect(() => {
    document.title = t.meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute("content", t.meta.description);
    }
  }, [t]);

  return null;
}
