/* ==========================================
   Rigved Thorat — Portfolio interactivity
   ========================================== */

/* ----- Typewriter ----- */
(function typewriter() {
  const target = document.getElementById('typewriter');
  if (!target) return;
  const slot = target.closest('.phrase-slot');

  const phrases = [
    'RAG systems that ship.',
    'multimodal AI products.',
    'LLM-powered workflows.',
    'recommendation engines.',
    'computer vision models.',
    'data pipelines at scale.',
  ];

  let phraseIdx = 0;
  target.textContent = phrases[phraseIdx];

  function setPhraseSlotHeight() {
    if (!slot) return;

    const measurer = document.createElement('span');
    measurer.className = target.className.replace(' is-swapping', '');
    measurer.style.position = 'absolute';
    measurer.style.visibility = 'hidden';
    measurer.style.pointerEvents = 'none';
    measurer.style.inset = '0 auto auto 0';
    measurer.style.width = `${slot.clientWidth}px`;
    measurer.style.opacity = '1';

    slot.appendChild(measurer);

    const maxHeight = phrases.reduce((height, phrase) => {
      measurer.textContent = phrase;
      return Math.max(height, measurer.getBoundingClientRect().height);
    }, 0);

    measurer.remove();

    if (maxHeight > 0) {
      slot.style.setProperty('--phrase-slot-height', `${Math.ceil(maxHeight)}px`);
    }
  }

  function debounce(fn, wait) {
    let timer;
    return () => {
      clearTimeout(timer);
      timer = setTimeout(fn, wait);
    };
  }

  setPhraseSlotHeight();
  if (document.fonts?.ready) {
    document.fonts.ready.then(setPhraseSlotHeight);
  }
  window.addEventListener('resize', debounce(setPhraseSlotHeight, 120), { passive: true });

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  setInterval(() => {
    phraseIdx = (phraseIdx + 1) % phrases.length;
    target.classList.add('is-swapping');

    window.setTimeout(() => {
      target.textContent = phrases[phraseIdx];
      target.classList.remove('is-swapping');
    }, 180);
  }, 2600);
})();

/* ----- Profile photo fallback ----- */
(function profilePhotoFallback() {
  const photo = document.getElementById('profilePhoto');
  if (!photo) return;

  const frame = photo.closest('.portrait-frame');
  if (!frame) return;

  function markReady() {
    frame.classList.add('photo-ready');
    frame.classList.remove('photo-missing');
  }

  function markMissing() {
    frame.classList.add('photo-missing');
    frame.classList.remove('photo-ready');
  }

  photo.addEventListener('load', markReady, { once: true });
  photo.addEventListener('error', markMissing, { once: true });

  if (photo.complete) {
    if (photo.naturalWidth > 0) markReady();
    else markMissing();
  }
})();

