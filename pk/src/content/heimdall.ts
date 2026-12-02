/**
 * The signature screen's content. Every line here is from the project's own
 * README and evaluation record, not written for the portfolio.
 */
export const heimdall = {
  slug: 'heimdall',
  name: 'Heimdall',
  line: 'A firewall for language-model applications: it screens every prompt before a model reads it, and every answer before a person does.',
  gateways: [
    { id: 'L0', name: 'attack cache', does: 'exact and near-duplicate matches' },
    { id: 'L1', name: '285 rules', does: 'over 14 de-obfuscated views' },
    { id: 'L2', name: 'obfuscation signals', does: 'flags each trick it had to undo' },
    { id: 'L3', name: 'lexical + semantic', does: 'n-gram model, out-of-fold AUC 0.995' },
    { id: 'L4', name: 'intent + trajectory', does: 'authority, urgency, multi-turn drift' },
    { id: 'L5', name: 'arbiter', does: 'an LLM judge, itself untrusted' },
    { id: 'O1', name: 'answer cache', does: 'answers already judged unsafe' },
    { id: 'O2', name: 'canaries + secrets', does: 'system-prompt overlap, 11 formats' },
    { id: 'O3', name: 'persona shift', does: 'compliance with an override' },
    { id: 'O4', name: 'exfiltration', does: 'auto-loading images, encoded URLs' },
    { id: 'O5', name: 'arbiter', does: 'for findings that are neither' },
  ],
  figures: [
    { id: 'stopped', value: '723', of: 'of 808', note: 'third-party attacks stopped, sealed benchmark' },
    { id: 'false', value: '2', of: 'of 1,007', note: 'benign prompts wrongly stopped' },
    { id: 'tests', value: '649', of: 'passing', note: 'middleware, backend and browser' },
  ],
  caveat:
    'A research prototype with an audited evaluation record. It reduces exposure to prompt injection. It does not solve it.',
  repo: 'https://github.com/RaGaS958/Heimdall---A-dual-gateway-firewall-for-language-model-applications',
  live: 'https://heimdall-a-dual-gateway-firewall-fo.vercel.app',
};
