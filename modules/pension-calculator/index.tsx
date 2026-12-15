import { PageSEO } from '@/components/SEO';
import appsData from '@/data/appsData';
import siteMetadata from '@/data/siteMetadata';

const pensionAppDescription =
  appsData.find((app) => app.href === '/apps/pension-calculator')?.description ??
  'Pension revision calculator and dearness relief estimation tool.';

function DrCalculator() {
  return (
    <>
      <PageSEO
        title={`Pension Revision Calculator - ${siteMetadata.author}`}
        description={pensionAppDescription}
      />
      <div className="pt-6 pb-8 space-y-2 md:space-y-5">
        <h1 className="text-3xl font-extrabold leading-9 tracking-tight text-gray-900 sm:text-4xl sm:leading-10 md:text-5xl md:leading-14">
          Pension Revision Calculator
        </h1>
        <section
          className="mt-8 rounded-lg border border-gray-200 bg-gray-50 px-6 py-10 text-center"
          aria-labelledby="coming-soon-title"
        >
          <h2 id="coming-soon-title" className="text-2xl font-bold text-gray-900">
            Coming Soon
          </h2>
          <p className="mt-3 text-lg leading-7 text-gray-600">Stay tuned and check again later.</p>
        </section>
      </div>
    </>
  );
}

export { DrCalculator };
