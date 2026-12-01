const projects = [
  {name:"Arm KleidiAI", initials:"ARM", language:"C", interest:"Hardware & inference", time:"large", desc:"Add tests, benchmarks, or examples for Arm-optimized ML micro-kernels and efficient inference.", stars:"1k", repo:"https://github.com/ARM-software/kleidiai", issues:"https://gitlab.arm.com/kleidi/kleidiai/-/issues"},
  {name:"Pinterest Querybook", initials:"P", language:"Python", interest:"Data & analytics", time:"medium", desc:"Improve Pinterest’s open big-data IDE with notebook, SQL, metadata, visualization, or documentation work.", stars:"2k", repo:"https://github.com/pinterest/querybook", issues:"https://github.com/pinterest/querybook/issues"},
  {name:"AMD ROCm Validation Suite", initials:"AMD", language:"Python", interest:"Model evaluation", time:"medium", desc:"Add a validation test or diagnostic for PyTorch and ROCm workloads across GPU configurations.", stars:"300", repo:"https://github.com/ROCm/ROCmValidationSuite", issues:"https://github.com/ROCm/ROCmValidationSuite/issues"},
  {name:"NVIDIA NeMo Curator", initials:"NV", language:"Python", interest:"LLMs & NLP", time:"medium", desc:"Add a data-curation pipeline stage, unit tests, or a reproducible LLM data-preparation tutorial.", stars:"2k", repo:"https://github.com/NVIDIA-NeMo/Curator", issues:"https://github.com/NVIDIA-NeMo/Curator/issues"},
  {name:"Transformers", initials:"HF", language:"Python", interest:"LLMs & NLP", time:"large", desc:"Work on the foundation library behind modern transformer models, training, inference, and evaluation.", stars:"140k", repo:"https://github.com/huggingface/transformers", issues:"https://github.com/huggingface/transformers/labels/Good%20First%20Issue"},
  {name:"LM Evaluation Harness", initials:"LM", language:"Python", interest:"Model evaluation", time:"medium", desc:"Add rigorous benchmarks, tasks, and metrics to the open framework for evaluating language models.", stars:"12k", repo:"https://github.com/EleutherAI/lm-evaluation-harness", issues:"https://github.com/EleutherAI/lm-evaluation-harness/issues"},
  {name:"PyTorch", initials:"PT", language:"Python", interest:"Efficient ML", time:"large", desc:"Improve the research-to-production deep learning framework at the heart of your PyTorch work.", stars:"90k", repo:"https://github.com/pytorch/pytorch", issues:"https://github.com/pytorch/pytorch/labels/good%20first%20issue"},
  {name:"vLLM", initials:"vL", language:"Python", interest:"Efficient ML", time:"large", desc:"Help make local and large-scale language model inference faster, cheaper, and more accessible.", stars:"65k", repo:"https://github.com/vllm-project/vllm", issues:"https://github.com/vllm-project/vllm/contribute"},
  {name:"Sentence Transformers", initials:"ST", language:"Python", interest:"Information retrieval", time:"medium", desc:"Build better embeddings, rerankers, and semantic search systems for retrieval research.", stars:"18k", repo:"https://github.com/UKPLab/sentence-transformers", issues:"https://github.com/UKPLab/sentence-transformers/issues"},
  {name:"scikit-learn", initials:"SK", language:"Python", interest:"Model evaluation", time:"medium", desc:"Contribute to the dependable ML toolkit that matches your classical modeling and evaluation background.", stars:"63k", repo:"https://github.com/scikit-learn/scikit-learn", issues:"https://github.com/scikit-learn/scikit-learn/labels/good%20first%20issue"},
  {name:"TRL", initials:"TR", language:"Python", interest:"LLMs & NLP", time:"medium", desc:"Explore post-training, preference optimization, and reinforcement learning for language models.", stars:"16k", repo:"https://github.com/huggingface/trl", issues:"https://github.com/huggingface/trl/issues"},
  {name:"MLflow", initials:"MF", language:"Python", interest:"ML systems", time:"medium", desc:"Bring research experiments closer to reproducible, observable, production-ready ML workflows.", stars:"22k", repo:"https://github.com/mlflow/mlflow", issues:"https://github.com/mlflow/mlflow/labels/good%20first%20issue"},
  {name:"llama.cpp", initials:"LC", language:"C", interest:"Efficient ML", time:"large", desc:"Dig into quantization and efficient local inference for resource-constrained language models.", stars:"90k", repo:"https://github.com/ggml-org/llama.cpp", issues:"https://github.com/ggml-org/llama.cpp/issues"},
  {name:"Elasticsearch", initials:"ES", language:"Java", interest:"Information retrieval", time:"large", desc:"Extend the search engine that connects directly to your IR benchmarking and Elasticsearch experience.", stars:"75k", repo:"https://github.com/elastic/elasticsearch", issues:"https://github.com/elastic/elasticsearch/issues"},
  {name:"Captum", initials:"C", language:"Python", interest:"Interpretability", time:"medium", desc:"Work on model interpretability tools that pair naturally with your representation-analysis research.", stars:"8k", repo:"https://github.com/pytorch/captum", issues:"https://github.com/pytorch/captum/issues"},
  {name:"DSPy", initials:"DS", language:"Python", interest:"Agents & reasoning", time:"medium", desc:"Experiment with declarative programming, optimization, and evaluation for language-model pipelines.", stars:"25k", repo:"https://github.com/stanfordnlp/dspy", issues:"https://github.com/stanfordnlp/dspy/issues"}
];

const els = {grid: document.querySelector('#project-grid'), empty: document.querySelector('#empty-state'), language: document.querySelector('#language'), interest: document.querySelector('#interest'), time: document.querySelector('#time'), label: document.querySelector('#result-label'), count: document.querySelector('#project-count')};
const timeRank = {small: 1, medium: 2, large: 3};

function matches(project) {
  const language = els.language.value, interest = els.interest.value, time = els.time.value;
  const signals = [language !== 'any' && project.language === language, interest !== 'any' && project.interest === interest, time !== 'any' && timeRank[project.time] <= timeRank[time]];
  const score = signals.filter(Boolean).length;
  return {project, score};
}

function card({project, score}) {
  const fit = score ? `${score}/${els.time.value === 'any' && els.language.value === 'any' && els.interest.value === 'any' ? 0 : 3} signals` : 'explore';
  return `<article class="card"><div class="card-top"><div class="avatar">${project.initials}</div><span class="fit">${fit}</span></div><h3>${project.name}</h3><p>${project.desc}</p><div class="tags"><span class="tag">${project.language}</span><span class="tag">★ ${project.stars}</span><span class="tag">${project.time === 'small' ? 'quick win' : project.time === 'medium' ? 'weekend-sized' : 'deep dive'}</span></div><div class="card-links"><a href="${project.repo}" target="_blank" rel="noreferrer">Repository ↗</a><a href="${project.issues}" target="_blank" rel="noreferrer">Find an issue ↗</a></div></article>`;
}

function render() {
  const ranked = projects.map(matches).sort((a,b) => b.score - a.score || a.project.name.localeCompare(b.project.name));
  const filtered = ranked.filter(item => item.score > 0 || [els.language.value, els.interest.value, els.time.value].every(v => v === 'any'));
  els.grid.innerHTML = filtered.map(card).join('');
  els.empty.hidden = filtered.length > 0;
  els.label.textContent = `${filtered.length} match${filtered.length === 1 ? '' : 'es'}`;
  els.count.textContent = projects.length;
}
[els.language, els.interest, els.time].forEach(el => el.addEventListener('change', render));
render();
