import { useState } from 'react';

export default function CopyTextButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      window.alert(
        'Copy is not available in this browser. Select the template text and copy it manually.'
      );
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="print:hidden rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100"
    >
      {copied ? 'Copied' : 'Copy this template'}
    </button>
  );
}
