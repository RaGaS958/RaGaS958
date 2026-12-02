import { site } from '../content/site';

/**
 * One line about the present tense, with the month it was last true printed
 * next to it. The date is the honest part: a "now" line with no date is a
 * claim that cannot go stale, which is the same as a claim nobody can check.
 *
 * Cyan is the site's live state. This is the only place it is used, which is
 * what keeps it meaning anything.
 */
export function NowLine() {
  return (
    <p className="now">
      <i className="now__dot" aria-hidden="true" />
      <span className="mono now__key">now</span>
      <span className="now__text">{site.now.text}</span>
      <span className="mono now__since">as of {site.now.since.toLowerCase()}</span>
    </p>
  );
}
