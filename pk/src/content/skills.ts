/**
 * The instrument panel. These numbers are self-reported: they are a claim
 * about confidence, not a measurement, and the plate says so in its margin
 * rather than dressing them up as data. Keeping them is still worth it —
 * they say what he reaches for first.
 */

export type Skill = { name: string; level: number; note: string };
export type Bench = { id: string; label: string; skills: Skill[] };

export const benches: Bench[] = [
  {
    id: 'llm',
    label: 'models and orchestration',
    skills: [
      { name: 'Google Gemini 2.5', level: 95, note: 'multi-agent systems and tool orchestration' },
      { name: 'LLM integration', level: 94, note: 'Gemini, watsonx, OpenAI, Mistral, Groq' },
      { name: 'RAG and LangGraph', level: 92, note: 'agentic pipelines and retrieval' },
      { name: 'Google ADK', level: 92, note: 'the agent development kit, in production' },
      { name: 'IBM watsonx.ai', level: 90, note: 'cloud pipelines and deployment' },
    ],
  },
  {
    id: 'ml',
    label: 'machine learning',
    skills: [
      { name: 'TensorFlow and Keras', level: 93, note: 'dense, convolutional and recurrent networks' },
      { name: 'XGBoost and scikit-learn', level: 93, note: 'the models that actually ship' },
      { name: 'NLP', level: 90, note: 'text processing and emotion classification' },
      { name: 'Computer vision', level: 87, note: 'OpenCV, EfficientNet, VGG16, MobileNet' },
      { name: 'Hugging Face', level: 85, note: 'transformers and fine-tuning' },
    ],
  },
  {
    id: 'build',
    label: 'building the thing',
    skills: [
      { name: 'HTML and CSS', level: 95, note: 'semantic markup, accessibility first' },
      { name: 'React', level: 94, note: 'hooks, state, composition' },
      { name: 'Tailwind', level: 93, note: 'custom design systems, not defaults' },
      { name: 'JavaScript', level: 91, note: 'modern, asynchronous' },
      { name: 'FastAPI', level: 89, note: 'high-performance Python APIs' },
      { name: 'TypeScript', level: 88, note: 'type-safe by default' },
      { name: 'Three.js and GSAP', level: 85, note: '3D and motion' },
    ],
  },
  {
    id: 'data',
    label: 'data and ground',
    skills: [
      { name: 'Python', level: 93, note: 'pipelines, analysis, automation' },
      { name: 'Streamlit and Gradio', level: 91, note: 'the fastest route to a usable prototype' },
      { name: 'Pandas and NumPy', level: 90, note: 'preprocessing and feature engineering' },
      { name: 'Matplotlib and Seaborn', level: 89, note: 'figures that carry an argument' },
      { name: 'Plotly and Power BI', level: 88, note: 'interactive and reported' },
      { name: 'Jupyter', level: 88, note: 'where it starts' },
      { name: 'Docker', level: 87, note: 'containerised, deployed' },
      { name: 'Microsoft Azure', level: 88, note: 'cloud engineering' },
      { name: 'SQL', level: 85, note: 'schema design and the queries that hurt' },
      { name: 'AWS and GCP', level: 83, note: 'deployment and serverless' },
    ],
  },
];

export const certifications = [
  { name: 'Cloud administration and engineering, 40 hours', by: 'Microsoft Learning', year: 2026 },
  { name: 'Microsoft Azure, 25 hours', by: 'Microsoft Learning', year: 2026 },
  { name: 'AI and machine learning, 20 hours', by: 'Microsoft Learning', year: 2026 },
  { name: 'Front-end developer, React', by: 'HackerRank', year: 2025 },
  { name: 'Data analyst job simulation', by: 'Deloitte', year: 2025 },
  { name: 'AI and cloud, top 10% of the cohort', by: 'IBM SkillsBuild', year: 2025 },
  { name: 'Green skills using AI technologies', by: 'AICTE with Shell', year: 2025 },
  { name: 'Solution Challenge', by: 'Google Developer Groups', year: 2025 },
];
