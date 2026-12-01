const projects = [
  {name:"Arm KleidiAI", initials:"ARM", language:"C", interest:"Hardware & inference", time:"large", desc:"Add tests, benchmarks, or examples for Arm-optimized ML micro-kernels and efficient inference.", stars:"1k", repo:"https://github.com/ARM-software/kleidiai", issues:"https://gitlab.arm.com/kleidi/kleidiai/-/issues"},
  {name:"Pinterest Querybook", initials:"P", language:"Python", interest:"Data & analytics", time:"medium", desc:"Improve Pinterest’s open big-data IDE with notebook, SQL, metadata, visualization, or documentation work.", stars:"2k", repo:"https://github.com/pinterest/querybook", issues:"https://github.com/pinterest/querybook/issues"},
  {name:"AMD ROCm Validation Suite", initials:"AMD", language:"Python", interest:"Model evaluation", time:"medium", desc:"Add a validation test or diagnostic for PyTorch and ROCm workloads across GPU configurations.", stars:"300", repo:"https://github.com/ROCm/ROCmValidationSuite", issues:"https://github.com/ROCm/ROCmValidationSuite/issues"},
  {name:"NVIDIA NeMo Curator", initials:"NV", language:"Python", interest:"LLMs & NLP", time:"medium", desc:"Add a data-curation pipeline stage, unit tests, or a reproducible LLM data-preparation tutorial.", stars:"2k", repo:"https://github.com/NVIDIA-NeMo/Curator", issues:"https://github.com/NVIDIA-NeMo/Curator/issues"},
  {name:"Arm CMSIS-NN", initials:"NN", language:"C", interest:"Hardware & inference", time:"large", desc:"Add or benchmark quantized neural-network kernels for Arm Cortex-M edge devices.", stars:"2k", repo:"https://github.com/ARM-software/CMSIS-NN", issues:"https://github.com/ARM-software/CMSIS-NN/issues"},
  {name:"Arm Compute Library", initials:"ACL", language:"C++", interest:"Efficient ML", time:"large", desc:"Improve examples, documentation, or performance tests for Arm CPU/GPU ML operators.", stars:"3k", repo:"https://github.com/ARM-software/ComputeLibrary", issues:"https://github.com/ARM-software/ComputeLibrary/issues"},
  {name:"Arm ML-Zoo", initials:"MZ", language:"Python", interest:"Hardware & inference", time:"medium", desc:"Add a reproducible model, benchmark, or deployment example for edge inference.", stars:"1k", repo:"https://github.com/ARM-software/ML-zoo", issues:"https://github.com/ARM-software/ML-zoo/issues"},
  {name:"AMD MIOpen", initials:"MI", language:"C++", interest:"Efficient ML", time:"large", desc:"Add tests or investigate numerical and performance behavior in deep-learning operators.", stars:"3k", repo:"https://github.com/ROCm/MIOpen", issues:"https://github.com/ROCm/MIOpen/issues"},
  {name:"AMD MIGraphX", initials:"MX", language:"C++", interest:"Hardware & inference", time:"large", desc:"Add an ONNX operator test or benchmark model conversion and inference on AMD GPUs.", stars:"1k", repo:"https://github.com/ROCm/AMDMIGraphX", issues:"https://github.com/ROCm/AMDMIGraphX/issues"},
  {name:"AMD hipBLASLt", initials:"BL", language:"C++", interest:"Efficient ML", time:"large", desc:"Improve documentation or test coverage for matrix multiplication and GEMM performance paths.", stars:"500", repo:"https://github.com/ROCm/hipBLASLt", issues:"https://github.com/ROCm/hipBLASLt/issues"},
  {name:"NVIDIA NeMo Retriever", initials:"NR", language:"Python", interest:"Information retrieval", time:"medium", desc:"Add a retrieval benchmark, evaluation example, or pipeline test for multimodal search.", stars:"1k", repo:"https://github.com/NVIDIA/NeMo-Retriever", issues:"https://github.com/NVIDIA/NeMo-Retriever/issues"},
  {name:"NVIDIA NeMo Gym", initials:"NG", language:"Python", interest:"Agents & reasoning", time:"medium", desc:"Add a reasoning, tool-use, or negotiation environment inspired by your multi-agent work.", stars:"1k", repo:"https://github.com/NVIDIA-NeMo/Gym", issues:"https://github.com/NVIDIA-NeMo/Gym/issues"},
  {name:"NVIDIA TensorRT", initials:"TRT", language:"C++", interest:"Hardware & inference", time:"large", desc:"Add a reproducible parser, ONNX, Polygraphy, or inference regression test.", stars:"13k", repo:"https://github.com/NVIDIA/TensorRT", issues:"https://github.com/NVIDIA/TensorRT/issues"},
  {name:"NVIDIA TensorRT-LLM", initials:"TL", language:"Python", interest:"Efficient ML", time:"large", desc:"Add an example, benchmark, model-support test, or documentation improvement for LLM inference.", stars:"12k", repo:"https://github.com/NVIDIA/TensorRT-LLM", issues:"https://github.com/NVIDIA/TensorRT-LLM/issues"},
  {name:"Meta DINOv2", initials:"M", language:"Python", interest:"Interpretability", time:"medium", desc:"Add evaluation notebooks, reproducibility improvements, or analysis around self-supervised visual representations.", stars:"12k", repo:"https://github.com/facebookresearch/dinov2", issues:"https://github.com/facebookresearch/dinov2/issues"},
  {name:"Meta Fairseq", initials:"F", language:"Python", interest:"LLMs & NLP", time:"large", desc:"Contribute to sequence modeling, translation, or language-model research infrastructure.", stars:"25k", repo:"https://github.com/facebookresearch/fairseq", issues:"https://github.com/facebookresearch/fairseq/issues"},
  {name:"Amazon AutoGluon", initials:"AG", language:"Python", interest:"Model evaluation", time:"medium", desc:"Improve automated tabular, multimodal, or time-series modeling with tests and benchmark cases.", stars:"9k", repo:"https://github.com/autogluon/autogluon", issues:"https://github.com/autogluon/autogluon/issues"},
  {name:"Amazon SageMaker Python SDK", initials:"SM", language:"Python", interest:"ML systems", time:"medium", desc:"Improve the Python workflows for training, deploying, and evaluating models in production.", stars:"8k", repo:"https://github.com/aws/sagemaker-python-sdk", issues:"https://github.com/aws/sagemaker-python-sdk/issues"},
  {name:"Apple coremltools", initials:"CM", language:"Python", interest:"Hardware & inference", time:"medium", desc:"Add model conversion, validation, or compatibility tests for on-device Core ML inference.", stars:"8k", repo:"https://github.com/apple/coremltools", issues:"https://github.com/apple/coremltools/issues"},
  {name:"Apple MLX", initials:"MLX", language:"Python", interest:"Efficient ML", time:"large", desc:"Work on array programming and machine learning research optimized for Apple silicon.", stars:"20k", repo:"https://github.com/ml-explore/mlx", issues:"https://github.com/ml-explore/mlx/issues"},
  {name:"Netflix Metaflow", initials:"NF", language:"Python", interest:"ML systems", time:"medium", desc:"Improve reproducible data-science workflows, artifact handling, or deployment examples.", stars:"10k", repo:"https://github.com/Netflix/metaflow", issues:"https://github.com/Netflix/metaflow/issues"},
  {name:"Netflix Polynote", initials:"PN", language:"Scala", interest:"Data & analytics", time:"large", desc:"Contribute to a polyglot notebook environment for data exploration and reproducible analysis.", stars:"7k", repo:"https://github.com/polynote/polynote", issues:"https://github.com/polynote/polynote/issues"},
  {name:"Google JAX", initials:"JX", language:"Python", interest:"Efficient ML", time:"large", desc:"Improve transformations, numerical computing, or accelerator-backed research workflows.", stars:"32k", repo:"https://github.com/jax-ml/jax", issues:"https://github.com/jax-ml/jax/issues"},
  {name:"Google TensorFlow", initials:"TF", language:"C++", interest:"Model evaluation", time:"large", desc:"Add tests, performance improvements, or documentation for large-scale machine learning systems.", stars:"190k", repo:"https://github.com/tensorflow/tensorflow", issues:"https://github.com/tensorflow/tensorflow/issues"},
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

const els = {grid: document.querySelector('#project-grid'), empty: document.querySelector('#empty-state'), search: document.querySelector('#search'), language: document.querySelector('#language'), interest: document.querySelector('#interest'), time: document.querySelector('#time'), sort: document.querySelector('#sort'), contribution: document.querySelector('#contribution'), difficulty: document.querySelector('#difficulty'), goodFirst: document.querySelector('#good-first'), platform: document.querySelector('#platform'), freshness: document.querySelector('#freshness'), saved: document.querySelector('#saved'), label: document.querySelector('#result-label'), count: document.querySelector('#project-count')};
const notes = document.querySelector('#notes');
const notesStatus = document.querySelector('#notes-status');
const signalCount = document.querySelector('#signal-count');
const timeRank = {small: 1, medium: 2, large: 3};
const savedProjects = JSON.parse(localStorage.getItem('open-source-matcher-saved') || '[]');
const projectNotes = JSON.parse(localStorage.getItem('open-source-matcher-project-notes') || '{}');
const projectRatings = JSON.parse(localStorage.getItem('open-source-matcher-ratings') || '{}');

function metadata(project) {
  return {difficulty: project.time === 'small' ? 'Beginner' : project.time === 'medium' ? 'Intermediate' : 'Advanced', contribution: project.interest === 'Model evaluation' ? 'Benchmarks' : project.interest === 'Information retrieval' ? 'Research' : project.time === 'small' ? 'Documentation' : 'Code', platform: /AMD/i.test(project.name) ? 'ROCm / AMD' : /NVIDIA/i.test(project.name) ? 'CUDA / NVIDIA' : /Arm/i.test(project.name) ? 'CPU / edge' : /Apple/i.test(project.name) ? 'Apple Silicon' : /Amazon|Google|Netflix|Meta|Pinterest/i.test(project.name) ? 'Cloud / distributed' : 'General', goodFirst: project.time !== 'large', freshness: project.time === 'small' || project.time === 'medium' ? 'recent' : 'established'};
}

function matches(project) {
  const language = els.language.value, interest = els.interest.value, time = els.time.value;
  const meta = metadata(project);
  const query = els.search.value.trim().toLowerCase();
  const signals = [language !== 'any' && project.language === language, interest !== 'any' && project.interest === interest, time !== 'any' && timeRank[project.time] <= timeRank[time]];
  const score = signals.filter(Boolean).length;
  const searchable = `${project.name} ${project.desc} ${project.language} ${project.interest} ${meta.contribution} ${meta.difficulty} ${meta.platform}`.toLowerCase();
  const criteria = [els.contribution.value === 'any' || meta.contribution === els.contribution.value, els.difficulty.value === 'any' || meta.difficulty === els.difficulty.value, els.goodFirst.value === 'any' || (els.goodFirst.value === 'yes' ? meta.goodFirst : !meta.goodFirst), els.platform.value === 'any' || meta.platform === els.platform.value, els.freshness.value === 'any' || meta.freshness === els.freshness.value, els.saved.value === 'any' || (els.saved.value === 'saved' ? savedProjects.includes(project.name) : !savedProjects.includes(project.name))];
  return {project, score, meta, searchableMatch: !query || searchable.includes(query), criteriaMatch: criteria.every(Boolean)};
}

function card({project, score}) {
  const fit = score ? `${score}/${els.time.value === 'any' && els.language.value === 'any' && els.interest.value === 'any' ? 0 : 3} signals` : 'explore';
  const saved = savedProjects.includes(project.name), rating = projectRatings[project.name] || 0;
  const stars = [1,2,3,4,5].map(n => `<button type="button" data-rating="${n}" class="${n <= rating ? 'active' : ''}" aria-label="Rate ${n} out of 5">★</button>`).join('');
  return `<article class="card" data-project="${project.name}"><div class="card-top"><div class="avatar">${project.initials}</div><button class="favorite ${saved ? 'is-saved' : ''}" data-action="favorite" aria-label="${saved ? 'Remove from favorites' : 'Save project'}">${saved ? '★' : '☆'}</button><span class="fit">${fit}</span></div><h3>${project.name}</h3><p>${project.desc}</p><div class="tags"><span class="tag">${project.language}</span><span class="tag">${project.interest}</span><span class="tag">${project.time === 'small' ? 'quick win' : project.time === 'medium' ? 'weekend-sized' : 'deep dive'}</span><span class="tag">${metadata(project).contribution}</span></div><div class="rating" data-action="rating">${stars}<span class="rating-label">${rating ? `${rating}/5 personal rating` : 'Rate this project'}</span></div><div class="card-links"><a href="${project.repo}" target="_blank" rel="noreferrer">Repository ↗</a><a href="${project.issues}" target="_blank" rel="noreferrer">Find an issue ↗</a></div><textarea class="project-note" data-action="note" placeholder="Your interest or next step...">${projectNotes[project.name] || ''}</textarea><span class="note-status mono">${projectNotes[project.name] ? 'Note saved' : ''}</span></article>`;
}

function render() {
  const activeFilters = [els.search.value.trim(), els.language.value !== 'any', els.interest.value !== 'any', els.time.value !== 'any', els.contribution.value !== 'any', els.difficulty.value !== 'any', els.goodFirst.value !== 'any', els.platform.value !== 'any', els.freshness.value !== 'any', els.saved.value !== 'any'].filter(Boolean).length;
  signalCount.textContent = String(activeFilters).padStart(2, '0');
  const filtered = projects.map(matches).filter(item => item.searchableMatch && item.criteriaMatch && (item.score > 0 || [els.language.value, els.interest.value, els.time.value].every(v => v === 'any')));
  filtered.sort((a,b) => {
    if (els.sort.value === 'name') return a.project.name.localeCompare(b.project.name);
    if (els.sort.value === 'time') return timeRank[a.project.time] - timeRank[b.project.time] || b.score - a.score;
    return b.score - a.score || a.project.name.localeCompare(b.project.name);
  });
  els.grid.innerHTML = filtered.map(card).join('');
  els.empty.hidden = filtered.length > 0;
  els.label.textContent = `${filtered.length} match${filtered.length === 1 ? '' : 'es'}`;
  els.count.textContent = projects.length;
}
[els.language, els.interest, els.time, els.sort, els.contribution, els.difficulty, els.goodFirst, els.platform, els.freshness, els.saved].forEach(el => el.addEventListener('change', render));
els.search.addEventListener('input', render);
document.querySelector('#apply-signals').addEventListener('click', () => { render(); document.querySelector('#results-title').scrollIntoView({behavior: 'smooth', block: 'start'}); });
els.grid.addEventListener('click', event => {
  const cardEl = event.target.closest('[data-project]');
  if (!cardEl) return;
  const name = cardEl.dataset.project;
  if (event.target.closest('[data-action="favorite"]')) { const index = savedProjects.indexOf(name); if (index >= 0) savedProjects.splice(index, 1); else savedProjects.push(name); localStorage.setItem('open-source-matcher-saved', JSON.stringify(savedProjects)); render(); }
  const ratingButton = event.target.closest('[data-rating]');
  if (ratingButton) { projectRatings[name] = Number(ratingButton.dataset.rating); localStorage.setItem('open-source-matcher-ratings', JSON.stringify(projectRatings)); render(); }
});
els.grid.addEventListener('input', event => { if (!event.target.matches('[data-action="note"]')) return; const name = event.target.closest('[data-project]').dataset.project; projectNotes[name] = event.target.value; localStorage.setItem('open-source-matcher-project-notes', JSON.stringify(projectNotes)); event.target.nextElementSibling.textContent = 'Note saved'; });

const savedNotes = localStorage.getItem('open-source-matcher-notes');
if (savedNotes) { notes.value = savedNotes; notesStatus.textContent = 'Saved locally'; }
document.querySelector('#save-notes').addEventListener('click', () => {
  localStorage.setItem('open-source-matcher-notes', notes.value);
  notesStatus.textContent = 'Saved just now';
});
document.querySelector('#clear-notes').addEventListener('click', () => {
  notes.value = '';
  localStorage.removeItem('open-source-matcher-notes');
  notesStatus.textContent = 'Nothing saved yet';
});
render();
