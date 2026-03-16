'use client';
import { memo, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { localeLabels, localePrefixes, locales } from "@/i18n/config";
import { LanguageIcon } from "@heroicons/react/24/solid";


const LangSwitch = memo(function LangSwitch () {
  const pathname = usePathname();
  const { locale, path } = (() => {
    for (const key in localePrefixes) {
      if (!Object.hasOwn(localePrefixes, key)) continue;
      const prefix = localePrefixes[key as keyof typeof localePrefixes];
      if (pathname.startsWith(prefix)) {
        return { locale: key, path: pathname.slice(prefix.length) };
      }
    }
    return { locale: 'en', path: pathname };
  })();
  
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const cb = () => setExpanded(false);
    document.body.addEventListener('click', cb);
    return () => {
      document.body.removeEventListener('click', cb);
    };
  }, [expanded]);

  return (
    <>
      <div className="relative">
        <div
          className="w-30 text-gray-600 hover:text-gray-800 dark:text-gray-300 dark:hover:text-gray-100 flex items-center justify-end"
          onClick={e => {
            e.stopPropagation();
            setExpanded(true);
          }}
          aria-label="language"
        >
          <LanguageIcon className="w-6 h-6" />
        </div>
        {expanded && (
          <div className="absolute z-10 w-full shadow-2xs flex flex-col">
            {locales.map(locl => (
              <Link
                key={locl}
                href={`${localePrefixes[locl]}${path}`}
                className={`w-full px-4 py-1 flex-none text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50 ${locl === locale ? "font-bold cursor-auto" : ""}`}
                dir={locl === "ar" ? "rtl" : "ltr"}
              >
                {localeLabels[locl]}
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
});


export default LangSwitch;
