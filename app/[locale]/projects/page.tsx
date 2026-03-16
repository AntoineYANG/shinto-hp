import Link from "next/link";
import { getTranslations } from "next-intl/server";
import Image from "next/image";


const projectCount = 2;

export default async function ProjectsPage() {
  const t = await getTranslations('Projects');
  
  return (
    <div className="flex-1 flex flex-col items-center justify-center h-full bg-zinc-50 font-sans dark:bg-black">
      <main className="flex-1 flex w-full h-full flex-col items-center px-16 bg-white dark:bg-black">
        <div className="w-full flex-none min-h-[33vh] lg:h-[calc(100vh-56px)] py-12 lg:py-32 flex flex-col items-center lg:items-start justify-around">
          <h1 className="w-full py-[1em] text-2xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-white">
            {t('title')}
          </h1>
        </div>
        <div className="w-full py-12">
          {new Array(projectCount).fill(0).map((_, i) => (
            <div key={i} className="w-full mb-6 px-4 lg:px-12 py-6 lg:py-10 shadow rounded-2xl flex flex-col lg:flex-row items-center lg:items-start space-y-6 lg:space-y-0 space-x-0 lg:space-x-12">
              <Image
                src={t(`item.${i}.image_src`)}
                width={300}
                height={200}
                alt={t(`item.${i}.name`)}
                className="flex-none"
                draggable={false}
              />
              <dl className="space-y-2">
                <dt className="text-gray-600 dark:text-gray-300">
                  {t('label.title')}
                </dt>
                <dd className="text-gray-800 dark:text-gray-100">
                  {t(`item.${i}.name`)}
                </dd>
                <dt className="text-gray-600 dark:text-gray-300">
                  {t('label.description')}
                </dt>
                <dd className="text-gray-700 dark:text-gray-200">
                  {t(`item.${i}.description`)}
                </dd>
                <dt className="text-gray-600 dark:text-gray-300">
                  {t('label.tech_stack')}
                </dt>
                <dd className="text-gray-700 dark:text-gray-200">
                  {t(`item.${i}.tech_stack`)}
                </dd>
                <dt className="text-gray-600 dark:text-gray-300">
                  GitHub
                </dt>
                <dd className="text-gray-700 dark:text-gray-200">
                  <Link href={t(`item.${i}.github`)} className="hover:underline">
                    {t(`item.${i}.github`)}
                  </Link>
                </dd>
              </dl>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
