'use client'

import CardStack from "@/component/CardStack";
import { useLanguage } from "@/component/LanguageContext";
import { useTheme } from "@/component/ThemeContext";

export default function Home() {
  const { lang, strings, toggleLanguage } = useLanguage();
  const { secondary, primary } = useTheme();

  return (
    <main className="min-h-screen overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-end px-4 pt-5 sm:px-6">
        <button
          type="button"
          onClick={toggleLanguage}
          aria-label={strings.toggle_language_aria}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold shadow-sm backdrop-blur-sm transition-transform hover:scale-[1.02] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-4"
          style={{
            borderColor: secondary,
            color: secondary,
            backgroundColor: "rgba(255,255,255,0.72)",
            // @ts-expect-error custom ring color via CSS variable
            "--tw-ring-color": primary,
          }}
        >
          <span aria-hidden="true" className="text-base leading-none">{lang === "pt" ? "EN" : "PT"}</span>
          <span>{strings.toggle_language}</span>
        </button>
      </div>

      <CardStack />
    </main>
  );
}
