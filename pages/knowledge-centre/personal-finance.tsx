import KnowledgeIcon from '@/components/KnowledgeIcon';
import Link from '@/components/Link';
import { PageSEO } from '@/components/SEO';
import { personalFinanceArticles } from '@/data/personalFinanceArticles';
import siteMetadata from '@/data/siteMetadata';
import Head from 'next/head';
import { useMemo, useState } from 'react';

const collectionUrl = `${siteMetadata.siteUrl}/knowledge-centre/personal-finance`;
const articleListId = `${collectionUrl}#article-list`;
const collectionStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${collectionUrl}#collection`,
      url: collectionUrl,
      name: 'Personal Finance & Family Records Knowledge Centre',
      description:
        'Practical personal finance, succession planning and family record-keeping guides.',
      mainEntity: { '@id': articleListId },
    },
    {
      '@type': 'ItemList',
      '@id': articleListId,
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      numberOfItems: personalFinanceArticles.length,
      itemListElement: personalFinanceArticles.map((article, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: article.title,
        url: `${collectionUrl}/${encodeURIComponent(article.slug)}`,
      })),
    },
  ],
};

const audiences = [
  {
    id: 'individuals' as const,
    title: 'Individuals organising their finances',
    description:
      'People who want a clearer view of income, expenses, savings, investments, insurance and important financial records.',
  },
  {
    id: 'retirees' as const,
    title: 'Retirees managing retirement finances',
    description:
      'Retired individuals reviewing pension income, assets, liabilities, nominations and family financial arrangements.',
  },
  {
    id: 'families' as const,
    title: 'Family members managing important records',
    description:
      'Family members who may need to locate financial information, understand ownership and approach institutions.',
  },
];

