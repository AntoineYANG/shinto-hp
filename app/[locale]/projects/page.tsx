import { getTranslations } from "next-intl/server";


const projectCount = 3;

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
            <dl key={i} className="w-full mb-6 px-4 lg:px-12 py-6 lg:py-10 shadow rounded-2xl">
              <dt>
                Project title
              </dt>
              <dd>
                {t(`item.${i}.name`)}
              </dd>
              <dt>
                Description
              </dt>
              <dd>
                {t(`item.${i}.description`)}
              </dd>
              <dt>
                Tech stack
              </dt>
              <dd>
                {t(`item.${i}.tech stack`)}
              </dd>
              <dt>
                GitHub
              </dt>
              <dd>
                {t(`item.${i}.github`)}
              </dd>
              <dt>
                Demo
              </dt>
              <dd>
                {t(`item.${i}.demo`)}
              </dd>
            </dl>
          ))}
        </div>
      </main>
    </div>
  );
}
