(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeLabel = document.getElementById('themeLabel');
  const progressBar = document.getElementById('readingProgress');
  const toggleTemplateBtn = document.getElementById('toggleTemplateBtn');
  const templateDrawer = document.getElementById('templateDrawer');
  const copyTemplateBtn = document.getElementById('copyTemplateBtn');
  const proposalTemplateText = document.getElementById('proposalTemplateText');
  const copyCharterBtn = document.getElementById('copyCharterBtn');
  const toast = document.getElementById('toast');

  const FULL_CHARTER_TEXT = [
    'Scholē Research Collective（SRC）',
    'Scholē: 源自古希腊语 Scholē（“学者”与“学院”的词源，本义为免于功利劳作、专注于纯粹求知的闲暇）',
    '',
    'Founded by a small circle of close academic peers, this collective exists for one simple reason: to keep raw curiosity alive beyond institutions, metrics, and career pressures. Free from deliverables, titles, and disciplinary borders, we gather to share ideas, question the unfamiliar, and pursue inquiry purely for the joy of understanding.',
    '',
    '组织成立动机：',
    '各自步入不同的人生阶段后，我们难免要面对现实的重量——生计、考核、职称、项目与各种以结果为导向的衡量标准。在这样的节奏里，最初踏入学术之门时那种单纯因为“有趣”而追问到底的冲动，很容易被一点点磨平。',
    '然而，经历过许多事情之后，我们依然发现，自己心底对未知的悸动并未熄灭。遇到精妙的构思仍会欣喜，看到陌生领域的前沿问题仍忍不住想一探究竟。正是这份不甘冷却的热情，让我们这群彼此熟悉、相互信任的师兄师弟重新聚在一起，成立这个小小的学术共同体。',
    '',
    '在这里：',
    '1. 不谈职称评审、项目指标、论文数量或求职背书。',
    '2. 不设学科壁垒，也不论深浅高低。无论是自己深耕多年的专业方向，还是完全陌生的新兴领域，都可以坦然抛出问题、发起探索。',
    '3. 允许不成熟的直觉，允许没有结论的漫谈，也允许半途而废的尝试。比起最终能否形成可见的成果，我们更珍视逻辑推演的严谨、坦诚平等的质疑，以及思想碰撞本身的愉悦。',
    '4. 不追求高频率的活跃，不必每天、每月、每时每刻保持分享。我们尊重每个人的现实生活与思考节奏，不打卡、不催促、不制造任何参与焦虑，允许大家在静默中拥有充分独立思考的空间。',
    '',
    '注意：',
    'SRC 始终聚焦于成员个人真正想探究的问题。这里不是任何单位或团队的延伸，因此请勿将所在课题组的既定研究任务、或由学生主导的研究课题代入讨论，以维护共同体的纯粹性与成立初衷。',
    '',
    '日常形态与讨论规范：',
    '1. 日常可随心分享一篇令人眼前一亮的论文、一则值得玩味的科研讯息，或一个刚冒头的零散念头，有感而发，无感则静。',
    '2. 若希望真正发起一场线上或线下的研究讨论会，须以发起人本人较为严谨、深刻的独立思考为前提。为尊重彼此的时间并保障讨论深度，发起前原则上应完成以下准备：',
    '- Survey：梳理相关背景、核心脉络与已有工作的局限；',
    '- System Model：搭建清晰的系统模型或基本分析框架；',
    '- Problem Formulation：给出明确、严谨的问题刻画与核心研究问题。',
    '3. 正式讨论的相关预习材料、笔记与文档，可提前上传至我们后续开发的 SRC 微信小程序，便于大家在会前异步阅读、会后回顾沉淀。',
    '',
    '平台会变，身份会变，但对世界的好奇心不必随之退场。愿这里成为我们共同守护的一点微光——不为任何外在的尺子而存在，只为在漫长岁月里，依然保有一双愿意凝视未知的眼睛。'
  ].join('\n');

  let toastTimer = null;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2200);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      showToast(successMsg);
    } catch (err) {
      showToast('复制失败，请手动选中文本复制');
    }
  }

  function syncThemeUI() {
    const isDark = root.getAttribute('data-theme') === 'dark';
    if (themeLabel) {
      themeLabel.textContent = isDark ? '纸墨' : '夜读';
    }
  }

  if (themeToggle) {
    syncThemeUI();
    themeToggle.addEventListener('click', function () {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('src-theme', next);
      } catch (e) {}
      syncThemeUI();
    });
  }

  function updateProgress() {
    if (!progressBar) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    progressBar.style.width = ratio + '%';
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
  updateProgress();

  if (toggleTemplateBtn && templateDrawer) {
    toggleTemplateBtn.addEventListener('click', function () {
      const isHidden = templateDrawer.hasAttribute('hidden');
      if (isHidden) {
        templateDrawer.removeAttribute('hidden');
        toggleTemplateBtn.setAttribute('aria-expanded', 'true');
        toggleTemplateBtn.textContent = '收起议题发起模板';
      } else {
        templateDrawer.setAttribute('hidden', '');
        toggleTemplateBtn.setAttribute('aria-expanded', 'false');
        toggleTemplateBtn.textContent = '查看议题发起模板（Markdown）';
      }
    });
  }

  if (copyTemplateBtn && proposalTemplateText) {
    copyTemplateBtn.addEventListener('click', function () {
      copyText(proposalTemplateText.textContent, '已复制议题发起 Markdown 模板');
    });
  }

  if (copyCharterBtn) {
    copyCharterBtn.addEventListener('click', function () {
      copyText(FULL_CHARTER_TEXT, '已复制 SRC 完整成立纲领');
    });
  }

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks
    .map(function (link) {
      const id = link.getAttribute('href');
      return id ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const activeId = '#' + entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle('is-active', link.getAttribute('href') === activeId);
            });
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach(function (sec) {
      navObserver.observe(sec);
    });
  }
})();