/* ----- Static resume RAG demo ----- */
(function resumeRagDemo() {
  const form = document.getElementById('resumeRagForm');
  const input = document.getElementById('resumeQuestion');
  const answer = document.getElementById('ragAnswer');
  const sources = document.getElementById('ragSources');
  const promptButtons = document.querySelectorAll('.prompt-chip');

  if (!form || !input || !answer || !sources) return;

  const resumeChunks = [
    {
      title: 'Professional Summary',
      keywords: ['ai engineer', 'ai/ml engineer', 'rag', 'multimodal ai', 'llm products', 'production ai'],
      text: 'Rigved is an AI/ML Engineer with production experience building RAG infrastructure, multimodal AI systems, and LLM-powered products. He has shipped managed RAG pipelines on AWS Bedrock and OpenSearch at Rule4 and GenAI features at The Builder Market.',
    },
    {
      title: 'Rule4 RAG Infrastructure',
      keywords: ['rule4', 'tfox', 'rag pipeline', 'aws bedrock', 'opensearch', 'ticket drafting', 'vector search', 'latency'],
      text: 'At Rule4, Rigved built an AI-assisted ticket drafting feature for the TFox helpdesk platform using Python, Django, AWS Bedrock, and OpenSearch. The pipeline retrieves top-5 client- and queue-scoped similar tickets, orchestrates prompts, backfills historical tickets from MySQL, and tracks P95 latency around a 6-second target.',
    },
    {
      title: 'The Builder Market GenAI Products',
      keywords: ['builder market', 'multimodal', 'image generation', 'interior editing', 'gpt-4o vision', 'azure openai', 'flux', 'sharp', 'nestjs', 'angular'],
      text: 'At The Builder Market, Rigved shipped Angular and NestJS image generation workflows with Azure OpenAI GPT Image 1 and Black Forest Labs Flux. He also built smart interior editing tools for paint, object replacement, and surface reskinning using GPT-4o Vision, reference images, Sharp masks, bounding boxes, and feathering.',
    },
    {
      title: 'DIY Repair Vision Flow',
      keywords: ['repair analysis', 'vision', 'home images', 'tools', 'materials', 'cost estimates', 'time estimates'],
      text: 'Rigved developed a multimodal DIY repair analysis flow that converts uploaded home images into practical repair guidance covering tools, materials, repair steps, and cost/time estimates.',
    },
    {
      title: 'AI and LLM Stack',
      keywords: ['skills', 'ai stack', 'llm stack', 'rag', 'prompt engineering', 'fine-tuning', 'embeddings', 'semantic search', 'agents'],
      text: 'His AI stack includes RAG, prompt engineering, LLM fine-tuning, vector embeddings, semantic search, multimodal AI, agents, AWS Bedrock, OpenSearch, Azure OpenAI, and GPT-4o.',
    },
    {
      title: 'Engineering Stack',
      keywords: ['backend', 'frontend', 'cloud', 'python', 'typescript', 'django', 'node', 'nestjs', 'react', 'angular', 'postgresql', 'mysql', 'docker'],
      text: 'Rigved works across Python, JavaScript, TypeScript, SQL, Django, Flask, Node.js, NestJS, REST APIs, React, Angular, PostgreSQL, MySQL, Neo4j, Prisma ORM, AWS, Azure, GCP, Docker, GitHub Actions, GitLab CI, and Vercel.',
    },
    {
      title: 'LLMs as Movie Recommendation Systems',
      keywords: ['movie recommendation', 'recommendation systems', 'gpt-4o-mini', 'fine-tuning', 'precision@5', 'netflix prize', 'pytorch'],
      text: 'For LLMs as Movie Recommendation Systems, Rigved fine-tuned GPT-4o-mini on Netflix Prize data with 50,000+ viewers and 18,000+ movies. He sampled 10,000 viewers, built custom ground-truth data, and improved Precision@5 from 0.02 to 0.42, a 20x relevance lift over the zero-shot baseline.',
    },
    {
      title: 'IEEE Computer Vision Paper',
      keywords: ['ieee', 'computer vision', 'tomato leaf', 'cnn', 'tensorflow', 'opencv', 'plant disease', 'accuracy'],
      text: 'Rigved first-authored an IEEE conference paper on image-based tomato leaf disease classification. He trained a 4-layer CNN with OpenCV preprocessing and augmentation, benchmarking against SVM, ResNet, MobileNet, DenseNet, and InceptionV3, reaching 95.8% accuracy on 10 classes.',
    },
    {
      title: 'Mind Bloom Full-Stack AI App',
      keywords: ['mind bloom', 'full-stack', 'mental health journal', 'react', 'node.js', 'postgresql', 'prisma', 'openai api', 'gcp', 'vercel'],
      text: 'Mind Bloom is Rigved\'s full-stack mental health journal app. Users log mood-based entries and receive personalized inspirational quotes generated from journal context through a React and TypeScript frontend, Node.js API, PostgreSQL, Prisma, OpenAI API, GCP, and Vercel.',
    },
    {
      title: 'Education',
      keywords: ['education', 'cu boulder', 'university of colorado boulder', 'ms computer science', 'srm university', 'gpa'],
      text: 'Rigved graduated with an M.S. in Computer Science from the University of Colorado Boulder with a 3.70 GPA in May 2026. He earned a B.Tech. in Computer Science and Engineering with an AI & ML specialization from SRM University with an 8.99/10 GPA.',
    },
    {
      title: 'Work Authorization and Contact',
      keywords: ['work authorization', 'f-1 visa', 'opt', 'stem opt', 'email', 'linkedin', 'github', 'phone'],
      text: 'Rigved is on an F-1 visa, OPT June 2026, and STEM OPT eligible for 24 months. He can be reached at rigvedthorat@gmail.com, linkedin.com/in/rigved-thorat, and github.com/rigvedthorat.',
    },
  ];

  const stopWords = new Set([
    'the', 'and', 'for', 'with', 'about', 'what', 'which', 'did', 'does', 'his',
    'him', 'rigved', 'tell', 'show', 'summarize', 'summary', 'anything', 'any',
    'how', 'why', 'are', 'was', 'were', 'into', 'from', 'that', 'this', 'have',
    'has', 'can', 'you', 'your', 'candidate',
  ]);

  function normalize(value) {
    return value.toLowerCase().replace(/[^a-z0-9+#.@]+/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function tokenize(value) {
    return [...new Set(normalize(value).split(' ').filter(token => token.length > 2 && !stopWords.has(token)))];
  }

  function scoreChunks(query) {
    const normalizedQuery = normalize(query);
    const queryTokens = tokenize(query);

    const scored = resumeChunks.map(chunk => {
      const keywordText = chunk.keywords.join(' ');
      const haystack = normalize(`${chunk.title} ${chunk.text} ${keywordText}`);
      let score = 0;

      queryTokens.forEach(token => {
        if (haystack.includes(token)) score += 1;
        if (chunk.keywords.some(keyword => normalize(keyword).split(' ').includes(token))) score += 1.25;
      });

      chunk.keywords.forEach(keyword => {
        const normalizedKeyword = normalize(keyword);
        if (normalizedKeyword && normalizedQuery.includes(normalizedKeyword)) score += 4;
      });

      if (normalizedQuery.includes(normalize(chunk.title))) score += 3;

      return { ...chunk, score };
    }).sort((a, b) => b.score - a.score);

    if (scored[0]?.score > 0) return scored.slice(0, 3);

    return [
      { ...resumeChunks[0], score: 1 },
      { ...resumeChunks[1], score: 0.8 },
      { ...resumeChunks[4], score: 0.7 },
    ];
  }

  function buildAnswer(query, matches) {
    const q = normalize(query);

    if (/rule4|tfox|ticket|opensearch|bedrock|rag|retrieval|latency/.test(q)) {
      return 'At Rule4, Rigved built production RAG infrastructure for TFox: Django/Python services that embed historical tickets with AWS Bedrock Titan, retrieve top-5 client- and queue-scoped matches from OpenSearch, and use that context to draft helpdesk ticket titles and descriptions. The resume signal is strong because it includes ETL, retrieval quality, prompt orchestration, feedback analytics, and a 6-second P95 latency target.';
    }

    if (/builder|market|interior|image|vision|repair|multimodal|paint|object|surface|flux|sharp/.test(q)) {
      return 'At The Builder Market, Rigved shipped multimodal GenAI product work rather than just prototypes: Angular image-generation flows, NestJS APIs, Azure OpenAI GPT Image 1, Flux, GPT-4o Vision analysis, and Sharp-based masking for interior editing. The work spans generation, vision understanding, reference-image inputs, object replacement, surface reskinning, and repair guidance from home photos.';
    }

    if (/skill|stack|technology|tools|backend|frontend|cloud|language|typescript|python|database/.test(q)) {
      return 'Rigved has a practical AI engineering stack: Python, TypeScript, Django, NestJS, React/Angular, PostgreSQL/MySQL, AWS Bedrock, OpenSearch, Azure OpenAI, GCP, Docker, and CI/CD. For AI roles, the key combination is RAG, embeddings, semantic search, multimodal AI, fine-tuning, and full-stack product delivery.';
    }

    if (/project|movie|recommend|netflix|tomato|paper|research|mind bloom|classification|precision|accuracy/.test(q)) {
      return 'The strongest ML project evidence is split across applied LLMs and classic deep learning: a GPT-4o-mini movie recommender that improved Precision@5 from 0.02 to 0.42, and an IEEE-published CNN tomato leaf disease classifier that reached 95.8% accuracy across 10 classes. Mind Bloom adds full-stack AI product evidence with React, Node.js, PostgreSQL, Prisma, OpenAI API, GCP, and Vercel.';
    }

    if (/auth|authorization|visa|opt|stem|sponsor|eligible|work/.test(q)) {
      return 'Rigved is on an F-1 visa, OPT June 2026, and STEM OPT eligible for 24 additional months. His portfolio positions him for AI/ML Engineer, Software Engineer, and Data Engineer roles across the USA, including hybrid, remote, or relocation options.';
    }

    if (/education|school|university|college|degree|gpa|boulder|srm|graduat/.test(q)) {
      return 'Rigved graduated with an M.S. in Computer Science from the University of Colorado Boulder with a 3.70 GPA in May 2026. He previously earned a B.Tech. in Computer Science and Engineering with an AI & ML specialization from SRM University, graduating with an 8.99/10 GPA.';
    }

    if (/contact|email|linkedin|github|phone|reach/.test(q)) {
      return 'The fastest contact path is email at rigvedthorat@gmail.com. His LinkedIn is linkedin.com/in/rigved-thorat and GitHub is github.com/rigvedthorat, with resume downloads available from this portfolio.';
    }

    return `Short version: Rigved is an AI/ML engineer with shipped RAG infrastructure, multimodal GenAI product experience, and ML research depth. The strongest matches for your question are ${matches.map(match => match.title).join(', ')}, which together point to a candidate who can build retrieval pipelines, production APIs, model-powered user workflows, and evaluation-minded ML systems.`;
  }

  function escapeHTML(value) {
    return value.replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[char]));
  }

  function shorten(value, maxLength = 190) {
    if (value.length <= maxLength) return value;
    return `${value.slice(0, maxLength - 1).trim()}…`;
  }

  function renderAnswer(query) {
    const finalQuery = query.trim() || 'What makes Rigved a strong AI Engineer candidate?';
    const matches = scoreChunks(finalQuery);

    answer.textContent = buildAnswer(finalQuery, matches);
    sources.innerHTML = matches.map(match => `
      <li class="source-item">
        <div>
          <div class="source-title">
            <span>${escapeHTML(match.title)}</span>
            <span class="source-score">score ${match.score.toFixed(1)}</span>
          </div>
          <p class="source-text">${escapeHTML(shorten(match.text))}</p>
        </div>
      </li>
    `).join('');
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    renderAnswer(input.value);
  });

  promptButtons.forEach(button => {
    button.addEventListener('click', () => {
      input.value = button.dataset.question || button.textContent.trim();
      renderAnswer(input.value);
      input.focus();
    });
  });

  renderAnswer('What makes Rigved a strong AI Engineer candidate?');
})();

