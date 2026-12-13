import ArticleActions from '@/components/ArticleActions';
import KnowledgeIcon from '@/components/KnowledgeIcon';
import Link from '@/components/Link';
import { PageSEO } from '@/components/SEO';
import { ArticleBlock, pensionArticleBySlug, pensionArticles } from '@/data/pensionArticles';
import siteMetadata from '@/data/siteMetadata';
import { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';

const relatedSlugs: Record<string, string[]> = {
  'bank-pension-framework': ['family-pension-guide', 'prepare-family-pension'],
  'family-pension-guide': ['prepare-family-pension', 'family-pension-claim-documents'],
  'prepare-family-pension': ['family-pension-guide', 'family-pension-claim-documents'],
  'family-pension-calculation': ['enhanced-family-pension', 'family-pension-guide'],
  'enhanced-family-pension': ['family-pension-calculation', 'family-pension-faqs'],
  'form-a-and-nominations': ['prepare-family-pension', 'family-pension-claim-documents'],
  'family-pension-claim-documents': ['prepare-family-pension', 'family-pension-guide'],
  'eligible-family-members': ['family-pension-guide', 'family-pension-claim-documents'],
  'joint-pension-account': ['family-pension-claim-documents', 'family-pension-guide'],
  'commutation-after-death': ['bank-pension-framework', 'family-pension-faqs'],
  'iob-pension-amendments-2024-2025': ['bank-pension-framework', 'family-pension-calculation'],
  'tax-treatment-pension-updation-arrears': ['bank-pension-framework', 'family-pension-guide'],
  'family-pension-faqs': ['family-pension-guide', 'family-pension-calculation'],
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

function RenderBlock({ block }: { block: ArticleBlock }) {
  if (block.type === 'p') return <p>{block.text}</p>;
  if (block.type === 'note') {
    return (
      <aside className="my-6 rounded-xl border-l-4 border-primary-500 bg-primary-50 px-5 py-4 text-gray-700">
        <h3 className="mb-1 font-semibold text-gray-900">{block.title}</h3>
        <p>{block.text}</p>
      </aside>
    );
  }
  if (block.type === 'table') {
    return (
      <div className="my-6 overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
          <thead className="bg-gray-50">
            <tr>
              {block.headers.map((header) => (
                <th key={header} className="px-4 py-3 font-semibold text-gray-900">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {block.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} className="px-4 py-3 align-top text-gray-700">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (block.type === 'checklist') {
    return (
      <ul className="my-4 space-y-3">
        {block.items.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="mt-1 inline-block h-4 w-4 shrink-0 rounded border border-gray-400 bg-white"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }
  const List = block.type === 'ol' ? 'ol' : 'ul';
  return (
    <List
      className={
        block.type === 'ol' ? 'my-4 list-decimal space-y-2 pl-6' : 'my-4 list-disc space-y-2 pl-6'
      }
    >
      {block.items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </List>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: pensionArticles.map((article) => ({ params: { slug: article.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const article = pensionArticleBySlug(String(params?.slug || ''));
  return article ? { props: { article } } : { notFound: true };
};

export default function PensionArticlePage({
  article,
}: {
  article: typeof pensionArticles[number];
}) {
  const articleUrl = `${siteMetadata.siteUrl}/knowledge-centre/pension/${encodeURIComponent(
    article.slug
  )}`;
  const articleDate = new Date(article.updated).toISOString();
  const relatedArticles = (relatedSlugs[article.slug] || [])
    .map((slug) => pensionArticles.find((item) => item.slug === slug))
    .filter((item): item is typeof pensionArticles[number] => Boolean(item));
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
        name: 'Pension',
        item: `${siteMetadata.siteUrl}/knowledge-centre/pension`,
      },
      { '@type': 'ListItem', position: 4, name: article.title, item: articleUrl },
    ],
  };
  const faqSchema = article.faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: article.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      }
    : null;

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
        {faqSchema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
          />
        )}
      </Head>
      <div className="pb-12 pt-5 print:pb-0 print:pt-0">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-gray-600">
          <Link href="/knowledge-centre">Knowledge Centre</Link>
          <span className="px-2">/</span>
          <Link href="/knowledge-centre/pension">Pension</Link>
          <span className="px-2">/</span>
          <span className="text-gray-800">{article.title}</span>
        </nav>
        <header className="mb-8 border-b border-gray-200 pb-8">
          <div className="mb-4 flex items-center gap-3">
            <span className="rounded-xl bg-primary-100 p-3 text-primary-700">
              <KnowledgeIcon name={article.icon} className="h-7 w-7" />
            </span>
            <span className="text-sm font-semibold uppercase tracking-wider text-primary-700">
              {article.category}
            </span>
          </div>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-gray-700">{article.description}</p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-700">
            <span>{article.readTime}</span>
            <span>
              Updated <time dateTime={articleDate}>{article.updated}</time>
            </span>
            <span>
              By{' '}
              <Link href="/about" className="font-semibold text-primary-800 underline">
                Vijayaraghavan R (Retired IOBian)
              </Link>
            </span>
          </div>
          {article.audiences?.length ? (
            <div className="mt-4 flex flex-wrap gap-2" aria-label="Relevant readers">
              {article.audiences.map((audience) => (
                <span
                  key={audience}
                  className="rounded-full bg-[#eaf3ec] px-3 py-1 text-sm font-semibold text-[#365d45]"
                >
                  {audience === 'serving'
                    ? 'Serving bank employees preparing for retirement'
                    : audience === 'retirees'
                    ? 'Bank retirees managing their pension'
                    : 'Family members who may claim family pension'}
                </span>
              ))}
            </div>
          ) : null}
        </header>
        <div className="mb-5">
          <ArticleActions targetId="printable-article" />
        </div>
        <article id="printable-article" className="knowledge-article printable-article">
          <h1 className="sr-only">{article.title} — Vijayaraghavan R (Retired IOBian)</h1>
          <p className="lead">{article.intro}</p>
          {article.sections.map((section) => (
            <section key={section.heading} className="mt-9">
              <h2>{section.heading}</h2>
              {section.blocks.map((block, index) => (
                <RenderBlock block={block} key={`${section.heading}-${index}`} />
              ))}
            </section>
          ))}
          {article.faqs?.length ? (
            <section className="mt-10">
              <h2>Frequently asked questions</h2>
              <div className="mt-5 space-y-4">
                {article.faqs.map((faq) => (
                  <details key={faq.q} className="group rounded-xl border border-gray-200 p-5">
                    <summary className="cursor-pointer list-none pr-5 font-semibold text-gray-900">
                      {faq.q}
                    </summary>
                    <p className="mt-3 text-gray-700">{faq.a}</p>
                  </details>
                ))}
              </div>
            </section>
          ) : null}
          <section className="mt-12 rounded-2xl border border-gray-200 bg-gray-50 p-5">
            <h2 className="!mt-0 text-xl">Official references and further reading</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <a
                  href="https://www.iob.bank.in/en/employees-regulations-settlement"
                  target="_blank"
                  rel="noreferrer"
                >
                  Indian Overseas Bank — Employees Regulations and Settlements
                </a>
              </li>
              <li>
                <a
                  href="https://www.iob.in/UPLOAD/CEDocuments/iobIndian_Overseas_Bank_Employees_Pension_Regulations_1995.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  Indian Overseas Bank — Employees’ Pension Regulations, 1995 (PDF)
                </a>
              </li>
              <li>
                <a
                  href="https://egazette.gov.in/WriteReadData/2024/257049.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  Official Gazette — IOB Pension Amendment Regulations, 2024
                </a>
              </li>
              <li>
                <a
                  href="https://egazette.gov.in/WriteReadData/2025/267886.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  Official Gazette — IOB Pension Amendment Regulations, 2025
                </a>
              </li>
              <li>
                <a
                  href="https://www.rbi.org.in/ScriptS/NotificationPreVersion.aspx?Histid=144&id=13442"
                  target="_blank"
                  rel="noreferrer"
                >
                  RBI — Master Directions on Disbursement of Government Pension by Agency Banks
                </a>
              </li>
              <li>
                <a
                  href="https://rbi.org.in/scripts/FS_FAQs.aspx?Id=68&fn=2"
                  target="_blank"
                  rel="noreferrer"
                >
                  RBI — FAQs on Pension Disbursement
                </a>
              </li>
              <li>
                <a
                  href="https://www.incometaxindia.gov.in/income-from-salary"
                  target="_blank"
                  rel="noreferrer"
                >
                  Income Tax Department — Income from Salary (includes pension)
                </a>
              </li>
              <li>
                <a
                  href="https://www.incometaxindia.gov.in/documents/d/guest/fn-39"
                  target="_blank"
                  rel="noreferrer"
                >
                  Income Tax Department — Guidance Note on Form 39
                </a>
              </li>
              <li>
                <a
                  href="https://www.incometaxindia.gov.in/documents/d/guest/form-39-faqs"
                  target="_blank"
                  rel="noreferrer"
                >
                  Income Tax Department — Form 39 FAQs
                </a>
              </li>
            </ul>
          </section>
          <aside className="mt-6 rounded-xl bg-amber-50 p-5 text-sm leading-6 text-amber-900">
            <strong>Important disclaimer:</strong> This article is educational material, not an
            official bank circular or an individual pension determination. Pension eligibility,
            rates and procedures depend on the applicable bank’s Pension Regulations, amendments,
            settlements and current instructions. Please verify your case with the concerned bank’s
            Pension Cell before acting.
          </aside>
        </article>
        <section className="mt-10 print:hidden" aria-labelledby="related-reading">
          <h2 id="related-reading" className="text-xl font-bold text-gray-900">
            Related reading
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {relatedArticles.map((item) => (
              <Link
                key={item.slug}
                href={`/knowledge-centre/pension/${encodeURIComponent(item.slug)}`}
                className="rounded-xl border border-gray-200 p-4 font-semibold text-gray-900 transition hover:border-primary-300 hover:bg-gray-50"
              >
                {item.title}
                <span className="mt-2 block text-sm font-normal text-primary-800">
                  Read article →
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-5 rounded-xl border border-[#dce8df] bg-[#f2f7f3] p-5">
            <h3 className="font-bold text-[#263b30]">Check a pension estimate</h3>
            <p className="mt-1 text-sm leading-6 text-[#394b40]">
              Use the pension revision calculator for an indicative comparison of pension and
              dearness relief.
            </p>
            <Link
              href="/apps/dr-calculator-preview"
              className="mt-3 inline-flex font-semibold text-[#205a40] underline underline-offset-4"
            >
              Open the Pension Revision Calculator
            </Link>
          </div>
        </section>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 pt-6 print:hidden">
          <Link href="/knowledge-centre/pension" className="font-semibold text-primary-800">
            ← Back to Pension Knowledge Centre
          </Link>
          <Link href="/knowledge-centre" className="font-semibold text-primary-800">
            All Knowledge Centre topics →
          </Link>
        </div>
      </div>
    </>
  );
}
