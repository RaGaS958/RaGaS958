/**
 * The case-study bodies. Everything here comes from the project's own README,
 * evaluation record or deployment notes. Where a project has no written
 * account of what went wrong, it gets no "what broke" section rather than an
 * invented one: six of these eleven were documented as they were built, and
 * the other five are honestly shorter for it.
 */

export type Case = {
  slug: string;
  /** Why the thing exists, in one or two sentences. */
  problem: string;
  /** The architecture, typed. Rendered as a diagram in the page's own characters. */
  stages: { id: string; name: string; does: string }[];
  stagesCaption: string;
  /** The one stage the accent belongs on. Only where one stage really is the point. */
  accent?: string;
  numbers?: { value: string; of: string; note: string }[];
  /** What went wrong and what it changed. Only where it was written down. */
  broke?: { title: string; body: string }[];
  limits?: string[];
};

export const cases: Record<string, Case> = {
  heimdall: {
    slug: 'heimdall',
    problem:
      'A language model cannot tell an instruction from a quotation, so any text it reads can redirect it. Most defences are one classifier in front of the model; this one screens the prompt on the way in and the answer on the way out, and shows its working for both.',
    stagesCaption: 'Heimdall, gateway to gateway',
    accent: '4',
    stages: [
      { id: '1', name: 'canonicalize', does: 'up to 14 de-obfuscated views' },
      { id: '2', name: 'L0 cache', does: 'attacks already confirmed' },
      { id: '3', name: 'L1 to L4', does: 'rules, lexical, semantic, intent' },
      { id: '4', name: 'L5 arbiter', does: 'an LLM judge, itself untrusted' },
      { id: '5', name: 'human review', does: 'when the machine cannot decide' },
      { id: '6', name: 'harden', does: 'hierarchy, canary, boundaries' },
      { id: '7', name: 'three providers', does: 'Gemini, Groq, Mistral in parallel' },
      { id: '8', name: 'O1 to O5', does: 'on every provider answer' },
    ],
    numbers: [
      { value: '723', of: 'of 808', note: 'third-party attacks stopped, sealed benchmark half' },
      { value: '2', of: 'of 1,007', note: 'benign prompts wrongly stopped' },
      { value: '649', of: 'passing', note: 'middleware, backend and browser tests' },
      { value: '285', of: 'rules', note: 'scanned under a 50ms regex budget' },
    ],
    broke: [
      {
        title: 'The arbiter was trusted, and should not have been',
        body: 'The LLM judge reads attacker text, which makes it part of the attack surface. Live runs showed it clearing signals that other layers had raised. It now cannot clear corroborated critical evidence on its own, and when it clears a hard signal a person decides.',
      },
      {
        title: 'Unreadable verdicts, then verdicts that moved',
        body: 'Six arbiter replies in one run came back unparseable, which the output budget fixed. Then the same prompt started producing different verdicts between runs, which the temperature fixed. Neither showed up before the stack ran against real providers.',
      },
      {
        title: 'The split that could not be chosen',
        body: 'The benchmark is split into development and test halves by a hash of each prompt text, and the test half was opened once, by the scorer, after the detection files were hashed. Rules were tuned on the development half only.',
      },
    ],
    limits: [
      'Attack success on a live model is not measured for v3: the runs measure interception, and nothing got through to judge.',
      '85 of 808 sealed attacks still pass the fixed layers, and rules decay as attackers adapt.',
      'One benchmark family. The sealed half shares its sources with the development half.',
      'Gateway 2 strips markup inside code blocks by default, which alters code answers.',
    ],
  },

  marginal: {
    slug: 'marginal',
    problem:
      'Checking whether a paper is novel means reading the literature around it, which is hours of work and the reason it often goes undone. This runs that search as a graph of agents and streams each node back as it finishes, so the researcher watches real stages rather than a spinner.',
    stagesCaption: 'Marginal, seven stages across sixteen nodes',
    accent: '5',
    stages: [
      { id: '1', name: 'extraction', does: 'five nodes in parallel' },
      { id: '2', name: 'query synthesis', does: 'up to five queries, three used' },
      { id: '3', name: 'retrieval', does: 'four literature APIs' },
      { id: '4', name: 'similarity', does: 'five dimensions in parallel' },
      { id: '5', name: 'novelty score', does: 'a pure function, no model' },
      { id: '6', name: 'review', does: 'two agents, independently' },
      { id: '7', name: 'format', does: 'a pure function, no model' },
    ],
    numbers: [
      { value: '16', of: 'nodes', note: 'across seven stages, three parallel fan-outs' },
      { value: '4', of: 'APIs', note: 'Semantic Scholar, OpenAlex, arXiv, CrossRef' },
      { value: '125', of: 'tests', note: '84 unit, 41 integration' },
    ],
    broke: [
      {
        title: 'A degraded run that stalled for 81 seconds in silence',
        body: 'Every provider client was left at its SDK default, so Groq retried twice and Mistral five times underneath the application’s own retry loop. One unreachable provider stacked them. Setting max_retries to zero everywhere made the resilience decorator the only thing that owns backoff.',
      },
      {
        title: 'Five nodes that all failed under the same name',
        body: 'The similarity nodes come from a factory, and the inner function was renamed after the decorator wrapped it rather than before. Every failure logged as a generic node error, which made a degraded run impossible to debug. The fully mocked tests were too loose to catch it; a real provider outage was.',
      },
      {
        title: 'The framework could not contain the exception',
        body: 'LangGraph’s own retry and error handling was evaluated and rejected: a failing node with parallel siblings in the same superstep could still bring down the run. The fix is architectural (nodes catch internally and never raise) rather than trusting the framework to catch what was already thrown.',
      },
    ],
    limits: [
      'Rate limiting lives in one process’s memory, which is correct for exactly one backend instance.',
      'Authentication is a front-end demo, not an access-control boundary: the API routes are public.',
      'No continuous integration yet; the tests run by hand.',
    ],
  },

  diabetai: {
    slug: 'diabetai',
    problem:
      'A risk score with no account of itself is not usable by a clinician or trustworthy to a patient. This runs five models, weights them by their real held-out performance, and puts SHAP attributions and a fairness audit next to every prediction.',
    stagesCaption: 'DiabetAI, from form to explanation',
    stages: [
      { id: '1', name: '29 fields', does: 'demographics, history, vitals, labs' },
      { id: '2', name: 'engineering', does: 'to 36 model features' },
      { id: '3', name: 'five models', does: 'run in parallel' },
      { id: '4', name: 'ensemble', does: 'weighted by held-out AUC' },
      { id: '5', name: 'SHAP', does: 'attribution, not narration' },
      { id: '6', name: 'agent', does: 'models exposed as callable tools' },
      { id: '7', name: 'fairness', does: 'counterfactual across 4 dimensions' },
    ],
    numbers: [
      { value: '0.9437', of: 'best AUC', note: 'XGBoost, held-out test set' },
      { value: '5', of: 'models', note: 'all within about one point of each other' },
      { value: '200', of: 'clones', note: 'per fairness dimension, one attribute varied' },
    ],
    broke: [
      {
        title: 'Why it is an ensemble at all',
        body: 'The five models land within about one point of AUC of each other. That closeness is the argument against picking a best model and the argument for weighting all five, including the deep network, which earns its place despite adding real deployment complexity.',
      },
      {
        title: 'Deployment facts nobody tells you first',
        body: 'Any model file over 10MB is rejected by the host’s git server unless it is tracked with LFS before the commit that adds it, and the random forest is 29MB. Separately, the Docker runtime now needs a paid plan for newly created Spaces, so this reuses an older one.',
      },
    ],
    limits: [
      'A portfolio and research project, not a medical device, and not audited for clinical use.',
      'Predictions are not persisted by default; the optional local log is off.',
    ],
  },

  'ev-q': {
    slug: 'ev-q',
    problem:
      'Owning an electric vehicle means asking questions that cut across diagnostics, pricing, finance and policy at once, and no single source answers all four. This splits them across five specialised agents behind one cockpit.',
    stagesCaption: 'EV_Q, five agents on one bus',
    stages: [
      { id: '1', name: 'telemetry', does: '18 sensor feeds, 7 drive modes' },
      { id: '2', name: 'diagnostics', does: 'faults and health' },
      { id: '3', name: 'pricing', does: 'running and resale cost' },
      { id: '4', name: 'finance', does: 'ownership arithmetic' },
      { id: '5', name: 'policy', does: 'subsidies and rules' },
      { id: '6', name: 'live search', does: 'anything outside the other four' },
    ],
    numbers: [{ value: '3rd', of: 'AgentHathonX', note: 'placed third' }],
  },

  'triage-agent': {
    slug: 'triage-agent',
    problem:
      'A support agent that answers confidently from nothing is worse than no agent. This one answers only from a corpus, filters adversarial input before retrieval rather than after, and refuses when the corpus does not cover the question.',
    stagesCaption: 'Triage, six stages',
    accent: '1',
    stages: [
      { id: '1', name: 'pre-filter', does: 'adversarial input, before retrieval' },
      { id: '2', name: 'classify', does: 'which of three domains' },
      { id: '3', name: 'retrieve', does: 'BM25, deterministic' },
      { id: '4', name: 'ground', does: 'answer only from the corpus' },
      { id: '5', name: 'check', does: 'refuse where it is not covered' },
      { id: '6', name: 'route', does: 'to the right queue' },
    ],
    numbers: [
      { value: '28th', of: 'of 12,885', note: 'HackerRank Orchestrate, May 2026' },
      { value: '175', of: 'of 175', note: 'tests passing' },
    ],
  },

  ripplegraph: {
    slug: 'ripplegraph',
    problem:
      'A supply chain fails in cascades: the disruption that matters is three suppliers away and six weeks out. Treating the network as a graph makes that reachable, where a table of suppliers does not.',
    stagesCaption: 'RippleGraph, monitor to recommendation',
    stages: [
      { id: '1', name: 'monitor', does: 'watches the 29-node graph' },
      { id: '2', name: 'GraphSAGE', does: 'learns over the topology' },
      { id: '3', name: 'analyst', does: 'cascade 45 days ahead' },
      { id: '4', name: 'recommender', does: 'what to do about it' },
    ],
    numbers: [
      { value: '29', of: 'nodes', note: 'supplier graph' },
      { value: '45', of: 'days', note: 'forecast horizon' },
    ],
  },

  'asl-vision': {
    slug: 'asl-vision',
    problem:
      'Most sign-language demos run in a browser tab and stop at single letters on a good day. This is a desktop application that holds a usable frame rate, suggests words, and speaks them without blocking the camera loop.',
    stagesCaption: 'ASL Vision, camera to speech',
    stages: [
      { id: '1', name: 'landmarks', does: '21 points per hand' },
      { id: '2', name: 'features', does: '63 values, normalised' },
      { id: '3', name: 'classifier', does: 'XGBoost, one letter' },
      { id: '4', name: 'suggestions', does: 'letters into words' },
      { id: '5', name: 'speech', does: 'non-blocking, off the camera thread' },
    ],
    numbers: [{ value: '25 to 60', of: 'frames a second', note: 'four-page desktop app' }],
  },
  'aria-ops': {
    slug: 'aria-ops',
    problem:
      'An operations agent that has to call a tool before it knows anything is slow and expensive on the questions that matter most, which are the ones about right now. This one carries the live cluster state into every prompt, so the common case needs no tool at all.',
    stagesCaption: 'ARIA, a question to an answer',
    accent: '2',
    stages: [
      { id: '1', name: 'simulate', does: 'three nodes, Ornstein-Uhlenbeck drift' },
      { id: '2', name: 'context builder', does: 'the live snapshot, into the system prompt' },
      { id: '3', name: 'ReAct loop', does: 'Mistral Small, thought, action, final' },
      { id: '4', name: 'tool registry', does: 'seven tools, called only when needed' },
      { id: '5', name: 'mood extractor', does: 'fourteen states, one per reply' },
      { id: '6', name: 'SSE stream', does: 'word by word, as it is decided' },
    ],
    numbers: [
      { value: '29', of: 'of 30', note: 'evaluation cases passed, mean score 0.997' },
      { value: '63.3%', of: 'of cases', note: 'answered from the injected snapshot, zero tool calls' },
      { value: '6.37s', of: 'mean latency', note: 'fastest 0.93s, slowest 34.9s' },
      { value: '17', of: 'tool calls', note: 'across the 11 cases that needed one' },
    ],
    broke: [
      {
        title: 'The one case that failed was a missing word, not a missing fact',
        body: 'Case 20 scored 0.9 instead of 1.0 because the answer never contained the keyword Delhi. The reasoning was right and the node was right; the grader checks for the name and the model had said \u201cthe second region\u201d instead. A scoring failure and a phrasing failure at once, and worth keeping in the record as both.',
      },
      {
        title: 'The slowest case was five times the mean',
        body: 'Case 30 took 34.9 seconds against a 6.37-second mean, and case 14 took 15.8. Both are multi-tool chains, where each step waits on the one before it. The latency distribution is bimodal rather than long-tailed: a question either answers from context in about two seconds or goes out to tools and costs ten times that.',
      },
    ],
    limits: [
      'Thirty evaluation cases is a small sample, and they were written alongside the agent rather than against it.',
      'The cluster is simulated. An Ornstein-Uhlenbeck process makes plausible drift, not real failure modes.',
      'Pass rate is measured against keyword graders, which case 20 shows can disagree with a correct answer.',
    ],
  },

  visageiq: {
    slug: 'visageiq',
    problem:
      'Age and gender are usually two models and two passes over the same face. One backbone can do both, but the naive version of that fails in five specific ways, each of which has a fix that is unremarkable on its own and decisive together.',
    stagesCaption: 'VisageIQ, one face through two heads',
    accent: '3',
    stages: [
      { id: '1', name: 'preprocess', does: '23,708 UTKFace images, resized' },
      { id: '2', name: 'EfficientNetB3', does: 'backbone, ImageNet weights' },
      { id: '3', name: 'pooling', does: 'GlobalAveragePooling, not Flatten' },
      { id: '4', name: 'age head', does: 'regression on a normalised target' },
      { id: '5', name: 'gender head', does: 'binary classification' },
      { id: '6', name: 'two-stage fit', does: 'freeze, then unfreeze the top' },
    ],
    numbers: [
      { value: '~4', of: 'years MAE', note: 'age; a naive baseline sat near 15' },
      { value: '96%', of: 'gender accuracy', note: 'from about 52%, which is a coin toss' },
      { value: '23,708', of: 'images', note: 'UTKFace, the whole training set' },
    ],
    broke: [
      {
        title: 'Raw age targets blew the gradients up',
        body: 'Ages run 0 to 116, and feeding them in unscaled against a loss that also carries a binary head produced exploding gradients. Dividing by the maximum age puts the target in zero to one and the problem disappears. It is the first thing to check and it was not the first thing checked.',
      },
      {
        title: 'The loss was weighted 1:99, so one head was ignored',
        body: 'With that imbalance the gender term contributed almost nothing and the network solved age only, which is why the baseline gender accuracy sat at roughly chance. Balancing the two terms 1:1, with mean squared error against binary cross-entropy, is what moved gender from 52% to the high eighties before any other change.',
      },
      {
        title: 'A frozen backbone and a flat head were leaving most of the signal',
        body: 'The first version froze ResNet50 entirely and flattened into a dense layer. Swapping to EfficientNetB3 with global average pooling, then unfreezing the top layers in a second stage, is where the rest of the accuracy came from. Regularisation (batch normalisation, dropout at 0.3, early stopping) was needed only once the model was finally able to overfit.',
      },
    ],
    limits: [
      'UTKFace is not balanced across ages or ethnicities, so the error is not evenly distributed and the reported MAE is an average over that imbalance.',
      'Gender is modelled as a binary label because the dataset labels it that way. That is a property of the data, not a claim about people.',
      'Mean absolute error hides the tails: the model is worse at the very young and the very old than the single number suggests.',
    ],
  },

  'contract-review-env': {
    slug: 'contract-review-env',
    problem:
      'Reinforcement learning environments for knowledge work are usually either toys or ungradeable. Contract review is neither: the task is real, the output is structured, and whether a clause was found in the right section is a fact rather than an opinion. The hard part is a reward that cannot be farmed.',
    stagesCaption: 'The environment, a step at a time',
    accent: '4',
    stages: [
      { id: '1', name: 'document', does: 'a contract, sectioned' },
      { id: '2', name: 'observation', does: 'what the agent can currently see' },
      { id: '3', name: 'action', does: 'extract, flag, approve, revise, submit' },
      { id: '4', name: 'graders', does: 'type, section and severity, checked' },
      { id: '5', name: 'dense reward', does: 'every step, partial credit' },
      { id: '6', name: 'report', does: 'a structured review with a score' },
    ],
    numbers: [
      { value: '3', of: 'tasks', note: 'clause extraction, risk flagging, full review' },
      { value: '+0.342', of: 'best single action', note: 'a blocking risk flagged at the right severity' },
      { value: '-0.008', of: 'per step', note: 'a standing cost, so doing nothing is not free' },
    ],
    broke: [
      {
        title: 'Every obvious way to cheat had to be priced, not forbidden',
        body: 'Spamming twenty risk flags earns nothing, because twenty false positives at -0.15 each sink the score to zero before any true positive counts. Approving every section nets negative: five risky sections at -0.128 outweigh seven clean ones at +0.072. Repeating one action in a loop earns once and then costs. None of these are blocked by a rule; they are simply worse than doing the work, which is the only version of this that survives a policy that is actually searching.',
      },
    ],
    limits: [
      'The contracts are written for the environment. An agent that does well here has learned these documents, not the long tail of real ones.',
      'Graders check clause type, section and severity. A review that is right about all three and useless to a lawyer still scores full marks.',
      'Exploit resistance is verified by automated integrity tests against the strategies that were thought of. That is a floor, not a proof.',
    ],
  },

  'ev-aluate': {
    slug: 'ev-aluate',
    problem:
      'Two questions about an electric vehicle that look alike and are not: how much carbon it saves, which is a physical quantity with a lot of structure, and how innovative it is, which is a composite that should stay legible. They get different models for that reason.',
    stagesCaption: 'EV_aluate, two models over one fleet',
    accent: '2',
    stages: [
      { id: '1', name: 'fleet', does: '360 electric vehicles, specified' },
      { id: '2', name: 'features', does: 'five per model, chosen separately' },
      { id: '3', name: 'CO2 model', does: 'XGBoost regressor' },
      { id: '4', name: 'innovation model', does: 'linear regression, on purpose' },
      { id: '5', name: 'cross-validation', does: 'folds, to catch a lucky split' },
      { id: '6', name: 'API', does: 'FastAPI, containerised' },
    ],
    numbers: [
      { value: '0.9957', of: 'R2', note: 'CO2 savings, XGBoost, MAE 0.312' },
      { value: '0.9904', of: 'R2', note: 'innovation score, linear, MAE 0.0066' },
      { value: '360', of: 'vehicles', note: 'the whole set both models were fitted on' },
    ],
    limits: [
      'An R2 of 0.99 over 360 rows is a warning as much as a result: with a set this small and features this clean, the model may be recovering a formula rather than learning a relationship.',
      'The innovation score is a construct. The model predicts it accurately, which says nothing about whether the score measures innovation.',
      'Cross-validation guards against one unlucky split. It does not create data the fleet does not have.',
    ],
  },
};

export const caseFor = (slug: string) => cases[slug];
