import Link from "next/link";
import { getTranslations } from "next-intl/server";


export default async function HomePage() {
  const t = await getTranslations('HomePage');
  
  return (
    <div className="flex-1 flex flex-col items-center justify-center h-full bg-zinc-50 font-sans dark:bg-black">
      <main className="flex-1 flex w-full h-full flex-col items-center px-16 bg-white dark:bg-black">
        {/* hero */}
        <div className="w-full flex-none min-h-[33vh] lg:h-[calc(100vh-56px)] py-12 lg:py-32 flex flex-col items-center lg:items-start justify-around">
          <h1 className="w-full py-[1em] text-2xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-white">
            {t('hero.title')}
          </h1>
          <h2 className="hidden">
            Hero
          </h2>
          <p className="w-full my-5 text-lg xl:text-2xl text-gray-600 dark:text-gray-300">
            {t('hero.description.1')}
            <br className="lg:hidden" />
            {t('hero.description.2')}
            <br className="lg:hidden" />
            {t('hero.description.3')}
          </p>
          <p className="w-full mt-4 text-gray-600 dark:text-gray-300">
            {t('hero.intro')}
          </p>
          <p className="w-full mt-12 text-gray-900 dark:text-gray-50">
            Next.js / TypeScript / React / AI
          </p>
          <p className="w-full mt-16 text-gray-600 dark:text-gray-300">
            {t('hero.outro')}
          </p>
          {/* quick links */}
          <div className="w-full flex-none py-12 lg:py-24 flex flex-col items-center lg:items-start justify-around">
            <h2 className="hidden">
              Quick Links
            </h2>
            <div className="w-full flex lg:px-32 items-center justify-around text-gray-800 dark:text-gray-100">
              <Link href="projects" className="hover:underline">
                {t('quick_links.projects')}
              </Link>
              <Link href="research" className="hover:underline">
                {t('quick_links.research')}
              </Link>
              <Link href="https://github.com/AntoineYANG/" className="hover:underline">
                GitHub
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