export default function PersonalFinanceCentre() {
  const [activeAudience, setActiveAudience] = useState<string>('all');
  const [search, setSearch] = useState('');
  const chooseAudience = (id: string) => {
    setActiveAudience(id);
    document
      .getElementById('personal-finance-articles')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const filtered = useMemo(
    () =>
      personalFinanceArticles.filter((article) => {
        const matchesAudience =
          activeAudience === 'all' ||
          article.audiences.includes(activeAudience as 'individuals' | 'retirees' | 'families');
        const matchesSearch = `${article.title} ${article.description}`
          .toLowerCase()
          .includes(search.toLowerCase());
        return matchesAudience && matchesSearch;
      }),
    [activeAudience, search]
  );

  return (
    <>
      <PageSEO
        title={`Personal Finance and Succession Planning - ${siteMetadata.author}`}
        description="Practical personal finance guides, succession planning and printable templates for organising family financial information."
      />
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionStructuredData) }}
        />
      </Head>
      <div className="pb-12 pt-6">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-[#63736a]">
          <Link href="/knowledge-centre">Knowledge Centre</Link>
          <span className="px-2">/</span>
          <span className="font-semibold text-[#34483b]">Personal Finance</span>
        </nav>
        <section className="rounded-3xl border border-[#dce8df] bg-[#edf5ef] px-6 py-9 text-[#263b30] shadow-sm sm:px-10 sm:py-12">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-[#286b52]">
            Knowledge Centre · Personal Finance
          </p>
          <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">
            Personal Finance &amp; Family Records
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-[#40564a] sm:text-lg">
            A practical knowledge library for making sense of everyday financial choices, organising
            household records and preparing information that your family may need. Explore clear
            guides, useful tools and ready-to-use templates.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#reader-groups"
              className="inline-flex min-h-11 items-center rounded-xl border border-[#286b52] bg-[#286b52] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#1f573f]"
            >
              Choose your reader group
            </a>
            <Link
              href="/apps/it-regime-comparison/for-financial-year-2026-2027"
              className="inline-flex min-h-11 items-center rounded-xl border border-[#286b52] bg-[#286b52] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#1f573f]"
            >
              Income Tax Regime Comparer
            </Link>
            <Link
              href="/apps"
              className="inline-flex min-h-11 items-center rounded-xl border border-[#286b52] bg-[#286b52] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#1f573f]"
            >
              Explore all apps
            </Link>
          </div>
        </section>

        <section id="reader-groups" className="mt-10">
          <div className="mb-5">
            <p className="text-sm font-bold uppercase tracking-wider text-[#286b52]">
              Find information relevant to you
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#263b30] sm:text-3xl">
              Browse by reader group
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {audiences.map((audience) => (
              <button
                key={audience.id}
                type="button"
                onClick={() => chooseAudience(audience.id)}
                aria-pressed={activeAudience === audience.id}
                className={`rounded-2xl border p-5 text-left shadow-sm transition focus:outline-none focus:ring-2 focus:ring-[#286b52] focus:ring-offset-2 ${
                  activeAudience === audience.id
                    ? 'border-[#8fb59a] bg-[#e5f0e8]'
                    : 'border-[#dce8df] bg-white hover:border-[#a9c8b0] hover:bg-[#f7f8fb]'
                }`}
              >
                <span className="text-xs font-bold uppercase tracking-wider text-[#286b52]">
                  {activeAudience === audience.id ? 'Selected reader group' : 'For readers'}
                </span>
                <h3 className="mt-2 text-lg font-bold leading-7 text-[#263b30]">
                  {audience.title}
                </h3>
                <p className="mt-2 text-base leading-7 text-[#53635c]">{audience.description}</p>
                <span className="mt-4 inline-flex min-h-10 items-center rounded-lg border border-[#286b52] bg-[#286b52] px-4 py-2 text-sm font-bold text-white">
                  Show relevant guides{' '}
                  <span aria-hidden="true" className="ml-2">
                    →
                  </span>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section
          id="personal-finance-articles"
          className="mt-12 scroll-mt-6 rounded-3xl border border-[#dce8df] bg-[#f2f7f3] p-5 sm:p-8"
          aria-labelledby="articles-heading"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-[#286b52]">
                Browse the library
              </p>
              <h2
                id="articles-heading"
                className="mt-1 text-2xl font-bold text-[#263b30] sm:text-3xl"
              >
                Articles and practical guides
              </h2>
              <p className="mt-2 text-[#53635c]">
                {activeAudience === 'all'
                  ? 'Browse all guides or narrow the list by reader group.'
                  : `Showing guides for ${
                      audiences.find((audience) => audience.id === activeAudience)?.title ||
                      'your reader group'
                    }.`}
              </p>
            </div>
            <label className="block w-full sm:max-w-xs">
              <span className="sr-only">Search personal finance articles</span>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search personal finance..."
                className="min-h-11 w-full rounded-xl border border-[#cbd8d0] bg-white px-4 py-3 text-base text-[#263b30] placeholder:text-[#78877e] focus:border-[#286b52] focus:ring-[#286b52]"
              />
            </label>
          </div>
          <div
            className="mt-5 flex flex-wrap items-center gap-2"
            aria-label="Filter guides by reader group"
          >
            <button
              type="button"
              onClick={() => setActiveAudience('all')}
              className={`rounded-full border px-4 py-2 text-sm font-semibold ${
                activeAudience === 'all'
                  ? 'border-[#286b52] bg-[#eaf3ec] text-[#245b40]'
                  : 'border-[#d5dfd8] bg-white text-[#53635c]'
              }`}
            >
              All readers
            </button>
            {audiences.map((audience) => (
              <button
                key={audience.id}
                type="button"
                onClick={() => setActiveAudience(audience.id)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold ${
                  activeAudience === audience.id
                    ? 'border-[#286b52] bg-[#eaf3ec] text-[#245b40]'
                    : 'border-[#d5dfd8] bg-white text-[#53635c]'
                }`}
              >
                {audience.title}
              </button>
            ))}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {filtered.map((article) => (
              <article
                key={article.slug}
                className="rounded-2xl border border-[#dce8df] bg-white p-6 shadow-sm transition hover:border-[#a9c8b0] hover:shadow-md"
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="inline-flex rounded-xl bg-[#eaf3ec] p-3 text-[#286b52]">
                    <KnowledgeIcon
                      name={article.slug === 'succession-planning' ? 'shield' : 'file'}
                      className="h-6 w-6"
                    />
                  </span>
                  <span className="text-sm text-[#64756a]">Updated {article.updated}</span>
                </div>
                <h3 className="text-xl font-bold leading-7 text-[#263b30]">
                  <Link
                    href={`/knowledge-centre/personal-finance/${article.slug}`}
                    className="text-[#286b52] underline decoration-2 underline-offset-4 hover:text-[#1f573f]"
                  >
                    {article.title} <span aria-hidden="true">↗</span>
                  </Link>
                </h3>
                <p className="mt-3 leading-7 text-[#53635c]">{article.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="mr-1 text-sm font-semibold text-[#40564a]">Relevant to:</span>
                  {article.audiences.map((id) => (
                    <span
                      key={id}
                      className="rounded-full bg-[#edf5ef] px-3 py-1 text-xs font-semibold text-[#286b52]"
                    >
                      {audiences.find((audience) => audience.id === id)?.title}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="mt-6 rounded-xl border border-dashed border-[#cbd8d0] bg-white p-8 text-center text-[#53635c]">
              No matching guides. Try another keyword or select All readers.
            </p>
          )}
        </section>
      </div>
    </>
  );
}
