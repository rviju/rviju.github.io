import KnowledgeIcon from '@/components/KnowledgeIcon';
import Link from '@/components/Link';
import { PageSEO } from '@/components/SEO';
import siteMetadata from '@/data/siteMetadata';

const centres = [
  {
    title: 'Banking Pension & Family Pension',
    description:
      'Understand pension eligibility, service records, pension calculations, dearness relief, commutation, family pension and the practical records to keep ready.',
    href: '/knowledge-centre/pension',
    icon: 'wallet' as const,
    tint: 'bg-[#eaf3ec] text-[#286b52]',
    audience: 'Serving employees · Retirees · Family members',
    resources: 'Articles · FAQs · Checklists',
  },
  {
    title: 'Personal Finance & Family Records',
    description:
      'Organise household finances, understand tax choices, maintain important records and prepare for nominations and succession-related responsibilities.',
    href: '/knowledge-centre/personal-finance',
    icon: 'shield' as const,
    tint: 'bg-[#eaf3ec] text-[#286b52]',
    audience: 'Individuals · Retirees · Families',
    resources: 'Guides · Tools · Templates',
  },
];

export default function KnowledgeCentre() {
  return (
    <>
      <PageSEO
        title={`Knowledge Centre - ${siteMetadata.author}`}
        description="Independent educational resources and practical guides on banking pension, family pension and personal finance."
      />
      <div className="pb-12 pt-7">
        <section className="rounded-3xl border border-[#dce8df] bg-[#edf5ef] px-6 py-10 sm:px-10 sm:py-12">
          <p className="mb-3 text-sm font-bold uppercase tracking-wider text-[#286b52]">
            Knowledge Centre
          </p>
          <h1 className="text-3xl font-extrabold leading-tight text-[#263b30] sm:text-5xl">
            Information for important life decisions
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#40564a]">
            Explore two focused libraries of practical information. Each brings together articles,
            checklists and useful resources, organised around the topics and people they are
            intended to help.
          </p>
        </section>
        <section className="mt-10">
          <div className="mb-5">
            <p className="text-sm font-bold uppercase tracking-wider text-[#286b52]">
              Choose a knowledge centre
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#263b30] sm:text-3xl">
              What would you like to explore?
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {centres.map((centre) => (
              <article
                key={centre.href}
                className="rounded-2xl border border-[#dce5df] bg-white p-7 shadow-sm"
              >
                <span className={`mb-5 inline-flex rounded-2xl p-4 ${centre.tint}`}>
                  <KnowledgeIcon name={centre.icon} className="h-8 w-8" />
                </span>
                <h3 className="text-2xl font-bold leading-8 text-[#263b30]">{centre.title}</h3>
                <p className="mt-3 leading-7 text-[#53635c]">{centre.description}</p>
                <p className="mt-5 text-sm font-semibold text-[#53635c]">For: {centre.audience}</p>
                <p className="mt-1 text-sm text-[#63736a]">Includes: {centre.resources}</p>
                <Link
                  href={centre.href}
                  className="mt-6 inline-flex rounded-xl bg-[#286b52] px-5 py-3 font-semibold text-white hover:bg-[#1f573f]"
                >
                  Explore this centre <span className="ml-2">→</span>
                </Link>
              </article>
            ))}
          </div>
        </section>
        <p className="mt-9 text-base leading-7 text-[#53635c]">
          Resources are intended for general education and practical reference. Where rules, tax
          provisions or legal rights apply, check the latest official information and obtain
          professional advice where appropriate.
        </p>
      </div>
    </>
  );
}
