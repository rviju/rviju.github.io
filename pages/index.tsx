import KnowledgeIcon from '@/components/KnowledgeIcon';
import Link from '@/components/Link';
import NewsletterForm from '@/components/NewsletterForm';
import { PageSEO } from '@/components/SEO';
import appsData from '@/data/appsData';
import { pensionArticles } from '@/data/pensionArticles';
import { personalFinanceArticles } from '@/data/personalFinanceArticles';
import siteMetadata from '@/data/siteMetadata';

export default function Home() {
  const recentItems = [
    ...pensionArticles.slice(0, 3).map((article) => ({
      title: article.title,
      description: article.description,
      updated: article.updated,
      href: `/knowledge-centre/pension/${article.slug}`,
      type: 'Pension article',
    })),
    ...personalFinanceArticles.slice(0, 3).map((article) => ({
      title: article.title,
      description: article.description,
      updated: article.updated,
      href: `/knowledge-centre/personal-finance/${article.slug}`,
      type: 'Personal finance guide',
    })),
    ...appsData.map((app) => ({
      title: app.title,
      description: app.description,
      updated: app.updated ?? '13 December 2026',
      href: app.href,
      type: 'Calculator',
    })),
  ]
    .sort((a, b) => {
      const dateA = Date.parse(a.updated) || 0;
      const dateB = Date.parse(b.updated) || 0;
      return dateB - dateA;
    })
    .slice(0, 6);

  return (
    <>
      <PageSEO title={siteMetadata.title} description={siteMetadata.description} />
      <div className="pb-12 pt-7">
        <section className="rounded-3xl border border-[#dce8df] bg-[#edf5ef] px-6 py-10 sm:px-10 sm:py-14">
          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight text-[#263b30] sm:text-5xl">
            Welcome to Viju
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#40564a]">
            Practical tools and carefully organised information on banking pension and personal
            finance. Find clear explanations, useful checklists and practical guides.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/knowledge-centre"
              className="inline-flex items-center rounded-xl bg-[#286b52] px-5 py-3 font-semibold text-white hover:bg-[#1f573f]"
            >
              Explore Knowledge Centre
            </Link>
            <Link
              href="/apps"
              className="inline-flex items-center rounded-xl bg-[#286b52] px-5 py-3 font-semibold text-white hover:bg-[#1f573f]"
            >
              View calculators
            </Link>
          </div>
        </section>

        <section className="mt-10" aria-labelledby="centres-heading">
          <div className="mb-5">
            <p className="text-sm font-bold uppercase tracking-wider text-[#286b52]">
              Explore by topic
            </p>
            <h2 id="centres-heading" className="mt-1 text-2xl font-bold text-[#263b30] sm:text-3xl">
              Two knowledge centres
            </h2>
            <p className="mt-2 max-w-3xl leading-7 text-[#53635c]">
              Choose the area that best matches the information you are looking for.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl border border-[#d9e7dc] bg-white p-6 shadow-sm">
              <span className="mb-5 inline-flex rounded-2xl bg-[#eaf3ec] p-4 text-[#286b52]">
                <KnowledgeIcon name="wallet" className="h-8 w-8" />
              </span>
              <h3 className="text-xl font-bold text-[#263b30]">
                Banking Pension &amp; Family Pension
              </h3>
              <p className="mt-3 leading-7 text-[#53635c]">
                Guidance for serving bank employees preparing for retirement, pensioners managing
                their entitlements and family members who may need to claim family pension.
              </p>
              <Link
                href="/knowledge-centre/pension"
                className="mt-5 inline-flex font-bold text-[#286b52] underline"
              >
                Explore Pension Knowledge Centre{' '}
                <span aria-hidden="true" className="ml-2">
                  →
                </span>
              </Link>
            </article>
            <article className="rounded-2xl border border-[#dce8df] bg-white p-6 shadow-sm">
              <span className="mb-5 inline-flex rounded-2xl bg-[#eaf3ec] p-4 text-[#286b52]">
                <KnowledgeIcon name="shield" className="h-8 w-8" />
              </span>
              <h3 className="text-xl font-bold text-[#263b30]">
                Personal Finance &amp; Family Records
              </h3>
              <p className="mt-3 leading-7 text-[#53635c]">
                Understand personal financial organisation, income-tax planning, nominations,
                succession planning and the records that help families stay prepared.
              </p>
              <Link
                href="/knowledge-centre/personal-finance"
                className="mt-5 inline-flex font-bold text-[#286b52] underline"
              >
                Explore Personal Finance Centre{' '}
                <span aria-hidden="true" className="ml-2">
                  →
                </span>
              </Link>
            </article>
          </div>
        </section>

        <section className="mt-11" aria-labelledby="featured-heading">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-[#286b52]">
                Start here
              </p>
              <h2
                id="featured-heading"
                className="mt-1 text-2xl font-bold text-[#263b30] sm:text-3xl"
              >
                Featured resources
              </h2>
            </div>
            <Link href="/knowledge-centre" className="font-semibold text-[#286b52] underline">
              Browse all resources
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-[#dce8df] bg-[#edf5ef] p-5">
              <p className="text-sm font-bold text-[#286b52]">PENSION · PRACTICAL GUIDE</p>
              <h3 className="mt-2 text-lg font-bold text-[#263b30]">
                Prepare your family pension records
              </h3>
              <p className="mt-2 leading-7 text-[#53635c]">
                A practical checklist of key records and details your family should be able to
                locate.
              </p>
              <Link
                href="/knowledge-centre/pension/prepare-family-pension"
                className="mt-3 inline-block font-semibold text-[#286b52] underline"
              >
                Open checklist →
              </Link>
            </article>
            <article className="rounded-2xl border border-[#dce8df] bg-[#edf5ef] p-5">
              <p className="text-sm font-bold text-[#286b52]">PERSONAL FINANCE · FAMILY GUIDE</p>
              <h3 className="mt-2 text-lg font-bold text-[#263b30]">
                Organise your personal finance information
              </h3>
              <p className="mt-2 leading-7 text-[#53635c]">
                Use structured templates to keep track of assets, liabilities, insurance and
                important contacts.
              </p>
              <Link
                href="/knowledge-centre/personal-finance/personal-finance-records"
                className="mt-3 inline-block font-semibold text-[#286b52] underline"
              >
                Read the guide →
              </Link>
            </article>
          </div>
        </section>

        <section className="mt-11" aria-labelledby="recent-heading">
          <div className="mb-5">
            <p className="text-sm font-bold uppercase tracking-wider text-[#286b52]">
              Freshly updated
            </p>
            <h2 id="recent-heading" className="mt-1 text-2xl font-bold text-[#263b30] sm:text-3xl">
              Recently updated
            </h2>
          </div>
          <div className="divide-y divide-[#e2e9e3] rounded-2xl border border-[#dce5df] bg-white px-5">
            {recentItems.map((item) => (
              <article key={item.href} className="py-5">
                <div className="flex flex-wrap items-center gap-2 text-sm text-[#63736a]">
                  <span className="rounded-full bg-[#eef4ef] px-3 py-1 font-semibold text-[#365d45]">
                    {item.type}
                  </span>
                  <span>Updated {item.updated}</span>
                </div>
                <h3 className="mt-2 text-lg font-bold text-[#263b30]">
                  <Link href={item.href} className="hover:text-[#286b52]">
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-1 leading-7 text-[#53635c]">{item.description}</p>
              </article>
            ))}
          </div>
        </section>
        {siteMetadata.newsletter.provider !== '' && (
          <div className="flex items-center justify-center pt-8">
            <NewsletterForm />
          </div>
        )}
      </div>
    </>
  );
}
