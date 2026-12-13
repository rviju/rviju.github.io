import headerNavLinks from '@/data/headerNavLinks';
import Logo from '@/data/logo.svg';
import siteMetadata from '@/data/siteMetadata';
import { ReactNode } from 'react';
import Footer from './Footer';
import Link from './Link';
import MobileNav from './MobileNav';

interface Props {
  children: ReactNode;
}

const LayoutWrapper = ({ children }: Props) => {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="site-header w-full border-b border-[#dce5df] bg-[#f3f7f4]">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 xl:px-8 md:py-5">
          <Link href="/" aria-label={`${siteMetadata.headerTitle} home`} className="shrink-0">
            <div className="flex items-center gap-3">
              <Logo aria-hidden="true" focusable="false" className="h-12 w-12 sm:h-14 sm:w-14" />
              <div className="flex flex-col leading-tight">
                <span className="text-xl font-extrabold tracking-tight text-[#244a38] sm:text-2xl">
                  {siteMetadata.headerTitle}
                </span>
                <span className="mt-1 text-[10px] font-medium tracking-wide text-[#63736a] sm:text-xs">
                  In pursuit of knowledge.
                </span>
              </div>
            </div>
          </Link>
          <div className="flex min-w-0 items-center text-base leading-5">
            <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
              {headerNavLinks.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  className="rounded-xl px-3 py-3 text-sm font-semibold text-[#40564a] transition-colors hover:bg-[#e8f1ea] hover:text-[#205a40]"
                >
                  {link.title}
                </Link>
              ))}
            </nav>
            <div className="lg:hidden">
              <MobileNav />
            </div>
          </div>
        </div>
      </header>
      <main className="mx-auto mb-auto w-full max-w-6xl flex-grow px-4 sm:px-6 xl:px-8">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default LayoutWrapper;
