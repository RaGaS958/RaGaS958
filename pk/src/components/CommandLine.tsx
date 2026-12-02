import { useState } from 'react';

/**
 * Screen 8, the page's job. One action, and no form that pretends to send:
 * the line copies the address, and the mail link is a real mail link.
 */
export function CommandLine({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard refused: the mail link beside it still works.
      setCopied(false);
    }
  };

  return (
    <div className="cmd">
      <p className="mono cmd__line">
        <span className="cmd__prompt">$</span> mail pushkar --subject &quot;&hellip;&quot;
      </p>
      <div className="cmd__actions">
        <a className="cmd__primary mono" href={`mailto:${email}`}>write to me</a>
        <button type="button" className="mono cmd__copy" onClick={copy}>
          {copied ? 'copied' : 'copy the address'}
        </button>
      </div>
    </div>
  );
}