/* ----- Cursor glow follow ----- */
(function cursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow) return;
  if (window.matchMedia('(pointer: coarse)').matches) {
    glow.style.display = 'none';
    return;
  }

  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let cx = mx, cy = my;

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
  });

  function loop() {
    cx += (mx - cx) * 0.12;
    cy += (my - cy) * 0.12;
    glow.style.left = cx + 'px';
    glow.style.top = cy + 'px';
    requestAnimationFrame(loop);
  }
  loop();
})();

/* ----- Neural network particle background ----- */
(function neuralNet() {
  const canvas = document.getElementById('neuralCanvas');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  let w, h, nodes;
  let dpr = 1;
  let pausedForScroll = false;
  let scrollTimer;
  const COUNT_DESKTOP = 46;
  const COUNT_MOBILE = 18;
  const CONNECT_DIST = 125;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = canvas.width = Math.round(window.innerWidth * dpr);
    h = canvas.height = Math.round(window.innerHeight * dpr);
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';

    const count = window.innerWidth < 720 ? COUNT_MOBILE : COUNT_DESKTOP;
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.28 * dpr,
      vy: (Math.random() - 0.5) * 0.28 * dpr,
      r: (Math.random() * 1.4 + 0.6) * dpr,
    }));
  }

  function draw() {
    if (document.hidden || pausedForScroll) {
      requestAnimationFrame(draw);
      return;
    }

    ctx.clearRect(0, 0, w, h);

    const dist = CONNECT_DIST * dpr;
    // Connections
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < dist) {
          const alpha = (1 - d / dist) * 0.35;
          const gradient = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
          gradient.addColorStop(0, `rgba(124, 92, 255, ${alpha})`);
          gradient.addColorStop(1, `rgba(0, 212, 255, ${alpha})`);
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 0.6 * dpr;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // Nodes
    for (const n of nodes) {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;

      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(180, 200, 255, 0.7)';
      ctx.fill();
    }

    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('scroll', () => {
    pausedForScroll = true;
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      pausedForScroll = false;
    }, 160);
  }, { passive: true });
  draw();
})();

/* ----- Reveal on scroll ----- */
(function revealOnScroll() {
  const targets = document.querySelectorAll(
    '.section, .demo-proof-item, .demo-console, .stat-card, .tl-item, .proj-card, .skill-group, .edu-card, .contact-card'
  );
  targets.forEach(t => t.classList.add('reveal'));

  if (!('IntersectionObserver' in window)) {
    targets.forEach(t => t.classList.add('is-visible'));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(t => io.observe(t));
})();

/* ----- Subtle nav background opacity on scroll ----- */
(function navScroll() {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      nav.style.boxShadow = '0 8px 32px -12px rgba(0,0,0,0.5)';
    } else {
      nav.style.boxShadow = 'none';
    }
  }, { passive: true });
})();
