import Image from './Image';
import Link from './Link';

const Card = ({ title, description, imgSrc, href }) => (
  <article className="h-full overflow-hidden rounded-2xl border border-[#dce5df] bg-white shadow-sm transition hover:border-[#a9c5b1] hover:shadow-md">
    {imgSrc && (
      <Link href={href} aria-label={`Open ${title}`} className="block">
        <Image
          alt={title}
          src={imgSrc}
          className="h-48 w-full object-contain bg-[#f3f7f4] p-4"
          width={544}
          height={306}
        />
      </Link>
    )}
    <div className="flex h-full flex-col p-6">
      <h2 className="mb-3 text-xl font-bold leading-7 tracking-tight text-[#263b30]">
        {href ? (
          <Link
            href={href}
            className="text-[#286b52] underline decoration-2 underline-offset-4 hover:text-[#1f573f]"
          >
            {title}
          </Link>
        ) : (
          title
        )}
      </h2>
      <p className="mb-5 text-base leading-7 text-[#53635c]">{description}</p>
      {href && (
        <Link
          href={href}
          className="mt-auto inline-flex min-h-11 items-center self-start rounded-xl bg-[#286b52] px-5 py-3 text-sm font-bold text-white no-underline hover:bg-[#1f573f]"
          aria-label={`Open ${title}`}
        >
          Open app{' '}
          <span aria-hidden="true" className="ml-2">
            →
          </span>
        </Link>
      )}
    </div>
  </article>
);

export default Card;
