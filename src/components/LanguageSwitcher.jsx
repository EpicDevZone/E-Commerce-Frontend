"use client";

import i18n from "@/i18n/i18n";
import usePreferenceStore from "@/stores/preferencesStore";
import { useEffect } from "react";

const LanguageSwitcher = () => {
  const { changeLanguage } = usePreferenceStore.getState();

  const language = usePreferenceStore((state) => state.language);

  async function updateLanguage() {
    await i18n.changeLanguage(language);
  }

  useEffect(() => {
    updateLanguage();
  }, [language]);

  return (
    <select
      aria-label="Choose language"
      value={language}
      onChange={(e) => changeLanguage(e.target.value)}
      className="language-switcher rounded-md border border-slate-300 bg-white px-2 py-1 text-sm font-medium text-slate-900 outline-none focus-visible:ring-2 focus-visible:ring-primary dark:border-slate-600 dark:bg-gray-800 dark:text-white"
    >
      <option value="en">EN</option>
      <option value="ne">NE</option>
      <option value="fr">FR</option>
    </select>
  );
};

export default LanguageSwitcher;
