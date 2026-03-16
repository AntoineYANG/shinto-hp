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
          <div className="w-full">
            <h2 className="w-full mt-4 text-lg lg:text-2xl text-gray-600 dark:text-gray-300">
              {t('interests')}
            </h2>
            <p className="w-full mt-8 xl:text-lg text-gray-700 dark:text-gray-200">
              {t('ri.1')}
              <br className="lg:hidden" />
              {t('ri.2')}
              <br className="lg:hidden" />
              {t('ri.3')}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
