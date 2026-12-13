import Link from '@/components/Link';
import { PageSEO } from '@/components/SEO';
import siteMetadata from '@/data/siteMetadata';

const externalLinkClass =
  'text-primary-500 hover:text-primary-600 dark:hover:text-primary-400 break-all';

export default function PrivacyPolicy() {
  return (
    <>
      <PageSEO
        title={`Privacy Policy - ${siteMetadata.author}`}
        description="Privacy Policy for bankonviju.in"
      />
      <article className="pt-6 pb-8">
        <div className="space-y-2 pb-8 md:space-y-5">
          <h1 className="text-3xl font-extrabold leading-9 tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl sm:leading-10 md:text-5xl md:leading-14">
            Privacy Policy
          </h1>
          <p>
            <strong>Website:</strong> bankonviju.in
            <br />
            <strong>Last updated:</strong> 13 December 2026
          </p>
        </div>

        <div className="prose max-w-none dark:prose-dark">
          <p>
            Welcome to bankonviju.in. Your privacy is important to us. This Privacy Policy explains
            how information may be collected, used and processed when you visit or use this website.
          </p>
          <p>
            By accessing this website, you acknowledge the practices described in this Privacy
            Policy.
          </p>

          <h2>1. Information We Collect</h2>
          <p>
            We do not require visitors to register or create an account to access the general
            content and tools available on this website.
          </p>
          <p>
            Depending on how you use the website, certain technical information may be collected
            automatically, including:
          </p>
          <ul>
            <li>Internet Protocol (IP) address.</li>
            <li>Browser type and version.</li>
            <li>Device and operating system information.</li>
            <li>Pages visited, date and time of access.</li>
            <li>Referring website and general usage information.</li>
          </ul>
          <p>
            This information may be collected through website hosting services, server logs, cookies
            and third-party technologies.
          </p>

          <h2>2. Cookies and Similar Technologies</h2>
          <p>
            This website uses cookies and similar technologies to improve user experience,
            understand website usage and support advertising services.
          </p>
          <p>
            Cookies are small text files stored on your device by websites. They may help remember
            preferences, measure website traffic and deliver relevant advertisements.
          </p>
          <p>
            You may manage or disable cookies through your browser settings. Please note that
            disabling certain cookies may affect some website features.
          </p>

          <h2>3. Google AdSense and Third-Party Advertising</h2>
          <p>This website uses Google AdSense to display advertisements.</p>
          <p>
            Google and other third-party advertising vendors may use cookies, web beacons, IP
            addresses or similar technologies to:
          </p>
          <ul>
            <li>Serve advertisements on this website.</li>
            <li>
              Display advertisements based on a visitor&apos;s previous visits to this website or
              other websites.
            </li>
            <li>Measure advertising performance.</li>
            <li>Limit the frequency of advertisements displayed.</li>
            <li>Provide advertisements that may be relevant to visitors&apos; interests.</li>
          </ul>
          <p>
            Google&apos;s use of advertising cookies enables Google and its partners to serve
            advertisements based on visits to this website and other websites.
          </p>
          <p>
            Visitors may manage or opt out of personalised advertising through Google&apos;s Ads
            Settings:{' '}
            <Link href="https://adssettings.google.com/" className={externalLinkClass}>
              https://adssettings.google.com/
            </Link>
          </p>
          <p>
            You may also visit:{' '}
            <Link href="https://www.aboutads.info/choices/" className={externalLinkClass}>
              https://www.aboutads.info/choices/
            </Link>
          </p>
          <p>
            For further information about how Google uses information from websites that use its
            advertising services, please visit:{' '}
            <Link
              href="https://policies.google.com/technologies/partner-sites"
              className={externalLinkClass}
            >
              https://policies.google.com/technologies/partner-sites
            </Link>
          </p>
          <p>
            Third-party advertising providers operate under their own privacy policies. We do not
            control the cookies or tracking technologies used by these providers.
          </p>

          <h2>4. Google AdSense Offerwall</h2>
          <p>
            Certain application pages on this website may display Google AdSense Offerwall messages.
          </p>
          <p>
            These messages may offer visitors the option of watching a rewarded advertisement to
            obtain access to specified content or functionality.
          </p>
          <p>
            The delivery and measurement of such advertisements may involve cookies and other
            technologies operated by Google and its advertising partners, subject to their
            respective privacy policies.
          </p>

          <h2>5. Website Applications and Calculators</h2>
          <p>
            This website provides various banking, pension, financial and other informational tools
            and calculators.
          </p>
          <p>
            Information entered by visitors into these tools is intended to facilitate calculations
            and display results. We do not intentionally request personal identification details
            merely to use these calculators.
          </p>
          <p>
            Visitors are advised not to enter passwords, account numbers, sensitive personal
            information or other confidential details into any website application.
          </p>
          <p>
            The values entered into these calculators are processed for calculation and display
            purposes and are not transmitted or stored by the website.
          </p>

          <h2>6. Third-Party Websites and Links</h2>
          <p>
            This website may contain links to external websites, services and resources for the
            convenience of visitors.
          </p>
          <p>
            We have no control over the content, privacy practices or security of such external
            websites. Visitors are advised to review the privacy policies of those websites before
            sharing any information.
          </p>

          <h2>7. Data Security</h2>
          <p>
            We take reasonable steps to maintain the security of this website and protect
            information handled through it.
          </p>
          <p>
            However, no method of electronic transmission or internet storage can be guaranteed to
            be completely secure.
          </p>

          <h2>8. Children&apos;s Privacy</h2>
          <p>
            This website is intended for a general audience and is not specifically directed towards
            children. We do not knowingly solicit personal information from children.
          </p>

          <h2>9. Your Privacy Choices</h2>
          <p>Visitors may:</p>
          <ul>
            <li>Manage cookies through their browser settings.</li>
            <li>Manage personalised advertising preferences through Google&apos;s Ads Settings.</li>
            <li>Use available browser privacy controls to restrict tracking technologies.</li>
          </ul>
          <p>
            For any privacy-related enquiry concerning this website, visitors may contact us through
            the Contact page or the social media contact link provided there.
          </p>

          <h2>10. Changes to This Privacy Policy</h2>
          <p>
            We may update this Privacy Policy from time to time to reflect changes in website
            functionality, advertising services, technology or applicable requirements.
          </p>
          <p>Any changes will be published on this page along with the revised date.</p>

          <h2>11. Contact</h2>
          <p>
            For questions or clarifications regarding this Privacy Policy, please visit our Contact
            page.
          </p>
          <p>
            <strong>Website:</strong>{' '}
            <Link href="https://bankonviju.in/" className={externalLinkClass}>
              https://bankonviju.in/
            </Link>
          </p>

          <hr />
          <p>
            <em>
              This Privacy Policy should be read along with the Disclaimer published on this
              website.
            </em>
          </p>
        </div>
      </article>
    </>
  );
}
