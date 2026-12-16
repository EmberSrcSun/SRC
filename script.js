(function () {
  const CLOUD_API_BASE = 'https://explicit-quelea-d6fhxf4t4e135175-1562526154.ap-shanghai.app.tcloudbase.com/src-api';
  const DEFAULT_INVITE_CODE = 'schole2026';
  const STORAGE_KEYS = {
    USER: 'src_web_peer_v2',
    TOPICS: 'src_web_topics_v2',
    INVITE: 'src_web_invite_v2'
  };

  const RESEARCH_FIELDS = [
    '全部',
    '网络与通信',
    '算法与博弈',
    '人工智能与医疗',
    '优化与理论',
    '系统与安全',
    '跨界探索'
  ];

  const RESEARCH_STAGES = [
    {
      key: 'idea_model',
      index: 1,
      label: 'Idea 与 Model 确定阶段',
      shortLabel: 'Idea & Model',
      description: '文献调研（Survey）、系统建模（System Model）与问题刻画（Problem Formulation）。'
    },
    {
      key: 'method',
      index: 2,
      label: 'Method 阶段',
      shortLabel: 'Method',
      description: '核心理论推导、算法设计、仿真实验与开源代码验证。'
    },
    {
      key: 'writing',
      index: 3,
      label: '论文写作阶段',
      shortLabel: '论文写作',
      description: 'LaTeX 正文撰写、图表打磨、实验汇总与开源仓库整理。'
    },
    {
      key: 'rebuttal',
      index: 4,
      label: 'Rebuttal / Response Letter 阶段',
      shortLabel: 'Rebuttal',
      description: '审稿意见剖析、补充对照实验、打磨回复信与定稿开源。'
    }
  ];

  const PRESET_AVATARS = [
    { id: 'indigo', bg: '#213746', label: '靛' },
    { id: 'ember', bg: '#b06e2d', label: '琥' },
    { id: 'pine', bg: '#1e5b4c', label: '松' },
    { id: 'slate', bg: '#485a6a', label: '石' },
    { id: 'burgundy', bg: '#7c3a32', label: '赭' },
    { id: 'plum', bg: '#4f3f63', label: '黛' }
  ];

  const SEED_TOPICS = [
    {
      _id: 'topic_seed_001',
      _openid: 'peer_chen',
      title: '多源时敏网络中面向语义新鲜度（AoII）的无协作分布式调度',
      field: '网络与通信',
      summary:
        '【Survey】现有 AoI 调度多依赖中心控制器或全局信道信息。\n【System Model】构建多源随机接入下的马尔可夫状态演化模型。\n【Problem Formulation】在无中心协调约束下最小化长期平均 AoII，探索 Whittle Index 渐近最优性边界。',
      latexUrl: 'https://www.overleaf.com/read/src-aoii-distributed-2026',
      pdfFiles: [
        {
          id: 'pdf_s1',
          name: 'SRC_001_Survey_and_System_Model_v2.pdf',
          size: 1843200,
          fileType: 'pdf',
          url: '',
          uploaderName: '陈师兄',
          uploadTime: '2026-12-08'
        }
      ],
      codeFiles: [
        {
          id: 'code_s1',
          name: 'aoii_markov_sim_v0.3.zip',
          size: 624640,
          fileType: 'code',
          url: '',
          uploaderName: '陈师兄',
          uploadTime: '2026-12-09'
        }
      ],
      currentStage: 'method',
      initiator: { openid: 'peer_chen', nickname: '陈师兄', avatarUrl: 'color:#213746' },
      stages: {
        idea_model: [{ openid: 'peer_wu', nickname: '吴师兄', avatarUrl: 'color:#1e5b4c', joinedAt: '2026-12-09' }],
        method: [{ openid: 'peer_lin', nickname: '林师弟', avatarUrl: 'color:#b06e2d', joinedAt: '2026-12-11' }],
        writing: [],
        rebuttal: []
      },
      openSourceAgreed: true,
      createTime: '2026-12-08',
      updateTime: '2026-12-12'
    },
    {
      _id: 'topic_seed_002',
      _openid: 'peer_lin',
      title: '非单调次模估值下的预算可行机制设计与近似比下界探讨',
      field: '算法与博弈',
      summary:
        '【Survey】梳理预算可行机制设计从 Singer (2010) 至近期随机化常数近似的脉络。\n【System Model】考虑代理人私有成本与非单调次模估值函数。\n【Problem Formulation】刻画防策略性与预算可行约束下的确定性近似比边界，探索简洁组合构造。',
      latexUrl: 'https://www.overleaf.com/read/src-budget-feasible-submodular',
      pdfFiles: [
        {
          id: 'pdf_s2',
          name: 'Budget_Feasible_NonMonotone_Notes.pdf',
          size: 1320960,
          fileType: 'pdf',
          url: '',
          uploaderName: '林师弟',
          uploadTime: '2026-12-05'
        }
      ],
      codeFiles: [
        {
          id: 'code_s2',
          name: 'mechanism_counterexample_search.py',
          size: 48128,
          fileType: 'code',
          url: '',
          uploaderName: '林师弟',
          uploadTime: '2026-12-06'
        }
      ],
      currentStage: 'idea_model',
      initiator: { openid: 'peer_lin', nickname: '林师弟', avatarUrl: 'color:#b06e2d' },
      stages: {
        idea_model: [{ openid: 'peer_chen', nickname: '陈师兄', avatarUrl: 'color:#213746', joinedAt: '2026-12-07' }],
        method: [],
        writing: [],
        rebuttal: []
      },
      openSourceAgreed: true,
      createTime: '2026-12-05',
      updateTime: '2026-12-10'
    },
    {
      _id: 'topic_seed_003',
      _openid: 'peer_zhou',
      title: '面向可穿戴多模态临床监护的事件触发式低功耗异常感知框架',
      field: '人工智能与医疗',
      summary:
        '【Survey】连续高采样率上传导致病房可穿戴终端功耗高且误报频繁。\n【System Model】联合建模生理时序置信度与边缘传输时延。\n【Problem Formulation】在临床漏报率约束下设计轻量级事件触发策略，全开源基准与代码。',
      latexUrl: 'https://www.overleaf.com/read/src-clinical-event-triggered',
      pdfFiles: [
        {
          id: 'pdf_s3',
          name: 'Clinical_Monitoring_Formulation.pdf',
          size: 2457600,
          fileType: 'pdf',
          url: '',
          uploaderName: '周师姐',
          uploadTime: '2026-12-01'
        }
      ],
      codeFiles: [
        {
          id: 'code_s3',
          name: 'mimic_tiny_trigger_baseline.zip',
          size: 3251200,
          fileType: 'code',
          url: '',
          uploaderName: '周师姐',
          uploadTime: '2026-12-03'
        }
      ],
      currentStage: 'writing',
      initiator: { openid: 'peer_zhou', nickname: '周师姐', avatarUrl: 'color:#7c3a32' },
      stages: {
        idea_model: [{ openid: 'peer_chen', nickname: '陈师兄', avatarUrl: 'color:#213746', joinedAt: '2026-12-02' }],
        method: [{ openid: 'peer_xu', nickname: '徐师弟', avatarUrl: 'color:#485a6a', joinedAt: '2026-12-05' }],
        writing: [{ openid: 'peer_xu', nickname: '徐师弟', avatarUrl: 'color:#485a6a', joinedAt: '2026-12-10' }],
        rebuttal: []
      },
      openSourceAgreed: true,
      createTime: '2026-12-01',
      updateTime: '2026-12-13'
    },
    {
      _id: 'topic_seed_004',
      _openid: 'peer_wu',
      title: '稀疏平方和（Sparse SOS）证明在非凸网络效用优化中的半定松弛紧性',
      field: '优化与理论',
      summary:
        '【Survey】多项式优化常规 SOS 松弛维度随网络规模指数增长。\n【System Model】借助拓扑弦图分解构造低维多项式非负性证书。\n【Problem Formulation】刻画 SDP 低秩精确恢复条件并开源 MOSEK 实验脚本。',
      latexUrl: 'https://www.overleaf.com/read/src-sparse-sos-sdp-tightness',
      pdfFiles: [
        {
          id: 'pdf_s4',
          name: 'Sparse_SOS_Chordal_Draft_v4.pdf',
          size: 1628160,
          fileType: 'pdf',
          url: '',
          uploaderName: '吴师兄',
          uploadTime: '2026-11-20'
        }
      ],
      codeFiles: [
        {
          id: 'code_s4',
          name: 'chordal_sos_mosek_scripts.zip',
          size: 912384,
          fileType: 'code',
          url: '',
          uploaderName: '吴师兄',
          uploadTime: '2026-11-24'
        }
      ],
      currentStage: 'rebuttal',
      initiator: { openid: 'peer_wu', nickname: '吴师兄', avatarUrl: 'color:#1e5b4c' },
      stages: {
        idea_model: [{ openid: 'peer_lin', nickname: '林师弟', avatarUrl: 'color:#b06e2d', joinedAt: '2026-11-21' }],
        method: [{ openid: 'peer_lin', nickname: '林师弟', avatarUrl: 'color:#b06e2d', joinedAt: '2026-11-26' }],
        writing: [{ openid: 'peer_chen', nickname: '陈师兄', avatarUrl: 'color:#213746', joinedAt: '2026-12-01' }],
        rebuttal: [{ openid: 'peer_lin', nickname: '林师弟', avatarUrl: 'color:#b06e2d', joinedAt: '2026-12-14' }]
      },
      openSourceAgreed: true,
      createTime: '2026-11-20',
      updateTime: '2026-12-14'
    }
  ];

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
    '平台会变，身份会变，但对世界的好奇心不必随之退场。愿这里成为我们共同守护的一点微光——不为任何外在的尺子而存在，只为在漫长岁月里，依然保有一双愿意凝视未知的眼睛。'
  ].join('\n');

  const WEBSITE_GUIDE_TEXT = [
    '【Scholē Research Collective (SRC) 在线研讨网站使用说明】',
    '网址：https://embersrcsun.github.io/SRC/',
    '1. 同门身份进入：点击右上角「同门进入」，输入群内约定暗号（默认 schole2026），设置自己的称呼与头像即可使用（电脑与手机微信浏览器均自适应）。',
    '2. 发起研讨课题：进入「发起课题」页，填写研究名称、研究领域（支持自定义）、研究思路摘要，附上在线 LaTeX 链接（如 Overleaf），并上传 PDF 论文/草稿与代码压缩包，即可开放共享。',
    '3. 四阶段自由参与：每个课题分为「Idea 与 Model 确定阶段」「Method 阶段」「论文写作阶段」「Rebuttal / Response Letter 阶段」。点击任意课题卡片查看资料，非发起人可在自己感兴趣的任意阶段一键点击「+ 参与本阶段」，成为该课题该阶段的共同研究者。',
    '4. 署名与全开源约定：若课题最终发表（Publish），原则上根据每位成员参与该课题的实际程度署名；为消除彼此顾虑，参与署名的论文须遵循全开源原则，公开论文 LaTeX 源码、实验数据与源代码。'
  ].join('\n\n');

  // Application State
  const state = {
    view: 'charter',
    mineTab: 'initiated',
    user: null,
    inviteCode: '',
    topics: [],
    cloudMode: false,
    filterField: '全部',
    filterStage: 'all',
    searchQuery: '',
    launchField: '网络与通信',
    launchStage: 'idea_model',
    draftPdfs: [],
    draftCodes: [],
    authAvatarDraft: 'color:#213746',
    activeDetailId: null
  };

  // Helpers
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatSize(bytes) {
    if (!bytes || bytes <= 0) return '未知大小';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }

  function getStageMeta(key) {
    return RESEARCH_STAGES.find((s) => s.key === key) || RESEARCH_STAGES[0];
  }

  function getInitial(name) {
    const clean = (name || 'S').trim();
    return clean ? clean.charAt(0).toUpperCase() : 'S';
  }

  function renderAvatarHtml(avatarUrl, nickname, extraClass) {
    const cls = extraClass ? 'avatar-circle ' + extraClass : 'avatar-circle';
    if (avatarUrl && (avatarUrl.startsWith('data:image') || avatarUrl.startsWith('http'))) {
      return '<span class="' + cls + '"><img src="' + escapeHtml(avatarUrl) + '" alt="' + escapeHtml(nickname || '头像') + '" /></span>';
    }
    const bg = avatarUrl && avatarUrl.startsWith('color:') ? avatarUrl.slice(6) : '#213746';
    return '<span class="' + cls + '" style="background:' + escapeHtml(bg) + '">' + escapeHtml(getInitial(nickname)) + '</span>';
  }

  function countUniqueCoResearchers(topic) {
    const set = new Set();
    RESEARCH_STAGES.forEach((s) => {
      ((topic.stages && topic.stages[s.key]) || []).forEach((p) => {
        if (p.openid !== topic.initiator.openid) set.add(p.openid);
      });
    });
    return set.size;
  }

  function isJoinedStage(topic, stageKey, openid) {
    if (!openid) return false;
    return ((topic.stages && topic.stages[stageKey]) || []).some((p) => p.openid === openid);
  }

  function getJoinedStages(topic, openid) {
    if (!openid) return [];
    return RESEARCH_STAGES.filter((s) => isJoinedStage(topic, s.key, openid)).map((s) => s.key);
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2400);
  }

  async function copyText(text, msg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast(msg);
    } catch (e) {
      showToast('复制失败，请手动选中复制');
    }
  }

  // Persistence & Cloud Sync Layer
  function loadLocalUser() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.USER);
      const code = localStorage.getItem(STORAGE_KEYS.INVITE) || '';
      state.inviteCode = code;
      if (raw) {
        state.user = JSON.parse(raw);
      }
    } catch (e) {}
  }

  function saveLocalUser(user, inviteCode) {
    state.user = user;
    if (inviteCode !== undefined) state.inviteCode = inviteCode;
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
        if (state.inviteCode) localStorage.setItem(STORAGE_KEYS.INVITE, state.inviteCode);
      } else {
        localStorage.removeItem(STORAGE_KEYS.USER);
      }
    } catch (e) {}
  }

  function loadLocalTopics() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.TOPICS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    const copy = JSON.parse(JSON.stringify(SEED_TOPICS));
    saveLocalTopics(copy);
    return copy;
  }

  function saveLocalTopics(topics) {
    try {
      localStorage.setItem(STORAGE_KEYS.TOPICS, JSON.stringify(topics));
    } catch (e) {
      showToast('本地存储空间接近上限，建议附件控制在 2MB 内或接入云端存储');
    }
  }

  async function apiRequest(path, method, body, opName) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const headers = { 'Content-Type': 'application/json' };
      if (state.inviteCode) headers['X-SRC-Invite-Code'] = state.inviteCode;
      const payload = body
        ? Object.assign({}, body, {
            op: opName || body.op || '',
            inviteCode: state.inviteCode || ''
          })
        : undefined;
      const res = await fetch(CLOUD_API_BASE + path, {
        method: method || 'GET',
        headers,
        body: payload ? JSON.stringify(payload) : undefined,
        signal: controller.signal
      });
      clearTimeout(timer);
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error((json && json.message) || 'HTTP ' + res.status);
      }
      if (json && json.code === 0) return json.data;
      throw new Error((json && json.message) || '云端接口返回异常');
    } catch (err) {
      clearTimeout(timer);
      throw err;
    }
  }

  function updateSyncBadges() {
    const text = state.cloudMode ? '云端 PostgreSQL 实时同步' : '本地持久化模式（可接云端同步）';
    const b1 = document.getElementById('charterSyncBadge');
    const b2 = document.getElementById('topicsSyncState');
    if (b1) b1.textContent = text;
    if (b2) b2.textContent = state.cloudMode ? '● 云端已同步' : '● 本地已就绪';
  }

  async function fetchTopics() {
    try {
      const cloudTopics = await apiRequest('/topics', 'GET');
      state.cloudMode = true;
      state.topics = Array.isArray(cloudTopics) ? cloudTopics : [];
    } catch (err) {
      state.cloudMode = false;
      state.topics = loadLocalTopics();
    }
    updateSyncBadges();
    renderTopicsView();
    renderMineView();
    if (state.activeDetailId) renderDetailModal(state.activeDetailId);
  }

  async function createTopicRecord(draft) {
    const today = new Date().toISOString().slice(0, 10);
    const localTopic = {
      _id: 'topic_' + Date.now(),
      _openid: state.user.openid,
      title: draft.title,
      field: draft.field,
      summary: draft.summary,
      latexUrl: draft.latexUrl,
      pdfFiles: draft.pdfFiles,
      codeFiles: draft.codeFiles,
      currentStage: draft.currentStage,
      initiator: {
        openid: state.user.openid,
        nickname: state.user.nickname,
        avatarUrl: state.user.avatarUrl
      },
      stages: { idea_model: [], method: [], writing: [], rebuttal: [] },
      openSourceAgreed: true,
      createTime: today,
      updateTime: today
    };

    if (state.cloudMode) {
      const created = await apiRequest('/topics', 'POST', localTopic, 'create_topic');
      state.topics = [created, ...state.topics.filter((t) => t._id !== created._id)];
      return created;
    }

    state.topics = [localTopic, ...state.topics];
    saveLocalTopics(state.topics);
    return localTopic;
  }

  async function mutateTopic(topicId, payload) {
    const idx = state.topics.findIndex((t) => t._id === topicId);
    if (idx === -1) return null;

    if (state.cloudMode) {
      const updated = await apiRequest(
        '/topics/' + encodeURIComponent(topicId) + '/stage',
        'POST',
        Object.assign({ topicId: topicId }, payload),
        'mutate_stage'
      );
      state.topics[idx] = updated;
      return updated;
    }

    const topic = JSON.parse(JSON.stringify(state.topics[idx]));
    const today = new Date().toISOString().slice(0, 10);

    if (payload.action === 'join') {
      if (!topic.stages[payload.stageKey]) topic.stages[payload.stageKey] = [];
      if (!topic.stages[payload.stageKey].some((p) => p.openid === payload.user.openid)) {
        topic.stages[payload.stageKey].push({
          openid: payload.user.openid,
          nickname: payload.user.nickname,
          avatarUrl: payload.user.avatarUrl,
          joinedAt: today
        });
      }
    } else if (payload.action === 'leave') {
      topic.stages[payload.stageKey] = (topic.stages[payload.stageKey] || []).filter(
        (p) => p.openid !== payload.user.openid
      );
    } else if (payload.action === 'advance_stage') {
      topic.currentStage = payload.stageKey;
    } else if (payload.action === 'add_attachment') {
      if (payload.attachment) {
        if (payload.attachment.fileType === 'pdf') {
          topic.pdfFiles.unshift(payload.attachment);
        } else {
          topic.codeFiles.unshift(payload.attachment);
        }
      }
      if (payload.latexUrl) topic.latexUrl = payload.latexUrl;
    }

    topic.updateTime = today;
    state.topics[idx] = topic;
    saveLocalTopics(state.topics);
    return topic;
  }

  // File Reading Utilities
  function readFileAsAttachment(file, fileType) {
    return new Promise((resolve) => {
      const today = new Date().toISOString().slice(0, 10);
      const baseItem = {
        id: fileType + '_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
        name: file.name,
        size: file.size || 0,
        fileType: fileType,
        url: '',
        uploaderName: state.user ? state.user.nickname : 'SRC 同门',
        uploadTime: today
      };

      // Files <= 1.5MB embed as data URL for direct download/preview in pure static mode
      if (file.size <= 1.5 * 1024 * 1024) {
        const reader = new FileReader();
        reader.onload = function () {
          baseItem.url = typeof reader.result === 'string' ? reader.result : '';
          resolve(baseItem);
        };
        reader.onerror = function () {
          resolve(baseItem);
        };
        reader.readAsDataURL(file);
      } else {
        baseItem.url = URL.createObjectURL(file);
        resolve(baseItem);
      }
    });
  }

  function resizeAvatarFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = function () {
        const img = new Image();
        img.onload = function () {
          const canvas = document.createElement('canvas');
          const size = 160;
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          const minSide = Math.min(img.width, img.height);
          const sx = (img.width - minSide) / 2;
          const sy = (img.height - minSide) / 2;
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function downloadAttachment(file) {
    if (file.url) {
      const a = document.createElement('a');
      a.href = file.url;
      a.download = file.name || 'attachment';
      if (file.fileType === 'pdf' && file.url.startsWith('http')) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showToast('已开始打开 / 下载：' + file.name);
      return;
    }
    showToast('示例占位文件「' + file.name + '」— 上传真实文件后即可直接下载');
  }

  // Navigation
  function switchView(viewName, skipHash) {
    const valid = ['charter', 'topics', 'launch', 'mine'];
    const target = valid.includes(viewName) ? viewName : 'charter';
    state.view = target;

    document.querySelectorAll('.view-panel').forEach((panel) => {
      panel.classList.toggle('is-active', panel.id === 'view-' + target);
    });
    document.querySelectorAll('[data-view-tab]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-view-tab') === target);
    });

    if (!skipHash && window.location.hash !== '#' + target) {
      history.replaceState(null, '', '#' + target);
    }

    if (target === 'topics') renderTopicsView();
    if (target === 'launch') renderLaunchView();
    if (target === 'mine') renderMineView();

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Header & Auth UI
  function renderHeaderAuth() {
    const avatarWrap = document.getElementById('headerAvatarWrap');
    const label = document.getElementById('headerAuthLabel');
    if (!avatarWrap || !label) return;

    if (state.user) {
      if (state.user.avatarUrl && (state.user.avatarUrl.startsWith('data:image') || state.user.avatarUrl.startsWith('http'))) {
        avatarWrap.innerHTML = '<img src="' + escapeHtml(state.user.avatarUrl) + '" alt="头像" />';
        avatarWrap.style.background = 'transparent';
      } else {
        const bg = state.user.avatarUrl && state.user.avatarUrl.startsWith('color:')
          ? state.user.avatarUrl.slice(6)
          : '#213746';
        avatarWrap.textContent = getInitial(state.user.nickname);
        avatarWrap.style.background = bg;
      }
      label.textContent = state.user.nickname;
    } else {
      avatarWrap.textContent = 'SRC';
      avatarWrap.style.background = '';
      label.textContent = '同门进入';
    }
  }

  function openAuthModal() {
    const modal = document.getElementById('authModal');
    const codeInput = document.getElementById('authInviteCode');
    const nameInput = document.getElementById('authNickname');
    const bioInput = document.getElementById('authBio');
    const logoutBtn = document.getElementById('authLogoutBtn');

    state.authAvatarDraft = (state.user && state.user.avatarUrl) || 'color:#213746';
    codeInput.value = state.inviteCode || '';
    nameInput.value = (state.user && state.user.nickname) || '';
    bioInput.value = (state.user && state.user.bio) || '';
    logoutBtn.hidden = !state.user;

    renderAuthAvatarPicker();
    modal.hidden = false;
  }

  function renderAuthAvatarPicker() {
    const preview = document.getElementById('authAvatarPreview');
    const presetRow = document.getElementById('presetAvatarRow');
    const currentName = (document.getElementById('authNickname') && document.getElementById('authNickname').value) || (state.user && state.user.nickname) || 'S';

    preview.innerHTML = renderAvatarHtml(state.authAvatarDraft, currentName, 'avatar-lg');
    presetRow.innerHTML = PRESET_AVATARS.map((item) => {
      const val = 'color:' + item.bg;
      const active = state.authAvatarDraft === val ? ' is-active' : '';
      return '<button type="button" class="preset-dot' + active + '" style="background:' + item.bg + '" data-preset-avatar="' + val + '" title="切换头像色">' + item.label + '</button>';
    }).join('');
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.hidden = true;
    if (id === 'detailModal') state.activeDetailId = null;
  }

  // Render Topics Hub
  function renderTopicsView() {
    const fieldRow = document.getElementById('fieldFilterRow');
    const stageRow = document.getElementById('stageFilterRow');
    const listBox = document.getElementById('topicsListContainer');
    const countLabel = document.getElementById('topicsCountLabel');
    if (!fieldRow || !stageRow || !listBox) return;

    fieldRow.innerHTML = RESEARCH_FIELDS.map((field) => {
      const cls = state.filterField === field ? 'filter-pill is-active' : 'filter-pill';
      return '<button type="button" class="' + cls + '" data-filter-field="' + escapeHtml(field) + '">' + escapeHtml(field) + '</button>';
    }).join('');

    const stageOptions = [{ key: 'all', shortLabel: '全部阶段' }].concat(RESEARCH_STAGES);
    stageRow.innerHTML = stageOptions.map((st) => {
      const cls = state.filterStage === st.key ? 'filter-pill is-stage-active' : 'filter-pill';
      return '<button type="button" class="' + cls + '" data-filter-stage="' + escapeHtml(st.key) + '">' + escapeHtml(st.shortLabel) + '</button>';
    }).join('');

    const q = state.searchQuery.trim().toLowerCase();
    const filtered = state.topics.filter((t) => {
      if (state.filterField !== '全部' && t.field !== state.filterField) return false;
      if (state.filterStage !== 'all' && t.currentStage !== state.filterStage) return false;
      if (q) {
        return (
          (t.title || '').toLowerCase().includes(q) ||
          (t.field || '').toLowerCase().includes(q) ||
          (t.summary || '').toLowerCase().includes(q) ||
          ((t.initiator && t.initiator.nickname) || '').toLowerCase().includes(q)
        );
      }
      return true;
    });

    if (countLabel) countLabel.textContent = '共 ' + filtered.length + ' 项研讨课题';

    if (filtered.length === 0) {
      listBox.innerHTML =
        '<div class="empty-state" style="grid-column: 1 / -1;">' +
        '<h3>暂无匹配的研讨课题</h3>' +
        '<p>可以切换筛选条件，或率先发起你最想探究的新问题。</p>' +
        '<button type="button" class="btn-primary" data-view-trigger="launch">+ 发起研讨课题</button>' +
        '</div>';
      return;
    }

    const myId = state.user ? state.user.openid : '';
    listBox.innerHTML = filtered.map((topic) => {
      const isMine = myId && topic.initiator.openid === myId;
      const stageMeta = getStageMeta(topic.currentStage);
      const coCount = countUniqueCoResearchers(topic);

      const stageCells = RESEARCH_STAGES.map((st) => {
        const isCurrent = topic.currentStage === st.key;
        const joined = isJoinedStage(topic, st.key, myId);
        const cnt = ((topic.stages && topic.stages[st.key]) || []).length;
        const cellCls =
          'mini-stage-cell' +
          (isCurrent ? ' is-current' : '') +
          (joined ? ' is-joined' : '');
        return (
          '<div class="' + cellCls + '">' +
          '<span class="mini-stage-name">' + escapeHtml(st.shortLabel) + '</span>' +
          '<span class="mini-stage-count">' + (joined ? '已参与' : cnt + '人') + '</span>' +
          '</div>'
        );
      }).join('');

      return (
        '<article class="topic-card" data-open-topic="' + escapeHtml(topic._id) + '">' +
        '<div class="topic-card-top">' +
        '<div class="initiator-mini">' +
        renderAvatarHtml(topic.initiator.avatarUrl, topic.initiator.nickname) +
        '<div class="initiator-mini-meta">' +
        '<span class="initiator-mini-name">' + escapeHtml(topic.initiator.nickname) + (isMine ? '（我发起）' : ' · 发起人') + '</span>' +
        '<span class="initiator-mini-sub">' + escapeHtml(topic.createTime) + ' · 当前：' + escapeHtml(stageMeta.shortLabel) + '</span>' +
        '</div>' +
        '</div>' +
        '<span class="field-tag">' + escapeHtml(topic.field) + '</span>' +
        '</div>' +
        '<h3 class="topic-card-title">' + escapeHtml(topic.title) + '</h3>' +
        '<p class="topic-card-summary">' + escapeHtml(topic.summary) + '</p>' +
        '<div class="resource-tags">' +
        (topic.latexUrl ? '<span class="resource-tag">在线 LaTeX</span>' : '') +
        '<span class="resource-tag">PDF ×' + (topic.pdfFiles ? topic.pdfFiles.length : 0) + '</span>' +
        '<span class="resource-tag">代码 ×' + (topic.codeFiles ? topic.codeFiles.length : 0) + '</span>' +
        '<span class="resource-tag resource-tag-open">全开源署名</span>' +
        '</div>' +
        '<div class="mini-stages-strip">' + stageCells + '</div>' +
        '<div class="topic-card-footer">' +
        '<span>共同研究者 ' + coCount + ' 位</span>' +
        '<span class="topic-card-link">' + (isMine ? '管理课题与资料 ›' : '查看资料并参与阶段 ›') + '</span>' +
        '</div>' +
        '</article>'
      );
    }).join('');
  }

  // Render Launch View
  function renderLaunchView() {
    const bar = document.getElementById('launchInitiatorBar');
    const pills = document.getElementById('launchFieldPills');
    const stagePicker = document.getElementById('launchStagePicker');
    if (!bar || !pills || !stagePicker) return;

    if (state.user) {
      bar.innerHTML =
        '<div class="initiator-mini">' +
        renderAvatarHtml(state.user.avatarUrl, state.user.nickname) +
        '<div class="initiator-mini-meta">' +
        '<span class="initiator-mini-name">当前发起人：' + escapeHtml(state.user.nickname) + '</span>' +
        '<span class="initiator-mini-sub">发布后将自动展示你的称呼与头像</span>' +
        '</div></div>' +
        '<button type="button" class="btn-outline btn-sm" id="launchEditAuthBtn">修改称呼/头像</button>';
    } else {
      bar.innerHTML =
        '<div class="initiator-mini">' +
        '<span class="avatar-circle">SRC</span>' +
        '<div class="initiator-mini-meta">' +
        '<span class="initiator-mini-name">尚未设置同门身份</span>' +
        '<span class="initiator-mini-sub">输入同门暗号并填写称呼后即可发布课题</span>' +
        '</div></div>' +
        '<button type="button" class="btn-primary btn-sm" id="launchEditAuthBtn">同门进入</button>';
    }

    const selectableFields = RESEARCH_FIELDS.filter((f) => f !== '全部');
    const customInput = document.getElementById('inputCustomField');
    const hasCustom = customInput && customInput.value.trim().length > 0;
    pills.innerHTML = selectableFields.map((field) => {
      const active = !hasCustom && state.launchField === field ? ' is-active' : '';
      return '<button type="button" class="filter-pill' + active + '" data-launch-field="' + escapeHtml(field) + '">' + escapeHtml(field) + '</button>';
    }).join('');

    stagePicker.innerHTML = RESEARCH_STAGES.map((st) => {
      const active = state.launchStage === st.key ? ' is-selected' : '';
      return (
        '<button type="button" class="stage-picker-item' + active + '" data-launch-stage="' + st.key + '">' +
        '<span class="stage-picker-step">STAGE 0' + st.index + '</span>' +
        '<span class="stage-picker-title">' + escapeHtml(st.label) + '</span>' +
        '</button>'
      );
    }).join('');

    renderDraftAttachments();
  }

  function renderDraftAttachments() {
    const pdfBox = document.getElementById('launchPdfList');
    const codeBox = document.getElementById('launchCodeList');
    if (pdfBox) {
      pdfBox.innerHTML = state.draftPdfs.map((f) =>
        '<div class="uploaded-row">' +
        '<span class="uploaded-name">PDF · ' + escapeHtml(f.name) + '</span>' +
        '<span class="uploaded-meta">' + formatSize(f.size) + '</span>' +
        '<button type="button" class="text-btn danger-text" data-remove-draft="pdf:' + escapeHtml(f.id) + '">移除</button>' +
        '</div>'
      ).join('');
    }
    if (codeBox) {
      codeBox.innerHTML = state.draftCodes.map((f) =>
        '<div class="uploaded-row">' +
        '<span class="uploaded-name">CODE · ' + escapeHtml(f.name) + '</span>' +
        '<span class="uploaded-meta">' + formatSize(f.size) + '</span>' +
        '<button type="button" class="text-btn danger-text" data-remove-draft="code:' + escapeHtml(f.id) + '">移除</button>' +
        '</div>'
      ).join('');
    }
  }

  // Render Detail Modal (with 4-Stage Participation & File Download/Upload)
  function renderDetailModal(topicId) {
    const topic = state.topics.find((t) => t._id === topicId);
    const modal = document.getElementById('detailModal');
    const badgesEl = document.getElementById('detailHeaderBadges');
    const bodyEl = document.getElementById('detailModalBody');
    if (!topic || !modal || !badgesEl || !bodyEl) return;

    state.activeDetailId = topicId;
    const myId = state.user ? state.user.openid : '';
    const isInitiator = Boolean(myId && topic.initiator.openid === myId);
    const canSupplement = isInitiator || getJoinedStages(topic, myId).length > 0;
    const currentStageMeta = getStageMeta(topic.currentStage);

    badgesEl.innerHTML =
      '<span class="field-tag">' + escapeHtml(topic.field) + '</span>' +
      '<span class="resource-tag">当前：' + escapeHtml(currentStageMeta.label) + '</span>' +
      '<span class="resource-tag resource-tag-open">全开源署名</span>';

    const stageBoardHtml = RESEARCH_STAGES.map((st) => {
      const isCurrent = topic.currentStage === st.key;
      const members = (topic.stages && topic.stages[st.key]) || [];
      const joined = isJoinedStage(topic, st.key, myId);

      let actionBtnHtml = '';
      if (!isInitiator) {
        actionBtnHtml = joined
          ? '<button type="button" class="btn-success-soft btn-sm" data-stage-action="leave" data-stage-key="' + st.key + '">已参与 ✓（点击退出）</button>'
          : '<button type="button" class="btn-primary btn-sm" data-stage-action="join" data-stage-key="' + st.key + '">+ 参与本阶段</button>';
      } else if (!isCurrent) {
        actionBtnHtml =
          '<button type="button" class="btn-outline btn-sm" data-stage-action="advance_stage" data-stage-key="' + st.key + '">设为当前阶段</button>';
      } else {
        actionBtnHtml = '<span class="status-pill">当前进行中</span>';
      }

      const membersHtml = members.length
        ? members.map((m) =>
            '<span class="member-pill">' +
            renderAvatarHtml(m.avatarUrl, m.nickname) +
            '<span>' + escapeHtml(m.nickname) + '</span>' +
            '</span>'
          ).join('')
        : '<span style="font-size:0.78rem;color:var(--text-muted);">' +
          (isInitiator ? '暂无其他同门加入此阶段' : '暂无共同研究者，欢迎率先参与') +
          '</span>';

      return (
        '<div class="stage-board-card' + (isCurrent ? ' is-current' : '') + '">' +
        '<div class="stage-board-top">' +
        '<div>' +
        '<span class="stage-picker-step">STAGE 0' + st.index + (isCurrent ? ' · 当前' : '') + '</span>' +
        '<div class="stage-board-title">' + escapeHtml(st.label) + '</div>' +
        '</div>' +
        actionBtnHtml +
        '</div>' +
        '<p class="stage-board-desc">' + escapeHtml(st.description) + '</p>' +
        '<div class="stage-members">' + membersHtml + '</div>' +
        '</div>'
      );
    }).join('');

    const pdfRows = (topic.pdfFiles || []).length
      ? topic.pdfFiles.map((f, i) =>
          '<div class="detail-file-row">' +
          '<div><strong>' + escapeHtml(f.name) + '</strong><div style="font-size:0.75rem;color:var(--text-muted);">' + formatSize(f.size) + ' · ' + escapeHtml(f.uploaderName || '') + ' · ' + escapeHtml(f.uploadTime || '') + '</div></div>' +
          '<button type="button" class="btn-outline btn-sm" data-download-file="pdf:' + i + '">打开 / 下载</button>' +
          '</div>'
        ).join('')
      : '<div style="font-size:0.82rem;color:var(--text-muted);">暂无 PDF 文档</div>';

    const codeRows = (topic.codeFiles || []).length
      ? topic.codeFiles.map((f, i) =>
          '<div class="detail-file-row">' +
          '<div><strong>' + escapeHtml(f.name) + '</strong><div style="font-size:0.75rem;color:var(--text-muted);">' + formatSize(f.size) + ' · ' + escapeHtml(f.uploaderName || '') + ' · ' + escapeHtml(f.uploadTime || '') + '</div></div>' +
          '<button type="button" class="btn-outline btn-sm" data-download-file="code:' + i + '">下载代码</button>' +
          '</div>'
        ).join('')
      : '<div style="font-size:0.82rem;color:var(--text-muted);">暂无代码文件</div>';

    bodyEl.innerHTML =
      '<h2 class="detail-title" id="detailModalTitle">' + escapeHtml(topic.title) + '</h2>' +
      '<div class="detail-initiator-box">' +
      renderAvatarHtml(topic.initiator.avatarUrl, topic.initiator.nickname) +
      '<div>' +
      '<div><strong>发起人：' + escapeHtml(topic.initiator.nickname) + (isInitiator ? '（我）' : '') + '</strong></div>' +
      '<div style="font-size:0.8rem;color:var(--text-muted);">发起于 ' + escapeHtml(topic.createTime) + ' · 共同研究者 ' + countUniqueCoResearchers(topic) + ' 位</div>' +
      '</div></div>' +
      '<p class="detail-summary">' + escapeHtml(topic.summary) + '</p>' +
      '<div class="detail-block-title">' +
      '<span>四阶段协作与参与</span>' +
      '<span style="font-size:0.8rem;font-family:var(--font-sans);color:var(--text-muted);font-weight:400;">' +
      (isInitiator ? '你是发起人，可随时切换当前阶段' : '非发起人可对任意阶段点击「参与」成为共同研究者') +
      '</span></div>' +
      '<div class="stage-board">' + stageBoardHtml + '</div>' +
      '<div class="detail-materials-box">' +
      '<div class="detail-block-title" style="margin-bottom:0.75rem;"><span>在线 LaTeX 与共享材料</span></div>' +
      (topic.latexUrl
        ? '<div class="latex-row">' +
          '<span class="latex-link-text">' + escapeHtml(topic.latexUrl) + '</span>' +
          '<div style="display:flex;gap:0.45rem;">' +
          '<a class="btn-outline btn-sm" href="' + escapeHtml(topic.latexUrl) + '" target="_blank" rel="noopener noreferrer">打开</a>' +
          '<button type="button" class="btn-subtle btn-sm" data-copy-latex="' + escapeHtml(topic.latexUrl) + '">复制链接</button>' +
          '</div></div>'
        : '<div style="font-size:0.84rem;color:var(--text-muted);margin-bottom:0.8rem;">暂未填写在线 LaTeX 链接</div>') +
      '<div class="detail-file-group">' +
      '<div class="detail-file-header"><span>PDF 文档（' + (topic.pdfFiles ? topic.pdfFiles.length : 0) + '）</span>' +
      (canSupplement ? '<label class="btn-outline btn-sm" for="detailPdfUpload"><input type="file" id="detailPdfUpload" accept=".pdf,application/pdf" hidden />+ 补充 PDF</label>' : '') +
      '</div>' + pdfRows + '</div>' +
      '<div class="detail-file-group">' +
      '<div class="detail-file-header"><span>开源代码与数据（' + (topic.codeFiles ? topic.codeFiles.length : 0) + '）</span>' +
      (canSupplement ? '<label class="btn-outline btn-sm" for="detailCodeUpload"><input type="file" id="detailCodeUpload" accept=".zip,.tar,.gz,.py,.m,.ipynb,.c,.cpp,.ts,.js,.tex,.json,.csv" hidden />+ 补充代码</label>' : '') +
      '</div>' + codeRows + '</div>' +
      '</div>' +
      '<div class="opensource-banner" style="margin-top:0;">' +
      '<div class="opensource-banner-top"><span class="opensource-pill">署名与全开源约定</span><span class="opensource-tagline">按参与程度署名 · 论文全开源</span></div>' +
      '<p class="opensource-banner-text">若该课题最终发表（Publish），原则上根据每个人参与该课题的程度署名。为避免彼此顾虑，参与署名的论文须全开源（论文 LaTeX 源码、实验数据、源代码）。</p>' +
      '</div>';

    modal.hidden = false;
  }

  // Render Mine View
  function renderMineView() {
    const profileCard = document.getElementById('mineProfileCard');
    const statsGrid = document.getElementById('mineStatsGrid');
    const contentEl = document.getElementById('mineTabContent');
    if (!profileCard || !statsGrid || !contentEl) return;

    const myId = state.user ? state.user.openid : '';
    const initiated = myId ? state.topics.filter((t) => t.initiator.openid === myId) : [];
    const joined = myId
      ? state.topics.filter((t) => t.initiator.openid !== myId && getJoinedStages(t, myId).length > 0)
      : [];
    const joinedStageCount = joined.reduce((acc, t) => acc + getJoinedStages(t, myId).length, 0);

    if (state.user) {
      profileCard.innerHTML =
        '<div class="profile-summary-left">' +
        renderAvatarHtml(state.user.avatarUrl, state.user.nickname, 'avatar-lg') +
        '<div>' +
        '<h2 class="profile-name">' + escapeHtml(state.user.nickname) + '</h2>' +
        '<p class="profile-bio">' + escapeHtml(state.user.bio || 'Scholē Research Collective 同门 · 纯粹求知') + '</p>' +
        '</div></div>' +
        '<div style="display:flex;gap:0.6rem;">' +
        '<button type="button" class="btn-outline btn-sm" id="mineEditBtn">修改称呼与头像</button>' +
        '<button type="button" class="btn-primary btn-sm" data-view-trigger="launch">+ 发起课题</button>' +
        '</div>';
    } else {
      profileCard.innerHTML =
        '<div class="profile-summary-left">' +
        '<span class="avatar-circle avatar-lg">SRC</span>' +
        '<div>' +
        '<h2 class="profile-name">尚未进入同门身份</h2>' +
        '<p class="profile-bio">输入同门暗号并设置称呼与头像，即可查看并同步自己发起与参与的研究课题</p>' +
        '</div></div>' +
        '<button type="button" class="btn-primary" id="mineEditBtn">输入暗号进入</button>';
    }

    statsGrid.innerHTML =
      '<div class="mine-stat-card"><span class="mine-stat-num">' + initiated.length + '</span><span class="mine-stat-label">我发起的课题</span></div>' +
      '<div class="mine-stat-card"><span class="mine-stat-num">' + joined.length + '</span><span class="mine-stat-label">共同研究课题</span></div>' +
      '<div class="mine-stat-card"><span class="mine-stat-num">' + joinedStageCount + '</span><span class="mine-stat-label">参与研究阶段</span></div>';

    document.querySelectorAll('[data-mine-tab]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-mine-tab') === state.mineTab);
    });

    if (state.mineTab === 'guide') {
      contentEl.innerHTML =
        '<div class="guide-card">' +
        '<h3>SRC 在线研讨平台使用说明</h3>' +
        '<ol>' +
        '<li><strong>同门暗号进入</strong>：点击右上角「同门进入」，输入群内约定暗号（默认 <code>schole2026</code>），填写自己的称呼并选定或上传头像即可开始使用，电脑与手机微信浏览器均自适应。</li>' +
        '<li><strong>发起研讨课题</strong>：在「发起课题」页填入研究名称、领域、思路摘要、在线 LaTeX 链接（如 Overleaf），并直接上传 PDF 文档与代码包，保持开放轻松的分享氛围。</li>' +
        '<li><strong>四阶段协作参与</strong>：课题划分为「Idea 与 Model 确定阶段」「Method 阶段」「论文写作阶段」「Rebuttal / Response Letter 阶段」。非发起人点开任意课题后，可在感兴趣的任意阶段一键点击「+ 参与本阶段」，成为该阶段的共同研究者。</li>' +
        '<li><strong>署名与全开源约定</strong>：若课题最终发表（Publish），原则上根据每位成员参与该课题的实际程度署名；为消除彼此顾虑，参与署名的论文须遵循全开源原则，公开论文 LaTeX 源码、实验数据与源代码。</li>' +
        '</ol>' +
        '<button type="button" class="btn-primary btn-sm" id="copyGuideInMineBtn">复制使用说明（可直接发至微信群）</button>' +
        '</div>';
      return;
    }

    const list = state.mineTab === 'initiated' ? initiated : joined;
    if (list.length === 0) {
      contentEl.innerHTML =
        '<div class="empty-state">' +
        '<h3>' + (state.mineTab === 'initiated' ? '还没有发起过研讨课题' : '还没有参与其他课题阶段') + '</h3>' +
        '<p>' + (state.mineTab === 'initiated' ? '有灵感时随时可以发起探讨，不设硬性要求。' : '去研讨广场看看同门分享的课题，在感兴趣的阶段点击参与即可。') + '</p>' +
        '<button type="button" class="btn-primary" data-view-trigger="' + (state.mineTab === 'initiated' ? 'launch' : 'topics') + '">' +
        (state.mineTab === 'initiated' ? '发起一个课题' : '逛逛研讨广场') +
        '</button></div>';
      return;
    }

    contentEl.innerHTML = '<div class="topics-grid">' + list.map((topic) => {
      const joinedKeys = getJoinedStages(topic, myId);
      return (
        '<article class="topic-card" data-open-topic="' + escapeHtml(topic._id) + '">' +
        '<div class="topic-card-top">' +
        '<span class="field-tag">' + escapeHtml(topic.field) + '</span>' +
        '<span class="initiator-mini-sub">当前：' + escapeHtml(getStageMeta(topic.currentStage).shortLabel) + '</span>' +
        '</div>' +
        '<h3 class="topic-card-title">' + escapeHtml(topic.title) + '</h3>' +
        (joinedKeys.length > 0
          ? '<div class="resource-tags">' + joinedKeys.map((k) => '<span class="resource-tag resource-tag-open">已参与 · ' + escapeHtml(getStageMeta(k).shortLabel) + '</span>').join('') + '</div>'
          : '<div class="initiator-mini-sub">共同研究者 ' + countUniqueCoResearchers(topic) + ' 位 · 发布于 ' + escapeHtml(topic.createTime) + '</div>') +
        '</article>'
      );
    }).join('') + '</div>';
  }

  // Event Binding
  function bindEvents() {
    // Theme toggle
    const root = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const themeLabel = document.getElementById('themeLabel');
    const syncThemeLabel = () => {
      if (themeLabel) themeLabel.textContent = root.getAttribute('data-theme') === 'dark' ? '纸墨' : '夜读';
    };
    syncThemeLabel();
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('src-theme', next); } catch (e) {}
        syncThemeLabel();
      });
    }

    // Reading progress
    const progressBar = document.getElementById('readingProgress');
    const updateProgress = () => {
      if (!progressBar) return;
      const st = window.scrollY || document.documentElement.scrollTop;
      const dh = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = (dh > 0 ? Math.min(100, Math.max(0, (st / dh) * 100)) : 0) + '%';
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    // Charter template toggle & copy buttons
    const toggleTemplateBtn = document.getElementById('toggleTemplateBtn');
    const templateDrawer = document.getElementById('templateDrawer');
    if (toggleTemplateBtn && templateDrawer) {
      toggleTemplateBtn.addEventListener('click', () => {
        const hidden = templateDrawer.hasAttribute('hidden');
        if (hidden) {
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

    const copyTemplateBtn = document.getElementById('copyTemplateBtn');
    const proposalTemplateText = document.getElementById('proposalTemplateText');
    if (copyTemplateBtn && proposalTemplateText) {
      copyTemplateBtn.addEventListener('click', () => copyText(proposalTemplateText.textContent, '已复制议题发起 Markdown 模板'));
    }

    const copyCharterBtn = document.getElementById('copyCharterBtn');
    if (copyCharterBtn) {
      copyCharterBtn.addEventListener('click', () => copyText(FULL_CHARTER_TEXT, '已复制 SRC 完整成立纲领'));
    }

    const copyGuideBtn = document.getElementById('copyGuideBtn');
    if (copyGuideBtn) {
      copyGuideBtn.addEventListener('click', () => copyText(WEBSITE_GUIDE_TEXT, '已复制网站使用说明，可直接发至微信群'));
    }

    // Header auth chip
    const headerAuthBtn = document.getElementById('headerAuthBtn');
    if (headerAuthBtn) headerAuthBtn.addEventListener('click', openAuthModal);

    // Search & refresh
    const searchInput = document.getElementById('topicSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        renderTopicsView();
      });
    }
    const refreshBtn = document.getElementById('refreshTopicsBtn');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => {
        fetchTopics().then(() => showToast('课题列表已刷新'));
      });
    }

    // Custom field input sync
    const customFieldInput = document.getElementById('inputCustomField');
    if (customFieldInput) {
      customFieldInput.addEventListener('input', () => renderLaunchView());
    }

    // File uploads in launch form
    const inputPdfFiles = document.getElementById('inputPdfFiles');
    if (inputPdfFiles) {
      inputPdfFiles.addEventListener('change', async (e) => {
        const files = Array.from(e.target.files || []);
        for (const file of files) {
          const att = await readFileAsAttachment(file, 'pdf');
          state.draftPdfs.push(att);
        }
        e.target.value = '';
        renderDraftAttachments();
        if (files.length) showToast('已添加 ' + files.length + ' 份 PDF 文件');
      });
    }

    const inputCodeFiles = document.getElementById('inputCodeFiles');
    if (inputCodeFiles) {
      inputCodeFiles.addEventListener('change', async (e) => {
        const files = Array.from(e.target.files || []);
        for (const file of files) {
          const att = await readFileAsAttachment(file, 'code');
          state.draftCodes.push(att);
        }
        e.target.value = '';
        renderDraftAttachments();
        if (files.length) showToast('已添加 ' + files.length + ' 份代码文件');
      });
    }

    // Launch form submit
    const launchForm = document.getElementById('launchTopicForm');
    if (launchForm) {
      launchForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!state.user) {
          showToast('请先输入同门暗号并填写称呼');
          openAuthModal();
          return;
        }
        const title = document.getElementById('inputTopicTitle').value.trim();
        const customField = document.getElementById('inputCustomField').value.trim();
        const field = customField || state.launchField;
        const summary = document.getElementById('inputTopicSummary').value.trim();
        const latexUrl = document.getElementById('inputLatexUrl').value.trim();

        if (!title) {
          showToast('请填写研究名称');
          return;
        }
        if (!field) {
          showToast('请选择或填写研究领域');
          return;
        }
        if (!summary) {
          showToast('请简述研究思路或背景');
          return;
        }

        const btn = document.getElementById('launchSubmitBtn');
        btn.disabled = true;
        btn.textContent = '发布中...';
        try {
          const created = await createTopicRecord({
            title,
            field,
            summary,
            latexUrl,
            pdfFiles: state.draftPdfs.slice(),
            codeFiles: state.draftCodes.slice(),
            currentStage: state.launchStage
          });
          launchForm.reset();
          state.draftPdfs = [];
          state.draftCodes = [];
          state.launchStage = 'idea_model';
          renderDraftAttachments();
          showToast('研讨课题已发布');
          switchView('topics');
          renderDetailModal(created._id);
        } catch (err) {
          showToast(err.message || '发布失败，请检查网络或同门暗号');
        } finally {
          btn.disabled = false;
          btn.textContent = '发布研讨课题';
        }
      });
    }

    // Auth modal form & avatar upload
    const authAvatarFile = document.getElementById('authAvatarFile');
    if (authAvatarFile) {
      authAvatarFile.addEventListener('change', async (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        try {
          state.authAvatarDraft = await resizeAvatarFile(file);
          renderAuthAvatarPicker();
          showToast('已载入自定义头像');
        } catch (err) {
          showToast('头像读取失败，请换一张图片');
        }
        e.target.value = '';
      });
    }

    const authNicknameInput = document.getElementById('authNickname');
    if (authNicknameInput) {
      authNicknameInput.addEventListener('input', renderAuthAvatarPicker);
    }

    const authForm = document.getElementById('authForm');
    if (authForm) {
      authForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const code = document.getElementById('authInviteCode').value.trim();
        const nickname = document.getElementById('authNickname').value.trim();
        const bio = document.getElementById('authBio').value.trim();

        if (!code) {
          showToast('请输入同门暗号');
          return;
        }
        if (!state.cloudMode && code.toLowerCase() !== DEFAULT_INVITE_CODE) {
          showToast('暗号不正确（默认暗号为 schole2026）');
          return;
        }
        if (!nickname) {
          showToast('请输入你的称呼');
          return;
        }

        const peerId = (state.user && state.user.openid) || ('peer_' + Date.now() + '_' + Math.floor(Math.random() * 1000));
        const profile = {
          openid: peerId,
          nickname: nickname,
          avatarUrl: state.authAvatarDraft,
          bio: bio
        };

        state.inviteCode = code;
        if (state.cloudMode) {
          try {
            await apiRequest('/auth/profile', 'POST', profile, 'sync_profile');
          } catch (err) {
            showToast(err.message || '暗号校验失败，请确认同门暗号');
            return;
          }
        }

        saveLocalUser(profile, code);
        closeModal('authModal');
        renderHeaderAuth();
        renderTopicsView();
        renderLaunchView();
        renderMineView();
        if (state.activeDetailId) renderDetailModal(state.activeDetailId);
        showToast('欢迎回到 SRC，' + nickname);
      });
    }

    const authLogoutBtn = document.getElementById('authLogoutBtn');
    if (authLogoutBtn) {
      authLogoutBtn.addEventListener('click', () => {
        saveLocalUser(null);
        closeModal('authModal');
        renderHeaderAuth();
        renderTopicsView();
        renderLaunchView();
        renderMineView();
        showToast('已退出当前身份');
      });
    }

    // Delegated clicks across dynamic UI
    document.addEventListener('click', async (e) => {
      const target = e.target;

      const viewTab = target.closest('[data-view-tab]');
      if (viewTab) {
        switchView(viewTab.getAttribute('data-view-tab'));
        return;
      }

      const viewTrigger = target.closest('[data-view-trigger]');
      if (viewTrigger) {
        e.preventDefault();
        switchView(viewTrigger.getAttribute('data-view-trigger'));
        return;
      }

      const closeModalBtn = target.closest('[data-close-modal]');
      if (closeModalBtn) {
        closeModal(closeModalBtn.getAttribute('data-close-modal'));
        return;
      }

      if (target.classList && target.classList.contains('modal-backdrop')) {
        closeModal(target.id);
        return;
      }

      const presetBtn = target.closest('[data-preset-avatar]');
      if (presetBtn) {
        state.authAvatarDraft = presetBtn.getAttribute('data-preset-avatar');
        renderAuthAvatarPicker();
        return;
      }

      const filterFieldBtn = target.closest('[data-filter-field]');
      if (filterFieldBtn) {
        state.filterField = filterFieldBtn.getAttribute('data-filter-field');
        renderTopicsView();
        return;
      }

      const filterStageBtn = target.closest('[data-filter-stage]');
      if (filterStageBtn) {
        state.filterStage = filterStageBtn.getAttribute('data-filter-stage');
        renderTopicsView();
        return;
      }

      const launchFieldBtn = target.closest('[data-launch-field]');
      if (launchFieldBtn) {
        state.launchField = launchFieldBtn.getAttribute('data-launch-field');
        const customInput = document.getElementById('inputCustomField');
        if (customInput) customInput.value = '';
        renderLaunchView();
        return;
      }

      const launchStageBtn = target.closest('[data-launch-stage]');
      if (launchStageBtn) {
        state.launchStage = launchStageBtn.getAttribute('data-launch-stage');
        renderLaunchView();
        return;
      }

      const removeDraftBtn = target.closest('[data-remove-draft]');
      if (removeDraftBtn) {
        const parts = removeDraftBtn.getAttribute('data-remove-draft').split(':');
        if (parts[0] === 'pdf') state.draftPdfs = state.draftPdfs.filter((f) => f.id !== parts[1]);
        if (parts[0] === 'code') state.draftCodes = state.draftCodes.filter((f) => f.id !== parts[1]);
        renderDraftAttachments();
        return;
      }

      const mineTabBtn = target.closest('[data-mine-tab]');
      if (mineTabBtn) {
        state.mineTab = mineTabBtn.getAttribute('data-mine-tab');
        renderMineView();
        return;
      }

      if (target.id === 'launchEditAuthBtn' || target.id === 'mineEditBtn') {
        openAuthModal();
        return;
      }

      if (target.id === 'copyGuideInMineBtn') {
        copyText(WEBSITE_GUIDE_TEXT, '已复制网站使用说明，可直接发至微信群');
        return;
      }

      const copyLatexBtn = target.closest('[data-copy-latex]');
      if (copyLatexBtn) {
        copyText(copyLatexBtn.getAttribute('data-copy-latex'), '在线 LaTeX 链接已复制');
        return;
      }

      const dlBtn = target.closest('[data-download-file]');
      if (dlBtn && state.activeDetailId) {
        const topic = state.topics.find((t) => t._id === state.activeDetailId);
        if (topic) {
          const parts = dlBtn.getAttribute('data-download-file').split(':');
          const arr = parts[0] === 'pdf' ? topic.pdfFiles : topic.codeFiles;
          const file = arr && arr[Number(parts[1])];
          if (file) downloadAttachment(file);
        }
        return;
      }

      const stageActionBtn = target.closest('[data-stage-action]');
      if (stageActionBtn && state.activeDetailId) {
        if (!state.user) {
          showToast('请先输入同门暗号并设置称呼');
          openAuthModal();
          return;
        }
        const action = stageActionBtn.getAttribute('data-stage-action');
        const stageKey = stageActionBtn.getAttribute('data-stage-key');
        try {
          const updated = await mutateTopic(state.activeDetailId, {
            action,
            stageKey,
            user: {
              openid: state.user.openid,
              nickname: state.user.nickname,
              avatarUrl: state.user.avatarUrl
            }
          });
          if (updated) {
            renderDetailModal(updated._id);
            renderTopicsView();
            renderMineView();
            if (action === 'join') showToast('已加入「' + getStageMeta(stageKey).shortLabel + '」成为共同研究者');
            if (action === 'leave') showToast('已退出该阶段共同研究');
            if (action === 'advance_stage') showToast('已切换当前阶段为「' + getStageMeta(stageKey).shortLabel + '」');
          }
        } catch (err) {
          showToast(err.message || '操作失败，请检查同门暗号或网络');
        }
        return;
      }

      const topicCard = target.closest('[data-open-topic]');
      if (topicCard) {
        renderDetailModal(topicCard.getAttribute('data-open-topic'));
      }
    });

    // Supplemental file uploads inside detail modal
    document.addEventListener('change', async (e) => {
      if (!state.activeDetailId) return;
      if (e.target.id === 'detailPdfUpload' || e.target.id === 'detailCodeUpload') {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const type = e.target.id === 'detailPdfUpload' ? 'pdf' : 'code';
        const att = await readFileAsAttachment(file, type);
        const updated = await mutateTopic(state.activeDetailId, {
          action: 'add_attachment',
          stageKey: 'idea_model',
          user: state.user,
          attachment: att
        });
        e.target.value = '';
        if (updated) {
          renderDetailModal(updated._id);
          renderTopicsView();
          showToast(type === 'pdf' ? 'PDF 资料已补充上传' : '代码文件已补充上传');
        }
      }
    });

    // ESC closes open modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal('authModal');
        closeModal('detailModal');
      }
    });

    window.addEventListener('hashchange', () => {
      const h = (window.location.hash || '#charter').replace('#', '');
      if (['charter', 'topics', 'launch', 'mine'].includes(h)) {
        switchView(h, true);
      }
    });
  }

  // Bootstrap
  loadLocalUser();
  bindEvents();
  renderHeaderAuth();
  fetchTopics();

  const initialHash = (window.location.hash || '#charter').replace('#', '');
  switchView(['charter', 'topics', 'launch', 'mine'].includes(initialHash) ? initialHash : 'charter', true);
})();
