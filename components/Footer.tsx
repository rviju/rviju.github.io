import Link from '@/components/Link';
import SocialIcon from '@/components/social-icons';
import siteMetadata from '@/data/siteMetadata';

export default function Footer() {
  return (
    <footer className="site-footer mt-16 w-full border-t border-[#dce5df] bg-[#f3f7f4]">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 pt-8 text-center sm:px-6 xl:px-8">
        <div className="mb-3 flex space-x-4">
          <SocialIcon kind="x" href={siteMetadata.x} size={6} />
        </div>
        <div className="mb-2 flex space-x-2 text-sm text-[#394b40]">
          <div>{siteMetadata.author}</div>
          <div>© {new Date().getFullYear()}</div>
        </div>
        <div className="mb-5 text-sm text-[#394b40]">
          <Link
            href="/contact"
            className="text-[#34483b] underline underline-offset-4 hover:text-[#173f2d]"
          >
            Contact
          </Link>
          <span className="mx-2">|</span>
          <Link
            href="/privacy-policy"
            className="text-[#34483b] underline underline-offset-4 hover:text-[#173f2d]"
          >
            Privacy Policy
          </Link>
        </div>
        <div className="mb-8 w-full max-w-5xl text-left text-xs leading-6 text-[#394b40]">
          <strong>Disclaimer:</strong> This is an independent educational resource by Vijayaraghavan
          R (Retired IOBian), and is not an official publication of Indian Overseas Bank or IBA. The
          information is provided for general educational purposes only. Regulations, rates and
          procedures may change; verify the current position and your individual circumstances with
          the concerned bank or relevant authority before acting.
          <p className="mt-2">
            The owners/authors/publishers do not assume any responsibility for actions or
            non-actions taken by people who have read the content and no one shall be entitled to
            claim for detrimental reliance based upon any information provided or expressed herein.
            Your use of any information provided herein does not constitute any type of contractual
            relationship between yourself and the providers of this information. The
            owners/authors/publishers hereby disclaim all responsibility and liability for all use
            of any information in this material.
          </p>
        </div>
      </div>
    </footer>
  );
}
