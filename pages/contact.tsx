import Link from '@/components/Link';
import { PageSEO } from '@/components/SEO';
import siteMetadata from '@/data/siteMetadata';

export default function Contact() {
  return (
    <>
      <PageSEO
        title={`Contact - ${siteMetadata.author}`}
        description="Contact Vijayaraghavan R and bankonviju.in"
      />
      <article className="pt-6 pb-8">
        <div className="space-y-2 pb-8 md:space-y-5">
          <h1 className="text-3xl font-extrabold leading-9 tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl sm:leading-10 md:text-5xl md:leading-14">
            Contact
          </h1>
        </div>

        <div className="prose max-w-none dark:prose-dark">
          <p>
            Thank you for visiting <strong>bankonviju.in</strong>.
          </p>
          <p>
            This website is an independent initiative aimed at sharing useful information, practical
            resources and tools relating to banking, bank retirees, pension matters, personal
            finance and other subjects of general interest.
          </p>
          <p>Your feedback and suggestions are always welcome.</p>

          <h2>Get in Touch</h2>
          <p>If you have any of the following:</p>
          <ul>
            <li>Suggestions or feedback regarding articles and publications.</li>
            <li>Queries or corrections relating to banking and pension-related information.</li>
            <li>Suggestions for improving the calculators and other applications.</li>
            <li>Issues or difficulties while using any of the website&apos;s tools.</li>
            <li>Ideas for topics that may be useful to bank retirees and senior citizens.</li>
          </ul>
          <p>You are welcome to get in touch through my social media profile.</p>

          <p>
            <strong>Connect with me on X (Twitter):</strong>
          </p>
          <p>
            <Link
              href="https://x.com/Vijay13085315"
              className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400"
            >
              Visit my X profile – Vijayaraghavan R
            </Link>
          </p>
          <p>
            I will endeavour to review genuine suggestions and feedback and make improvements
            wherever appropriate.
          </p>
          <p>Thank you for your continued support and for being a visitor to bankonviju.in.</p>

          <p>
            <strong>Vijayaraghavan R</strong>
            <br />
            <em>Retired IOBian</em>
            <br />
            <Link
              href="https://bankonviju.in/"
              className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400"
            >
              https://bankonviju.in/
            </Link>
          </p>
        </div>
      </article>
    </>
  );
}
