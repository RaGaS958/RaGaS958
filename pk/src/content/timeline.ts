import type { TimelineEntry } from './types';

/** Newest first. The Trace plate puts these on one scaled axis. */
export const timeline: TimelineEntry[] = [
  {
    id: 'mirai-ai',
    kind: 'internship',
    title: 'Artificial Intelligence Intern',
    org: 'Mirai School of Technology',
    start: '2026-01',
    end: '2026-02',
    place: 'Gurugram, remote',
    lines: [
      'Shipped six production automation workflows across Google Workspace, Telegram and a vector database.',
      'Built an HR retrieval assistant on OpenAI embeddings and Pinecone, answering from policy documents.',
      'Built a Telegram health assistant on Gemini that collects symptoms and flags red-flag conditions.',
    ],
    stack: ['n8n', 'OpenAI', 'Pinecone', 'Gemini', 'RAG'],
  },
  {
    id: 'microsoft-azure',
    kind: 'internship',
    title: 'Emerging Technologies Intern, Azure',
    org: 'Microsoft Elevate with AICTE',
    start: '2026-01',
    end: '2026-02',
    place: 'Lucknow, remote',
    lines: [
      'Built a tsunami risk model on 22 years of seismic data, 782 events, reaching about 85% accuracy.',
      'Shipped it as a Streamlit application with sub-second responses and global visualisations.',
    ],
    stack: ['Azure', 'scikit-learn', 'Streamlit', 'Plotly'],
  },
  {
    id: 'edunet-shell',
    kind: 'internship',
    title: 'AI and Machine Learning Intern',
    org: 'Edunet Foundation, AICTE with Shell',
    start: '2025-10',
    end: '2025-11',
    place: 'Remote',
    lines: [
      'Built EV_aluate, predicting CO2 savings and innovation scores across 360 electric vehicles.',
      'Designed EV_Q, a five-agent expert system on Gemini 2.5.',
    ],
    stack: ['Gemini 2.5', 'XGBoost', 'scikit-learn', 'Streamlit'],
  },
  {
    id: 'vois',
    kind: 'internship',
    title: 'Data Analytics Intern',
    org: 'VOIS for Tech, Vodafone Idea Foundation',
    start: '2025-09',
    end: '2025-10',
    place: 'Remote',
    lines: [
      'Built a conversational analytics layer over the Airbnb and Netflix datasets.',
      'Cut manual querying by about 40% and shipped the dashboards behind it.',
    ],
    stack: ['Python', 'NLP', 'Matplotlib', 'Seaborn'],
  },
  {
    id: 'edunet-frontend',
    kind: 'internship',
    title: 'Front-End Web Development Intern',
    org: 'Edunet Foundation, AICTE',
    start: '2025-08',
    end: '2025-10',
    place: 'Remote',
    lines: ['Built responsive interfaces with accessibility as the constraint rather than the afterthought.'],
    stack: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'ibm',
    kind: 'internship',
    title: 'AI and Cloud Intern',
    org: 'IBM SkillsBuild with Edunet',
    start: '2025-07',
    end: '2025-08',
    place: 'Remote',
    lines: [
      'Deployed machine-learning pipelines on watsonx.ai.',
      'Built agentic systems on Granite with LangGraph and retrieval for research automation.',
      'Finished in the top 10% of the programme.',
    ],
    stack: ['IBM watsonx.ai', 'LangGraph', 'RAG', 'React'],
  },
  {
    id: 'mirai-automation',
    kind: 'internship',
    title: 'AI and Automation Intern',
    org: 'Mirai School of Technology',
    start: '2025-07',
    end: '2025-08',
    place: 'Remote',
    lines: [
      'Automated form, sheet and mail workflows, removing most of the manual handling.',
      'Built a computer-vision waste classifier and an itinerary generator on Gemini.',
    ],
    stack: ['Gemini', 'n8n', 'Streamlit', 'Gradio'],
  },
];

export const education = {
  degree: 'B.Tech, Computer Science',
  school: 'Shri Ramswaroop Memorial University',
  from: 2023,
};
