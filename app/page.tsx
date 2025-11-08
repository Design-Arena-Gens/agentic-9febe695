"use client";

type Pillar = {
  title: string;
  summary: string;
  steps: string[];
};

type PipelineStep = {
  title: string;
  detail: string;
};

const habitEquation = [
  {
    label: "Context",
    items: [
      "Micro-situational attributes (time, location, mood, companions, weather)",
      "Macro context from LDOS-CoMoDa (daytype, season, budget, social context)"
    ]
  },
  {
    label: "Behaviors",
    items: [
      "Observed user decisions (consumed item, rating, dwell time proxy)",
      "Temporal traces (session order, historical frequency)"
    ]
  },
  {
    label: "Repetition",
    items: [
      "Sequential patterns mined with PrefixSpan / SPADE",
      "Sliding window counts for behavior-context pairs"
    ]
  },
  {
    label: "Positive Reinforcement",
    items: [
      "Implicit reward from high ratings or repeated engagement",
      "Context-to-reward neural estimator fine-tuned on LDOS-CoMoDa"
    ]
  }
];

const pillars: Pillar[] = [
  {
    title: "Neuro-Symbolic Habit Modeling",
    summary:
      "Fuse graph-based compositional structures with neural embeddings to capture contextualized habits that can transfer between scenarios.",
    steps: [
      "Construct a bipartite knowledge graph linking contexts ↔ behaviors, with habit strength scores.",
      "Learn contextual habit embeddings via graph neural networks with node features from transformer encoders.",
      "Use differentiable logic constraints to enforce Habit = Context[Behavior(Repetition + Positive Reinforcement)]."
    ]
  },
  {
    title: "Compositional Generalization Engine",
    summary:
      "Decompose habits into shareable primitives so new context combinations can be reasoned about compositionally.",
    steps: [
      "Factor contexts into atomic predicates (e.g., {Rainy} ∧ {Weekend} ∧ {WithFriends}).",
      "Induce behavior schemas by mining frequent predicate combinations and scoring them with meta-learned parameters.",
      "Transfer schemas across unseen contexts using symbolic unification plus neural similarity search."
    ]
  },
  {
    title: "Contextual Awareness Recommender Loop",
    summary:
      "Plug the habit representations into a modern recommender pipeline that balances exploitation, exploration, and human-interpretable rationales.",
    steps: [
      "Generate candidate items with standard collaborative + content features.",
      "Re-rank candidates using habit priors and compositional generalization scores.",
      "Explain recommendations via the strongest satisfying habit rule."
    ]
  }
];

const pipeline: PipelineStep[] = [
  {
    title: "Data Harmonization",
    detail:
      "Clean LDOS-CoMoDa, encode categorical contexts, derive continuous feedback (rating z-scores, dwell time proxies), and partition by user."
  },
  {
    title: "Dual Representation Learning",
    detail:
      "Train context-aware sequential encoder (Transformer/GRU) and symbolic rule miner concurrently; align them with contrastive loss."
  },
  {
    title: "Habit Graph Construction",
    detail:
      "Project habits into a hypergraph where hyperedges capture Context → Behavior transitions annotated by repetition and reward statistics."
  },
  {
    title: "Transfer Reasoner",
    detail:
      "Use abductive reasoning over the hypergraph: match unseen contexts to closest compositions, fine-tune via few-shot adaptation."
  },
  {
    title: "Evaluation & Diagnostics",
    detail:
      "Track recommendation metrics (NDCG, HR@k), transfer tests on held-out contexts, and human-in-the-loop interpretability checks."
  }
];

const transferScenarios = [
  {
    source: "Workday Lunch → Weekend Brunch",
    insight:
      "Shared low-cost dietary preference habit combined with social companion shift; transfer by swapping temporal predicate while keeping nutritional bias."
  },
  {
    source: "Rainy Movie Night → Sunny Outdoor Event",
    insight:
      "Extract mood-consistency habit node; adapt to outdoor context by re-weighting reinforcement term using weather predicate embeddings."
  },
  {
    source: "Solo Study → Group Project",
    insight:
      "Reuse focus-maintaining media choices; recompose with collaboration predicate through symbolic rule unification."
  }
];

const tooling = [
  "Next.js research notebook front-end for visualizing compositional habit graphs.",
  "DuckDB + Arrow pipelines for quick LDOS-CoMoDa experimentation.",
  "PyTorch Lightning for neural components; Ludwig or OpenFEEL for neuro-symbolic constraints.",
  "NetworkX/Neo4j for storing and querying habit hypergraphs.",
  "Weights & Biases for tracking experiments and ablation studies."
];

const evaluation = [
  {
    metric: "Compositional Transfer Score",
    description:
      "Accuracy/F1 of recommendations when contexts are deliberately permuted; higher indicates better generalization."
  },
  {
    metric: "Habit Fidelity",
    description:
      "KL divergence between predicted and empirical habit strength distributions per context-behavior pair."
  },
  {
    metric: "Counterfactual Consistency",
    description:
      "Stability of recommendations when adjusting single predicates, measured via average causal effect."
  },
  {
    metric: "Explanation Coherency",
    description:
      "Human evaluation of whether symbolic rationale matches intuitive habit reasoning (Likert scores)."
  }
];

