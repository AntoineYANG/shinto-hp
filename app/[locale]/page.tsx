import { getTranslations } from "next-intl/server";


export default async function HomePage() {
  const t = await getTranslations('HomePage');
  
  return (
    <div className="flex-1 flex flex-col items-center justify-center h-full bg-zinc-50 font-sans dark:bg-black">
      <main className="flex-1 flex w-full h-full flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="text-5xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-7xl">
          {t('title')}
        </h1>
        <p className="mt-4 text-2xl text-gray-600 dark:text-gray-300">
          {t('description')}
        </p>
      </main>
    </div>
  );
}
