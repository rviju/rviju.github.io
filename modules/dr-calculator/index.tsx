import { PageSEO } from '@/components/SEO';
import appsData from '@/data/appsData';
import siteMetadata from '@/data/siteMetadata';

function DrCalculator() {
  return (
    <>
      <PageSEO
        title={`Pension Revision Calculator - ${siteMetadata.author}`}
        description={appsData[1].description}
      />
      <div className="pt-6 pb-8 space-y-2 md:space-y-5">
        <h1 className="text-3xl font-extrabold leading-9 tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl sm:leading-10 md:text-5xl md:leading-14">
          Pension Revision Calculator
        </h1>
        <section
          className="mt-8 rounded-lg border border-gray-200 bg-gray-50 px-6 py-10 text-center dark:border-gray-700 dark:bg-gray-800"
          aria-labelledby="coming-soon-title"
        >
          <h2
            id="coming-soon-title"
            className="text-2xl font-bold text-gray-900 dark:text-gray-100"
          >
            Coming Soon
          </h2>
          <p className="mt-3 text-lg leading-7 text-gray-600 dark:text-gray-300">
            Stay tuned and check again later.
          </p>
        </section>
      </div>
    </>
  );
}

export { DrCalculator };
