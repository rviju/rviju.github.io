import { useState } from 'react';

const actionClass =
  'inline-flex min-h-11 items-center justify-center rounded-xl border border-primary-700 bg-primary-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:border-primary-800 hover:bg-primary-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2';

export default function ArticleActions({ targetId }: { targetId: string }) {
  const [copied, setCopied] = useState(false);
  const copyText = async () => {
    const article = document.getElementById(targetId);
    if (!article) return;
    try {
      await navigator.clipboard.writeText(article.innerText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.alert(
        'Copy is not available in this browser. Please select the article text and copy it manually.'
      );
    }
  };
  const shareArticle = async () => {
    const article = document.getElementById(targetId);
    const title = document.querySelector('h1')?.textContent?.trim() || document.title;
    const shareData = {
      title,
      text: article?.innerText.slice(0, 500) || title,
      url: window.location.href,
    };
    try {
      if (navigator.share) await navigator.share(shareData);
      else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
        window.alert('Sharing is not supported in this browser. The article link has been copied.');
      } else
        window.alert(
          'Sharing is not supported in this browser. Copy the page address to share this article.'
        );
    } catch (error) {
      if ((error as Error)?.name !== 'AbortError')
        window.alert('Unable to share this article from this browser.');
    }
  };
  return (
    <div className="article-actions flex flex-wrap gap-3 print:hidden">
      <button type="button" onClick={() => window.print()} className={actionClass}>
        Print / Save as PDF
      </button>
      <button type="button" onClick={copyText} className={actionClass}>
        {copied ? 'Copied' : 'Copy article'}
      </button>
      <button type="button" onClick={shareArticle} className={actionClass}>
        Share article
      </button>
    </div>
  );
}
