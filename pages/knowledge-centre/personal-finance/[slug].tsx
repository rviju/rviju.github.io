import ArticleActions from '@/components/ArticleActions';
import CopyTextButton from '@/components/CopyTextButton';
import Link from '@/components/Link';
import { PageSEO } from '@/components/SEO';
import {
  personalFinanceArticleBySlug,
  personalFinanceArticles,
} from '@/data/personalFinanceArticles';
import siteMetadata from '@/data/siteMetadata';
import { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';

const relatedSlugs: Record<string, string[]> = {
  'succession-planning': ['personal-finance-records', 'family-pension-guide'],
  'personal-finance-records': ['succession-planning', 'bank-pension-framework'],
};

const author = {
  '@type': 'Person',
  name: 'Vijayaraghavan R',
  jobTitle: 'Retired Banker',
  description:
    'Retired Indian Overseas Bank employee with more than 30 years of banking experience, writing practical educational guidance on bank pensions and personal finance.',
  url: `${siteMetadata.siteUrl}/about`,
  sameAs: [siteMetadata.x],
  knowsAbout: ['Indian bank pension', 'Family pension', 'Banking operations', 'Personal finance'],
};

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: personalFinanceArticles.map((article) => ({ params: { slug: article.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const article = personalFinanceArticleBySlug(String(params?.slug || ''));
  return article ? { props: { article } } : { notFound: true };
};

export default function PersonalFinanceArticle({
  article,
}: {
  article: typeof personalFinanceArticles[number];
}) {
  const articleUrl = `${
    siteMetadata.siteUrl
  }/knowledge-centre/personal-finance/${encodeURIComponent(article.slug)}`;
  const articleDate = new Date(article.updated).toISOString();
  const relatedArticles = (relatedSlugs[article.slug] || []).map((slug) => {
    const personalFinanceArticle = personalFinanceArticles.find((item) => item.slug === slug);
    if (personalFinanceArticle) {
      return {
        slug,
        title: personalFinanceArticle.title,
        href: `/knowledge-centre/personal-finance/${encodeURIComponent(slug)}`,
      };
    }
    return {
      slug,
      title:
        slug === 'family-pension-guide'
          ? 'Family Pension for Bank Retirees: A Complete Guide'
          : 'Bank Employees’ Pension: A Practical Guide',
      href: `/knowledge-centre/pension/${encodeURIComponent(slug)}`,
    };
  });
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl },
    headline: article.title,
    description: article.description,
    image: `${siteMetadata.siteUrl}${siteMetadata.socialBanner}`,
    datePublished: articleDate,
    dateModified: articleDate,
    author,
    publisher: {
      '@type': 'Organization',
      name: 'Bank on Viju',
      url: siteMetadata.siteUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${siteMetadata.siteUrl}${siteMetadata.siteLogo}`,
      },
    },
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteMetadata.siteUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Knowledge Centre',
        item: `${siteMetadata.siteUrl}/knowledge-centre`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Personal Finance',
        item: `${siteMetadata.siteUrl}/knowledge-centre/personal-finance`,
      },
      { '@type': 'ListItem', position: 4, name: article.title, item: articleUrl },
    ],
  };

  return (
    <>
      <PageSEO
        title={`${article.title} | ${siteMetadata.author}`}
        description={article.description}
      />
      <Head>
        <meta property="article:published_time" content={articleDate} />
        <meta property="article:modified_time" content={articleDate} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      </Head>
      <div className="pb-12 pt-5">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-gray-700 print:hidden">
          <Link href="/knowledge-centre">Knowledge Centre</Link>
          <span className="px-2">/</span>
          <Link href="/knowledge-centre/personal-finance">Personal Finance</Link>
          <span className="px-2">/</span>
          <span className="text-gray-800">{article.title}</span>
        </nav>
        <header className="mb-7 border-b border-[#dce5df] pb-7">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#286b52]">
            Personal Finance · Practical Guide
          </p>
          <h1 className="text-3xl font-extrabold leading-tight text-[#263b30] sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-[#394b40]">{article.description}</p>
          <p className="mt-4 text-sm text-gray-700">
            Updated <time dateTime={articleDate}>{article.updated}</time> · By{' '}
            <Link href="/about" className="font-semibold text-[#205a40] underline">
              Vijayaraghavan R (Retired IOBian)
            </Link>
          </p>
          <div className="mt-4 flex flex-wrap gap-2" aria-label="Relevant readers">
            {article.audiences.map((audience) => (
              <span
                key={audience}
                className="rounded-full bg-[#eaf3ec] px-3 py-1 text-sm font-semibold text-[#286b52]"
              >
                {audience === 'individuals'
                  ? 'Individuals organising their finances'
                  : audience === 'retirees'
                  ? 'Retirees managing retirement finances'
                  : 'Family members managing important records'}
              </span>
            ))}
          </div>
        </header>
        <div className="mb-5">
          <ArticleActions targetId="finance-printable" />
        </div>
        <article id="finance-printable" className="knowledge-article printable-article">
          <h1 className="sr-only">{article.title} — Vijayaraghavan R (Retired IOBian)</h1>
          <p className="lead">{article.intro}</p>
          {article.sections.map((section) => (
            <section key={section.heading} className="mt-9">
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.checklist && (
                <ul className="my-4 space-y-3">
                  {section.checklist.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-1 inline-block h-4 w-4 shrink-0 rounded border border-gray-400 bg-white"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {section.template && (
                <div className="template-sheet">
                  <div className="mb-2 flex justify-end">
                    <CopyTextButton text={section.template} />
                  </div>
                  <pre className="my-4 overflow-x-auto whitespace-pre-wrap rounded-xl border border-gray-300 bg-gray-50 p-5 text-sm leading-7 text-gray-800">
                    {section.template}
                  </pre>
                </div>
              )}
            </section>
          ))}
          <aside className="mt-10 rounded-xl border border-amber-300 bg-amber-50 p-5 text-sm leading-6 text-amber-950">
            <strong>Important:</strong> These templates are for organising information and are not
            legal instruments. Do not record passwords, PINs, CVVs or OTPs. Verify legal, tax and
            succession questions with a qualified professional.
          </aside>
        </article>
        <section className="mt-10 print:hidden" aria-labelledby="related-reading">
          <h2 id="related-reading" className="text-xl font-bold text-[#263b30]">
            Related reading
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {relatedArticles.map((item) => (
              <Link
                key={item.slug}
                href={item.href}
                className="rounded-xl border border-[#dce5df] bg-white p-4 font-semibold text-[#263b30] transition hover:border-[#a9c8b0] hover:bg-[#f7f8fb]"
              >
                {item.title}
                <span className="mt-2 block text-sm font-normal text-[#205a40]">Read guide →</span>
              </Link>
            ))}
          </div>
          <div className="mt-5 rounded-xl border border-[#dce8df] bg-[#f2f7f3] p-5">
            <h3 className="font-bold text-[#263b30]">Compare income-tax regimes</h3>
            <p className="mt-1 text-sm leading-6 text-[#394b40]">
              Explore the current financial-year tax regime comparison tool.
            </p>
            <Link
              href="/apps/it-regime-comparison/for-financial-year-2026-2027"
              className="mt-3 inline-flex font-semibold text-[#205a40] underline underline-offset-4"
            >
              Open the Income Tax Regime Comparer
            </Link>
          </div>
        </section>
        <div className="mt-10 border-t border-gray-200 pt-6 print:hidden">
          <Link href="/knowledge-centre/personal-finance" className="font-semibold text-[#205a40]">
            ← Back to Personal Finance
          </Link>
        </div>
      </div>
    </>
  );
}
