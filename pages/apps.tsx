import Card from '@/components/Card';
import { PageSEO } from '@/components/SEO';
import appsData from '@/data/appsData';
import siteMetadata from '@/data/siteMetadata';

export default function Apps() {
  return (
    <>
      <PageSEO
        title={`Apps & Calculators - ${siteMetadata.title}`}
        description="Practical calculators and interactive tools from Viju for pension and personal finance decisions."
      />
      <div className="pb-12 pt-7">
        <section className="rounded-3xl border border-[#dce8df] bg-[#edf5ef] px-6 py-9 shadow-sm sm:px-10 sm:py-12">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-[#286b52]">
            Viju · Practical tools
          </p>
          <h1 className="text-3xl font-extrabold leading-tight text-[#263b30] sm:text-5xl">
            Apps &amp; Calculators
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-[#40564a] sm:text-lg">
            Straightforward tools to help you explore pension calculations, compare financial
            choices and make sense of important numbers. Choose a tool to get started.
          </p>
          <p className="mt-5 text-sm font-semibold text-[#42614f]">
            {appsData.length} {appsData.length === 1 ? 'tool' : 'tools'} currently available
          </p>
        </section>

        <section className="mt-9" aria-labelledby="available-apps-heading">
          <div className="mb-5">
            <p className="text-sm font-bold uppercase tracking-wider text-[#286b52]">
              Explore the tools
            </p>
            <h2
              id="available-apps-heading"
              className="mt-1 text-2xl font-bold text-[#263b30] sm:text-3xl"
            >
              Available apps
            </h2>
          </div>
          {appsData.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {appsData.map((app) => (
                <Card
                  key={app.href}
                  title={app.title}
                  description={app.description}
                  imgSrc={app.imgSrc}
                  href={app.href}
                />
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-[#cbd8d0] bg-white p-8 text-center text-[#53635c]">
              New tools are being prepared. Please check back soon.
            </p>
          )}
        </section>
      </div>
    </>
  );
}
