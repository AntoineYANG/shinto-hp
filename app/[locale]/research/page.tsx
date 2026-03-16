import { getTranslations } from "next-intl/server";


export default async function ResearchPage() {
  const t = await getTranslations('Research');
  
  return (
    <div className="flex-1 flex flex-col items-center justify-center h-full bg-zinc-50 font-sans dark:bg-black">
      <main className="flex-1 flex w-full h-full flex-col items-center px-16 bg-white dark:bg-black">
        {/* hero */}
        <div className="w-full flex-none min-h-[33vh] lg:h-[calc(100vh-56px)] py-12 lg:py-32 flex flex-col items-center lg:items-start justify-around">
          <h1 className="w-full py-[1em] text-2xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-white">
            {t('title')}
          </h1>
          <h2 className="hidden">
            Hero
          </h2>
          <p className="w-full mt-4 text-gray-600 dark:text-gray-300">
            {t('interests')}
          </p>
          <p className="w-full mt-12 text-gray-900 dark:text-gray-50">
            Natural language processing /
            Data Visualization /
            Human-computer interaction
          </p>
        </div>
      </main>
    </div>
  );
}
