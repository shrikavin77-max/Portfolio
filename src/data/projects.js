import { person } from './portfolioData.js'

/** @type {import('./schema').Project[]} */
export const projects = [
  {
    id: 'prompt',
    source:
      person.github +
      '/PromptShield-AI/blob/d12db13b2fecd55909de86946af3d550eb4e3f62/PromptShield-AI/backend/masking_engine.py',
    title: 'PromptShield AI',
    category: 'AI safety',
    summary: 'A privacy firewall for LLM prompts.',
    problem:
      'A prompt can contain private details that should never reach a model provider.',
    solution:
      'Flag sensitive text and show a masked version and risk assessment before dispatch.',
    contribution:
      'My project explores prompt masking, risk scoring and a review interface.',
    outcome:
      'The repository documents masking, a privacy score and prompt history. Heuristics can miss sensitive context.',
    stack: [
      'Python',
      'Streamlit',
      'SQLite',
      'SQLAlchemy',
      'Groq API',
      'Plotly',
    ],
    repo: person.github + '/PromptShield-AI',
    steps: [
      ['Prompt', 'Collect the draft in the client.'],
      ['Scan', 'Identify sensitive spans and assess risk.'],
      ['Mask', 'Replace flagged text for review before submission.'],
      ['History', 'Keep a record for later review.'],
    ],
    note: 'When does masking change the meaning of a prompt? Compare whether the task remains clear before and after replacing private entities.',
  },
  {
    id: 'trust',
    source:
      person.github +
      '/NeuraX_TrustDBAi_Final/blob/ddb5bf7e497daaf19bb3b600cf9291ea3e754d84/backend/app/core/answer_verifier.py',
    screenshots: [
      [
        'Database overview',
        'https://raw.githubusercontent.com/shrikavin77-max/NeuraX_TrustDBAi_Final/ddb5bf7e497daaf19bb3b600cf9291ea3e754d84/docs/royal/dark-overview.png',
      ],
      [
        'Answer evidence',
        'https://raw.githubusercontent.com/shrikavin77-max/NeuraX_TrustDBAi_Final/ddb5bf7e497daaf19bb3b600cf9291ea3e754d84/docs/royal/dark-evidence.png',
      ],
    ],
    title: 'TRUSTDB-AI',
    category: 'Data systems',
    summary: 'A database assistant that checks its own SQL.',
    problem: 'A valid SQL query can still answer the wrong question.',
    solution:
      'Compare the generated query with the intended operation and schema, then challenge it on isolated data.',
    contribution:
      'I worked with Nikhil Sanjay on this academic project. The validation pipeline is a team result.',
    outcome:
      'The public NEURA-X version includes verification receipts. Passing checks cannot resolve every ambiguous question.',
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'SQL', 'Pydantic'],
    repo: person.github + '/NeuraX_TrustDBAi_Final',
    steps: [
      ['Question', 'Capture the user’s request.'],
      ['SQL', 'Generate a candidate query.'],
      ['Validation', 'Inspect the syntax tree, access policy and schema.'],
      [
        'Evidence',
        'Compare execution with intent and report checks alongside the answer.',
      ],
    ],
    note: 'How can a query pass syntax checks and still be wrong? Rounding an average changes the answer even if all columns and joins are correct.',
  },
  {
    id: 'thermal',
    source:
      person.github +
      '/Thermo_Bloom/blob/31603d2781bb14a6fffa95706905ec94a06129c9/backend/thermal_engine.py',
    title: 'Thermo Bloom',
    category: 'Simulation',
    summary: 'A digital twin for data center heat recovery.',
    problem:
      'Recovering waste heat must leave enough cooling capacity for servers.',
    solution:
      'Model the thermal link between server cooling and microalgae cultivation, prioritizing the servers.',
    contribution:
      'My project connects thermal workload simulation with a dashboard for exploring heat recovery.',
    outcome:
      'The model demonstrates cooling priority in simulation. It does not establish real-world energy savings.',
    stack: ['TypeScript', 'Python', 'NumPy', 'Thermal modeling'],
    repo: person.github + '/Thermo_Bloom',
    steps: [
      ['Load', 'Simulate a changing compute workload.'],
      ['Cooling', 'Give server cooling priority.'],
      ['Transfer', 'Model the remaining heat available for reuse.'],
      ['Dashboard', 'Inspect the simulated thermal response.'],
    ],
    note: 'What happens during a workload surge? A simulation can show where cooling demand leaves little heat available for reuse.',
  },
  {
    id: 'vision',
    title: 'HemoVision',
    category: 'Computer vision',
    summary: 'Exploring eye imagery for non-invasive screening.',
    problem:
      'Can color information from the inner eyelid support preliminary screening?',
    solution:
      'Isolate the relevant image region and study color features with a classification pipeline.',
    contribution:
      'I participated in exploratory research with Yadunath H on computer vision for screening.',
    outcome:
      'The project outlines an image analysis pipeline. Clinical accuracy is unverified and the prototype is unsuitable for diagnosis.',
    stack: ['Python', 'OpenCV', 'Scikit-learn'],
    steps: [
      ['Image', 'Start with an eyelid photograph.'],
      ['Region', 'Separate the conjunctiva from neighboring tissue.'],
      ['Color', 'Represent color separately from lightness.'],
      ['Classifier', 'Explore the extracted features for classification.'],
    ],
    note: 'How much does lighting affect color features? Changes in exposure can confound comparisons across cameras.',
  },
]