const milestones = [
  {
    phase: "Week 1-2",
    focus: "Dataset harmonization, exploratory analysis, baseline recommenders."
  },
  {
    phase: "Week 3-5",
    focus: "Habit graph mining, neuro-symbolic alignment, design of compositional predicates."
  },
  {
    phase: "Week 6-7",
    focus: "Transfer evaluation protocol, ablation studies, interpretability dashboards."
  },
  {
    phase: "Week 8",
    focus: "Manuscript-ready results, reproducible pipelines, deployment preparation."
  }
];

export default function Home() {
  return (
    <main>
      <div className="container">
        <section className="header">
          <div className="badge">Neuro-Symbolic CARS Blueprint</div>
          <h1 className="title">
            Compositional Habit Intelligence for Contextual Recommenders
          </h1>
          <p className="subtitle">
            A practical blueprint for integrating human-like compositional generalization
            into recommender systems using the LDOS-CoMoDa dataset. Centered on the habit
            equation <span className="emphasis">Habits = Context [ Behaviors (Repetition + Positive Reinforcement) ]</span>,
            the stack below balances neural adaptability with symbolic clarity so behavior
            transfers naturally between contexts.
          </p>
        </section>

        <section className="grid">
          {pillars.map((pillar) => (
            <article key={pillar.title} className="card stacked">
              <h2 className="section-heading">{pillar.title}</h2>
              <p className="tagline">{pillar.summary}</p>
              <ul className="structured-list">
                {pillar.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className="card" style={{ marginTop: "2.5rem" }}>
          <h2 className="section-heading">Habit Equation Decomposition</h2>
          <div className="two-column">
            {habitEquation.map((component) => (
              <div key={component.label} className="surface stacked">
                <div className="section-title">{component.label}</div>
                <ul className="structured-list">
                  {component.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="card" style={{ marginTop: "2.5rem" }}>
          <h2 className="section-heading">Minimal End-to-End Pipeline</h2>
          <div className="flow-diagram">
            {pipeline.map((step, index) => (
              <div key={step.title} className="flow-step">
                <div className="flow-index">{index + 1}</div>
                <div className="flow-content">
                  <strong>{step.title}</strong>
                  <span>{step.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="card" style={{ marginTop: "2.5rem" }}>
          <h2 className="section-heading">Transfer Scenarios to Stress-Test</h2>
          <div className="grid columns-3">
            {transferScenarios.map((scenario) => (
              <div key={scenario.source} className="surface stacked">
                <div className="section-title">{scenario.source}</div>
                <p className="tagline">{scenario.insight}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="card" style={{ marginTop: "2.5rem" }}>
          <h2 className="section-heading">Recommended Tooling Stack</h2>
          <div className="chip-row">
            {tooling.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>
        </section>

        <section className="card" style={{ marginTop: "2.5rem" }}>
          <h2 className="section-heading">Evaluation Framework</h2>
          <table className="matrix-table">
            <thead>
              <tr>
                <th>Metric</th>
                <th>Purpose</th>
              </tr>
            </thead>
            <tbody>
              {evaluation.map((row) => (
                <tr key={row.metric}>
                  <td>{row.metric}</td>
                  <td>{row.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="callout" style={{ marginTop: "1.25rem" }}>
            Combine traditional recommender metrics (HR@k, NDCG) with compositional stress
            tests that measure adaptation speed when context predicates change. Use causal
            counterfactuals to prove robustness and human judges to confirm habit alignment.
          </div>
        </section>

        <section className="card" style={{ marginTop: "2.5rem" }}>
          <h2 className="section-heading">Execution Timeline</h2>
          <div className="grid columns-3">
            {milestones.map((milestone) => (
              <div key={milestone.phase} className="surface stacked">
                <div className="section-title">{milestone.phase}</div>
                <p className="tagline">{milestone.focus}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="card" style={{ marginTop: "2.5rem" }}>
          <h2 className="section-heading">Implementation Checklist</h2>
          <ul className="structured-list">
            <li>Spin up data notebook: DuckDB → PyTorch Lightning datamodule wrapping LDOS-CoMoDa.</li>
            <li>Baseline: train context-aware SASRec variant, record transfer gap on permuted contexts.</li>
            <li>Mine symbolic templates with frequent pattern mining; convert to logic clauses.</li>
            <li>Align neural embeddings with clauses via neuro-symbolic loss (e.g., Logic Tensor Networks).</li>
            <li>Inject habit prior into recommender scoring and evaluate with TLC (Transfer, Locality, Causality) tests.</li>
            <li>Expose interpretable dashboards in this Next.js front-end (Neo4j Bloom embed, W&B panels).</li>
          </ul>
        </section>
      </div>
      <footer>© {new Date().getFullYear()} Compositional Habit Intelligence Lab</footer>
    </main>
  );
}
