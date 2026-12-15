import KnowledgeIcon from '@/components/KnowledgeIcon';
import Link from '@/components/Link';
import { PageSEO } from '@/components/SEO';
import { pensionArticles } from '@/data/pensionArticles';
import siteMetadata from '@/data/siteMetadata';
import Head from 'next/head';
import { useMemo, useState } from 'react';

const collectionUrl = `${siteMetadata.siteUrl}/knowledge-centre/pension`;
const articleListId = `${collectionUrl}#article-list`;
const collectionStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${collectionUrl}#collection`,
      url: collectionUrl,
      name: 'Banking Pension & Family Pension Knowledge Centre',
      description:
        'Practical banking pension and family pension guidance for serving bank employees, retirees and family members.',
      mainEntity: { '@id': articleListId },
    },
    {
      '@type': 'ItemList',
      '@id': articleListId,
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      numberOfItems: pensionArticles.length,
      itemListElement: pensionArticles.map((article, index) => ({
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
    id: 'serving' as const,
    title: 'Serving bank employees preparing for retirement',
    short: 'Plan ahead',
    description:
      'Understand pension eligibility, service records, family details, nominations and the documents to arrange before retirement.',
    icon: 'calendar' as const,
  },
  {
    id: 'retirees' as const,
    title: 'Bank retirees managing their pension',
    short: 'Manage your pension',
    description:
      'Understand your PPO, pension components, dearness relief, commutation, family pension and important updates after retirement.',
    icon: 'wallet' as const,
  },
  {
    id: 'families' as const,
    title: 'Family members who may need to claim family pension',
    short: 'Be prepared',
    description:
      'Know whom to contact, which records to locate, how to initiate a claim and what to check when family pension begins.',
    icon: 'users' as const,
  },
];

const audienceNames: Record<string, string> = {
  serving: 'Serving bank employees',
  retirees: 'Bank retirees',
  families: 'Family members',
};

export default function PensionKnowledgeCentre() {
  const [search, setSearch] = useState('');
  const [selectedAudience, setSelectedAudience] = useState<string>('all');
  const filtered = useMemo(
    () =>
      pensionArticles.filter((article) => {
        const matchesSearch = `${article.title} ${article.description} ${article.category}`
          .toLowerCase()
          .includes(search.toLowerCase());
        const matchesAudience =
          selectedAudience === 'all' ||
          article.audiences?.includes(selectedAudience as 'serving' | 'retirees' | 'families');
        return matchesSearch && matchesAudience;
      }),
    [search, selectedAudience]
  );

  const chooseAudience = (id: string) => {
    setSelectedAudience(id);
    document
      .getElementById('all-pension-articles')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <PageSEO
        title={`Banking Pension Knowledge Centre - ${siteMetadata.author}`}
        description="Practical banking pension and family pension guidance grouped for serving bank employees, retirees and family members."
      />
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionStructuredData) }}
        />
      </Head>
      <div className="pb-12 pt-6">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-600">
          <Link
            href="/knowledge-centre"
            className="font-medium text-primary-700 underline underline-offset-2"
          >
            Knowledge Centre
          </Link>
          <span className="px-2">/</span>
          <span className="text-gray-800">Banking Pension</span>
        </nav>
        <section className="rounded-3xl border border-[#d6e7dc] bg-[#e8f3ec] px-6 py-9 text-[#263b30] shadow-sm sm:px-10 sm:py-12 print:hidden">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-[#236548]">
            Pension Knowledge Centre
          </p>
          <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">
            Banking Pension &amp; Family Pension
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-[#344f40] sm:text-lg">
            A focused reference library covering bank pension rules, retirement-related records,
            pension payments and family pension. Find practical guidance organised around the needs
            of serving employees, pensioners and family members.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#reader-groups"
              className="inline-flex min-h-11 items-center rounded-xl border border-[#236548] bg-[#236548] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#194d36]"
            >
              Choose your reader group
            </a>
            <Link
              href="/apps/pension-calculator"
              className="inline-flex min-h-11 items-center rounded-xl border border-[#236548] bg-[#236548] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#194d36]"
            >
              Pension Revision Calculator
            </Link>
            <Link
              href="/apps"
              className="inline-flex min-h-11 items-center rounded-xl border border-[#236548] bg-[#236548] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#194d36]"
            >
              Explore all apps
            </Link>
          </div>
        </section>

        <section id="reader-groups" className="mt-10 scroll-mt-6">
          <div className="mb-5">
            <p className="text-sm font-bold uppercase tracking-wider text-primary-800">
              Find information relevant to you
            </p>
            <h2 className="mt-1 text-2xl font-bold text-gray-950 sm:text-3xl">
              Browse by reader group
            </h2>
            <p className="mt-2 text-base leading-7 text-gray-700">
              Choose the description that best matches your situation. The article list below will
              show only the relevant resources.
            </p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {audiences.map((audience) => (
              <button
                type="button"
                key={audience.id}
                onClick={() => chooseAudience(audience.id)}
                aria-pressed={selectedAudience === audience.id}
                className={`rounded-2xl border p-5 text-left shadow-sm transition focus:outline-none focus:ring-2 focus:ring-primary-600 focus:ring-offset-2 ${
                  selectedAudience === audience.id
                    ? 'border-primary-700 bg-[#e8f3ec]'
                    : 'border-gray-200 bg-white hover:border-primary-400 hover:bg-[#f4faf6]'
                }`}
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="rounded-xl bg-[#e8f3ec] p-3 text-primary-800">
                    <KnowledgeIcon name={audience.icon} className="h-7 w-7" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary-800">
                    {audience.short}
                  </span>
                </div>
                <h3 className="text-xl font-bold leading-7 text-gray-950">{audience.title}</h3>
                <p className="mt-3 text-base leading-7 text-gray-700">{audience.description}</p>
                <span className="mt-5 inline-flex min-h-10 items-center rounded-lg border border-primary-700 bg-primary-700 px-4 py-2 text-sm font-bold text-white">
                  Show relevant articles{' '}
                  <span aria-hidden="true" className="ml-2">
                    →
                  </span>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section
          id="all-pension-articles"
          className="mt-12 scroll-mt-6 rounded-3xl border border-[#e0e8e2] bg-[#f2f7f3] p-5 sm:p-8"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-primary-800">
                Explore the library
              </p>
              <h2 className="mt-1 text-2xl font-bold text-gray-950 sm:text-3xl">
                Pension articles and FAQs
              </h2>
              <p className="mt-2 text-base text-gray-700">
                {selectedAudience === 'all'
                  ? 'Browse all topics or narrow the list by reader group.'
                  : `Showing resources for ${
                      audienceNames[selectedAudience] || 'your reader group'
                    }.`}
              </p>
            </div>
            <label className="relative block w-full sm:max-w-xs">
              <span className="sr-only">Search pension articles</span>
              <KnowledgeIcon
                name="search"
                className="absolute left-3 top-3 h-5 w-5 text-gray-500"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search pension topics..."
                className="min-h-11 w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-10 pr-3 text-base text-gray-950 shadow-sm placeholder:text-gray-500 focus:border-primary-600 focus:ring-primary-600"
              />
            </label>
          </div>
          <div className="mt-5 flex flex-wrap gap-2" aria-label="Filter articles by reader group">
            <button
              type="button"
              onClick={() => setSelectedAudience('all')}
              className={`min-h-10 rounded-full border px-4 py-2 text-sm font-semibold ${
                selectedAudience === 'all'
                  ? 'border-primary-700 bg-primary-700 text-white'
                  : 'border-gray-300 bg-white text-gray-800 hover:border-primary-600'
              }`}
            >
              All readers
            </button>
            {audiences.map((audience) => (
              <button
                type="button"
                key={audience.id}
                onClick={() => setSelectedAudience(audience.id)}
                className={`min-h-10 rounded-full border px-4 py-2 text-sm font-semibold ${
                  selectedAudience === audience.id
                    ? 'border-primary-700 bg-primary-700 text-white'
                    : 'border-gray-300 bg-white text-gray-800 hover:border-primary-600'
                }`}
              >
                {audience.short}
              </button>
            ))}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {filtered.map((article) => (
              <article
                key={article.slug}
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-primary-300 hover:shadow-md"
              >
                <div className="flex items-start gap-4">
                  <span className="rounded-xl bg-[#e8f3ec] p-3 text-primary-800">
                    <KnowledgeIcon name={article.icon} className="h-6 w-6" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="mb-2 flex flex-wrap gap-2 text-sm text-gray-600">
                      <span>{article.readTime}</span>
                      <span aria-hidden="true">·</span>
                      <span>Updated {article.updated}</span>
                    </div>
                    <p className="text-xs font-bold uppercase tracking-wide text-primary-800">
                      {article.category}
                    </p>
                    <h3 className="mt-1 text-lg font-bold leading-7 text-gray-950">
                      <Link
                        href={`/knowledge-centre/pension/${article.slug}`}
                        className="text-primary-800 underline decoration-2 underline-offset-4 hover:text-primary-950"
                      >
                        {article.title} <span aria-hidden="true">↗</span>
                      </Link>
                    </h3>
                    <p className="mt-3 text-base leading-7 text-gray-700">{article.description}</p>
                    <p className="mt-3 text-sm leading-6 text-gray-600">
                      <span className="font-semibold text-gray-800">Relevant to:</span>{' '}
                      {article.audiences?.map((id) => audienceNames[id]).join(' · ')}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="mt-8 rounded-xl border border-dashed border-gray-400 bg-white p-8 text-center text-base text-gray-700">
              No matching pension articles. Try another keyword or choose a different reader group.
            </p>
          )}
        </section>
      </div>
    </>
  );
}
