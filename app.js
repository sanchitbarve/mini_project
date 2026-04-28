(() => {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  function initSidebarToggle() {
    const sidebar = $('#sidebar');
    const toggles = $$('[data-sidebar-toggle]');
    if (!sidebar || toggles.length === 0) return;

    const closeSidebar = () => {
      sidebar.classList.remove('open');
      document.body.classList.remove('sidebar-open');
    };

    toggles.forEach((toggle) => {
      toggle.addEventListener('click', () => {
        const isOpen = sidebar.classList.toggle('open');
        document.body.classList.toggle('sidebar-open', isOpen);
      });
    });

    document.addEventListener('click', (event) => {
      if (!sidebar.classList.contains('open')) return;
      if (sidebar.contains(event.target) || event.target.closest('[data-sidebar-toggle]')) return;
      closeSidebar();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeSidebar();
    });
  }

  function initAccordion() {
    $$('.accordion-toggle').forEach((button) => {
      button.addEventListener('click', () => {
        const item = button.closest('.accordion-item');
        if (!item) return;
        item.classList.toggle('open');
      });
    });
  }

  function initTabs() {
    $$('.tabs').forEach((tabsRoot) => {
      const buttons = $$('.tab-button', tabsRoot);
      const panels = $$('.tab-panel', tabsRoot);

      buttons.forEach((button) => {
        button.addEventListener('click', () => {
          const targetId = button.dataset.tab;
          const targetPanel = targetId ? $(`#${targetId}`, tabsRoot) : null;
          if (!targetPanel) return;

          buttons.forEach((btn) => btn.classList.remove('active'));
          panels.forEach((panel) => panel.classList.remove('active'));

          button.classList.add('active');
          targetPanel.classList.add('active');
        });
      });
    });
  }

  function initProgressAnimation() {
    const bars = $$('.progress-fill[data-progress]');
    if (bars.length === 0) return;

    const paintBar = (bar) => {
      const value = Number(bar.dataset.progress || 0);
      const safeValue = Math.max(0, Math.min(100, value));
      requestAnimationFrame(() => {
        bar.style.width = `${safeValue}%`;
      });
    };

    if (!('IntersectionObserver' in window)) {
      bars.forEach(paintBar);
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          paintBar(entry.target);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.3 }
    );

    bars.forEach((bar) => observer.observe(bar));
  }

  function initFocusMode() {
    const isLearningPage = document.body.classList.contains('video-learning-page');
    const toggle = $('[data-focus-toggle]');
    if (!isLearningPage || !toggle) return;

    const setLabel = () => {
      const enabled = document.body.classList.contains('focus-enabled');
      toggle.textContent = enabled ? 'Exit Focus Mode' : 'Focus Mode';
    };

    toggle.addEventListener('click', () => {
      document.body.classList.toggle('focus-enabled');
      setLabel();
    });

    setLabel();
  }

  function initDarkThemeToggle() {
    const button = $('[data-dark-toggle]');
    if (!button) return;

    const setLabel = () => {
      const dark = document.body.classList.contains('dark-theme');
      button.textContent = dark ? 'Light Theme' : 'Dark Theme';
    };

    button.addEventListener('click', () => {
      document.body.classList.toggle('dark-theme');
      setLabel();
    });

    setLabel();
  }

  function initModalSystem() {
    // Opens targeted modal containers from any button with data-modal-open.
    $$('[data-modal-open]').forEach((button) => {
      button.addEventListener('click', () => {
        const targetId = button.getAttribute('data-modal-open');
        if (!targetId) return;
        const modal = document.getElementById(targetId);
        if (!modal) return;
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
      });
    });

    // Closes on close button click, overlay click, or Escape key.
    const closeModal = (modal) => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    };

    $$('.modal').forEach((modal) => {
      $$('[data-modal-close]', modal).forEach((closeBtn) => {
        closeBtn.addEventListener('click', () => closeModal(modal));
      });

      modal.addEventListener('click', (event) => {
        if (event.target === modal) closeModal(modal);
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      $$('.modal.open').forEach(closeModal);
    });
  }

  function drawAxis(ctx, width, height) {
    ctx.strokeStyle = '#d8e3ef';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(40, 10);
    ctx.lineTo(40, height - 30);
    ctx.lineTo(width - 20, height - 30);
    ctx.stroke();
  }

  function drawLineChart(ctx, width, height, values, labels) {
    drawAxis(ctx, width, height);

    const max = Math.max(...values, 1);
    const min = 0;
    const chartWidth = width - 70;
    const chartHeight = height - 50;
    const stepX = values.length > 1 ? chartWidth / (values.length - 1) : chartWidth;

    ctx.strokeStyle = '#2e86de';
    ctx.lineWidth = 3;
    ctx.beginPath();

    values.forEach((value, index) => {
      const x = 40 + stepX * index;
      const y = 10 + chartHeight - ((value - min) / (max - min || 1)) * chartHeight;
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    ctx.fillStyle = '#1f2933';
    ctx.font = '12px Inter, sans-serif';
    labels.forEach((label, index) => {
      const x = 40 + stepX * index;
      ctx.fillText(label, x - 12, height - 10);
    });
  }

  function drawBarChart(ctx, width, height, values, labels) {
    drawAxis(ctx, width, height);

    const max = Math.max(...values, 1);
    const chartWidth = width - 80;
    const chartHeight = height - 55;
    const barGap = 12;
    const barWidth = (chartWidth - barGap * (values.length - 1)) / values.length;

    values.forEach((value, index) => {
      const normalized = value / max;
      const barHeight = normalized * chartHeight;
      const x = 45 + index * (barWidth + barGap);
      const y = height - 30 - barHeight;

      ctx.fillStyle = '#1e4d7b';
      ctx.fillRect(x, y, barWidth, barHeight);

      ctx.fillStyle = '#1f2933';
      ctx.font = '12px Inter, sans-serif';
      ctx.fillText(labels[index] || '', x, height - 10);
    });
  }

  function initCharts() {
    const chartCanvases = $$('canvas[data-chart]');
    if (chartCanvases.length === 0) return;

    chartCanvases.forEach((canvas) => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const values = (canvas.dataset.values || '')
        .split(',')
        .map((v) => Number(v.trim()))
        .filter((v) => Number.isFinite(v));
      const labels = (canvas.dataset.labels || '').split(',').map((v) => v.trim());

      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      if (canvas.dataset.chart === 'bar') {
        drawBarChart(ctx, width, height, values, labels);
      } else {
        drawLineChart(ctx, width, height, values, labels);
      }
    });
  }

  function initCourseDynamicFilter() {
    const semSelect = $('#semester-select');
    const subSelect = $('#subject-select');
    const modSelect = $('#module-select');
    const subWrap = $('#subject-filter-wrap');
    const modWrap = $('#module-filter-wrap');
    const container = $('#course-container');

    if (!semSelect || !subSelect || !container) return;

    const { SEMESTER_SUBJECTS, COURSE_VIDEOS, COURSE_MODULES } = window.COURSE_DATA || { SEMESTER_SUBJECTS: {}, COURSE_VIDEOS: {}, COURSE_MODULES: {} };

    const renderCourses = (semester, subject = 'all', module = 'all') => {
      container.innerHTML = '';
      const subjectsToRender = subject === 'all' ? SEMESTER_SUBJECTS[semester] : [subject];

      if (!subjectsToRender || subjectsToRender.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>No courses found for this selection.</p></div>';
        return;
      }

      subjectsToRender.forEach(sub => {
        const modulesForSub = COURSE_MODULES[sub] || [];
        const finalModules = (module === 'all' || sub !== subject) ? modulesForSub : [module];

        if (finalModules.length > 0 && sub === subject) {
          finalModules.forEach(mod => {
            const card = document.createElement('article');
            card.className = 'card course-card animate-in';
            card.innerHTML = `
              <div class="course-thumb">${sub.substring(0, 4)}</div>
              <h3>${mod}</h3>
              <p>Module • ${sub} Course</p>
              <p class="meta">Semester ${semester} • Active Learning</p>
              <div class="progress-track"><div class="progress-fill" style="width: 0%" data-progress="${Math.floor(Math.random() * 40)}"></div></div>
              <a class="btn btn-primary" href="learn.html" data-course-name="${mod}">Start Module</a>
            `;
            container.appendChild(card);
          });
        } else {
          const courseTitle = `${sub} Mastery`;
          const card = document.createElement('article');
          card.className = 'card course-card animate-in';
          card.innerHTML = `
            <div class="course-thumb">${sub.substring(0, 4)}</div>
            <h3>${courseTitle}</h3>
            <p>By Expert Instructor</p>
            <p class="meta">Semester ${semester} • Comprehensive Module</p>
            <div class="progress-track"><div class="progress-fill" style="width: 0%" data-progress="${Math.floor(Math.random() * 40)}"></div></div>
            <a class="btn btn-primary" href="course-detail.html" data-course-name="${courseTitle}">Continue Learning</a>
          `;
          container.appendChild(card);
        }
      });

      initProgressAnimation();
    };

    semSelect.addEventListener('change', () => {
      const sem = semSelect.value;
      const subjects = SEMESTER_SUBJECTS[sem] || [];

      subSelect.innerHTML = '<option value="all">All Subjects</option>';
      subjects.forEach(sub => {
        const opt = document.createElement('option');
        opt.value = sub;
        opt.textContent = sub;
        subSelect.appendChild(opt);
      });

      subWrap.style.display = 'block';
      subWrap.classList.remove('hidden');
      modWrap.style.display = 'none';
      modWrap.classList.add('hidden');
      
      subSelect.value = 'all';
      renderCourses(sem);
    });

    subSelect.addEventListener('change', () => {
      const sem = semSelect.value;
      const sub = subSelect.value;
      const modules = COURSE_MODULES[sub] || [];

      if (modules.length > 0 && sub !== 'all') {
        modSelect.innerHTML = '<option value="all">All Modules</option>';
        modules.forEach(mod => {
          const opt = document.createElement('option');
          opt.value = mod;
          opt.textContent = mod;
          modSelect.appendChild(opt);
        });
        modWrap.style.display = 'block';
        modWrap.classList.remove('hidden');
      } else {
        modWrap.style.display = 'none';
        modWrap.classList.add('hidden');
      }

      modSelect.value = 'all';
      renderCourses(sem, sub);
    });

    if (modSelect) {
      modSelect.addEventListener('change', () => {
        renderCourses(semSelect.value, subSelect.value, modSelect.value);
      });
    }
  }

  function initGlobalCourseLinks() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[data-course-name]');
      if (link) {
        const courseName = link.getAttribute('data-course-name');
        if (courseName) localStorage.setItem('sh_course_v2', courseName);
      }
    });
  }

  function initAssessment() {
    const container = $('#assessment-container');
    if (!container) return;

    const quizForm = $('#quiz-form');
    const submitBtn = $('#submit-quiz-btn');
    const questionText = $('#question-text');
    const indexLabel = $('#question-index-label');
    const progressBar = $('#assessment-progress-bar');
    const finalScoreSpan = $('#final-score');
    const resultSummary = $('#result-summary');
    const resultModal = $('#resultModal');

    const activeModule = localStorage.getItem('sh_course_v2') || "Module 1: Introduction and Regular Languages";
    const { QUIZ_DATA } = window.COURSE_DATA || { QUIZ_DATA: {} };
    const questions = QUIZ_DATA[activeModule] || QUIZ_DATA["Module 1: Introduction and Regular Languages"] || [];

    if (questions.length === 0) {
      questionText.textContent = "No questions available for this module yet.";
      submitBtn.style.display = 'none';
      return;
    }

    // Update Header
    const pageHeader = $('.app-header h1');
    if (pageHeader) pageHeader.textContent = `Quiz: ${activeModule}`;

    // For simplicity, we show all questions in the form for now
    quizForm.innerHTML = '';
    questions.forEach((q, qIndex) => {
      const qDiv = document.createElement('div');
      qDiv.className = 'quiz-question-block section-gap-top';
      qDiv.innerHTML = `
        <p><strong>${qIndex + 1}. ${q.question}</strong></p>
        <div class="mcq-options">
          ${q.options.map((opt, oIndex) => `
            <label class="mcq-option">
              <input type="radio" name="q${qIndex}" value="${oIndex}"> ${opt}
            </label>
          `).join('')}
        </div>
      `;
      quizForm.appendChild(qDiv);
    });

    indexLabel.textContent = `Total Questions: ${questions.length}`;
    if (progressBar) progressBar.style.width = '100%';

    submitBtn.addEventListener('click', () => {
      let score = 0;
      let missed = [];

      questions.forEach((q, qIndex) => {
        const selected = quizForm.querySelector(`input[name="q${qIndex}"]:checked`);
        if (selected && parseInt(selected.value) === q.answer) {
          score++;
        } else {
          missed.push(qIndex + 1);
        }
      });

      finalScoreSpan.textContent = `${score} / ${questions.length}`;
      if (resultSummary) {
        resultSummary.innerHTML = missed.length === 0 
          ? '<p class="success-text">Perfect Score! You have mastered this module.</p>'
          : `<p>You missed questions: ${missed.join(', ')}. Keep practicing!</p>`;
      }

      // Save results persistently
      const prevResults = JSON.parse(localStorage.getItem('sh_assessment_results') || '{}');
      prevResults[activeModule] = { score, total: questions.length, date: new Date().toISOString() };
      localStorage.setItem('sh_assessment_results', JSON.stringify(prevResults));

      if (resultModal) {
        resultModal.classList.add('open');
        resultModal.setAttribute('aria-hidden', 'false');
      }
    });
  }

  function initCourseDetail() {
    const titleEl = $('#module-title');
    if (!titleEl) return;

    const activeMod = localStorage.getItem('sh_course_v2') || "Module 1: Introduction and Regular Languages";
    const { MODULE_DETAILS } = window.COURSE_DATA || { MODULE_DETAILS: {} };
    const details = MODULE_DETAILS[activeMod] || MODULE_DETAILS["Module 1: Introduction and Regular Languages"];

    titleEl.textContent = activeMod;
    const descEl = $('#module-desc');
    const instEl = $('#module-instructor');
    const durEl = $('#module-duration');
    const lvlEl = $('#module-level');
    const objList = $('#module-objectives-list');
    const previewArea = $('.course-detail-top .preview-thumb');

    if (descEl) descEl.textContent = details.description;
    if (instEl) instEl.textContent = details.instructor;
    if (durEl) durEl.textContent = details.duration;
    if (lvlEl) lvlEl.textContent = details.level;

    // Handle Video Preview
    const { COURSE_VIDEOS } = window.COURSE_DATA || { COURSE_VIDEOS: {} };
    const videoUrl = COURSE_VIDEOS[activeMod];
    if (videoUrl && previewArea) {
      previewArea.innerHTML = `<iframe src="${videoUrl}" frameborder="0" allowfullscreen></iframe>`;
    }

    // Ensure the "Start Learning" button carries the course name so it persists in localStorage
    const startLearningBtn = $('.course-detail-top .btn-primary');
    if (startLearningBtn) {
      startLearningBtn.setAttribute('data-course-name', activeMod);
    }

    if (objList) {
      objList.innerHTML = '';
      details.objectives.forEach(obj => {
        const li = document.createElement('li');
        li.textContent = obj;
        objList.appendChild(li);
      });
    }
  }

  function initLearningPage() {
    const modNameEl = $('#learn-module-name');
    if (!modNameEl) return;

    const activeMod = localStorage.getItem('sh_course_v2') || "Module 1: Introduction and Regular Languages";
    const { MODULE_DETAILS } = window.COURSE_DATA || { MODULE_DETAILS: {} };
    const details = MODULE_DETAILS[activeMod];

    modNameEl.textContent = activeMod;
    const lessonTitle = $('#learn-lesson-title');
    if (lessonTitle) lessonTitle.textContent = `Unit 1: ${activeMod.split(':')[1].trim()}`;

    // Handle Learning Video Dock
    const { COURSE_VIDEOS } = window.COURSE_DATA || { COURSE_VIDEOS: {} };
    const videoUrl = COURSE_VIDEOS[activeMod];
    const videoPanel = $('.video-panel .video-player');
    if (videoUrl && videoPanel) {
      const watchUrl = videoUrl.replace('youtube-nocookie.com', 'youtube.com').replace('/embed/', '/watch?v=');
      videoPanel.innerHTML = `
        <iframe src="${videoUrl}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        <div class="video-fallback card section-gap-top" style="text-align:center; padding: 1rem;">
          <p>Experiencing player issues?</p>
          <a href="${watchUrl}" target="_blank" class="btn btn-outline btn-sm">Watch directly on YouTube</a>
        </div>
      `;
    }

    // Ensure the "Go to Assessment" button carries the course name so it persists in localStorage
    const assessmentBtn = $('.learning-actions a[href="assessment.html"]');
    if (assessmentBtn) {
      assessmentBtn.setAttribute('data-course-name', activeMod);
    }

    const sidebarList = $('#lesson-sidebar-list');
    if (sidebarList && details) {
      sidebarList.innerHTML = '';
      const baseLessons = [
        "Core Concepts Overview",
        "Mathematical Framework",
        "Practice Examples",
        "Advanced Scenarios",
        "Summary & Review"
      ];
      
      baseLessons.forEach((name, i) => {
        const li = document.createElement('li');
        li.textContent = `${i + 1}. ${name}`;
        if (i === 0) li.className = 'active';
        sidebarList.appendChild(li);
      });
    }

    const notesList = $('#lesson-notes-list');
    if (notesList) {
      notesList.innerHTML = `
        <li>Key definition of ${activeMod.split(':')[1].trim()}.</li>
        <li>Reviewing theoretical foundations.</li>
        <li>Preparing for modulo assessment.</li>
      `;
    }

    const progressBar = $('#learn-progress-bar');
    const progressPercent = $('#learn-progress-percent');
    if (progressBar && progressPercent) {
      const val = Math.floor(Math.random() * 30) + 10;
      progressBar.style.width = val + '%';
      progressPercent.textContent = val;
    }
  }

  function initProgressPage() {
    const tableBody = $('#module-progress-body');
    if (!tableBody) return;

    const results = JSON.parse(localStorage.getItem('sh_assessment_results') || '{}');
    const { COURSE_MODULES } = window.COURSE_DATA || { COURSE_MODULES: { "Automata": [] } };
    const automataModules = COURSE_MODULES["Automata"];

    tableBody.innerHTML = '';
    let totalScore = 0;
    let modulesPassed = 0;
    let modulesAttempted = 0;

    automataModules.forEach(mod => {
      const res = results[mod];
      const row = document.createElement('tr');
      
      let scoreText = "Not Started";
      let statusText = '<span class="badge" style="background:#6c757d;color:#fff;">Pending</span>';
      let dateText = "-";

      if (res) {
        modulesAttempted++;
        scoreText = `${res.score} / ${res.total}`;
        totalScore += (res.score / res.total);
        if (res.score === res.total) {
           modulesPassed++;
           statusText = '<span class="badge" style="background:#28a745;color:#fff;">Mastery</span>';
        } else if (res.score >= (res.total / 2)) {
           statusText = '<span class="badge" style="background:#ffc107;color:#212529;">Good</span>';
        } else {
           statusText = '<span class="badge" style="background:#dc3545;color:#fff;">Retry</span>';
        }
        dateText = new Date(res.date).toLocaleDateString();
      }

      row.innerHTML = `
        <td>${mod}</td>
        <td>${scoreText}</td>
        <td>${statusText}</td>
        <td>${dateText}</td>
      `;
      tableBody.appendChild(row);
    });

    // Update Stats
    const completionEl = $('#stat-completion');
    const startedEl = $('#stat-started');
    const masteryEl = $('#stat-mastery');
    const avgEl = $('#stat-avg');

    if (completionEl) completionEl.textContent = `${Math.round((modulesAttempted / 6) * 100)}%`;
    if (startedEl) startedEl.textContent = modulesAttempted;
    if (masteryEl) masteryEl.textContent = `${modulesPassed} / 6`;
    if (avgEl) avgEl.textContent = modulesAttempted > 0 ? `${Math.round((totalScore / modulesAttempted) * 100)}%` : '0%';
  }

  function initAuth() {
    const loginForm = $('#login-form');
    const registerForm = $('#register-form');

    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = $('#email').value;
        localStorage.setItem('sh_user', JSON.stringify({ name: email.split('@')[0], email }));
        window.location.href = 'dashboard.html';
      });
    }

    if (registerForm) {
      registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = $('#full-name').value;
        const email = $('#reg-email').value;
        localStorage.setItem('sh_user', JSON.stringify({ name, email }));
        window.location.href = 'dashboard.html';
      });
    }
  }

  function initProfile() {
    const userData = JSON.parse(localStorage.getItem('sh_user'));
    if (!userData) return;

    const welcomeName = $('#welcome-name');
    if (welcomeName) {
      welcomeName.textContent = `Welcome Back, ${userData.name}`;
    }

    const profileNameInput = $('#profile-name');
    const profileEmailInput = $('#profile-email');
    if (profileNameInput) profileNameInput.value = userData.name;
    if (profileEmailInput) profileEmailInput.value = userData.email;
  }

  function initDashboardStats() {
    const modulesText = $('#modules-completed-text');
    const progressBar = $('#overall-progress-bar');
    const overallText = $('#overall-progress-text');
    
    if (!modulesText || !progressBar) return;

    const results = JSON.parse(localStorage.getItem('sh_assessment_results') || '{}');
    const { COURSE_MODULES } = window.COURSE_DATA || { COURSE_MODULES: { "Automata": [] } };
    const automataModules = COURSE_MODULES["Automata"] || [];
    const totalCount = automataModules.length || 6;

    let modulesAttempted = 0;
    automataModules.forEach(mod => {
      if (results[mod]) modulesAttempted++;
    });

    const completionRate = Math.round((modulesAttempted / totalCount) * 100);
    
    modulesText.textContent = `${modulesAttempted} of ${totalCount} modules completed`;
    progressBar.setAttribute('data-progress', completionRate);
    if (overallText) overallText.textContent = `${completionRate}% complete`;
    
    // Re-trigger the animation function if it's there
    if (typeof initProgressAnimation === 'function') initProgressAnimation();
  }

  function init() {
    initAuth();
    initProfile();
    initDashboardStats();
    initSidebarToggle();
    initAccordion();
    initTabs();
    initProgressAnimation();
    initFocusMode();
    initDarkThemeToggle();
    initModalSystem();
    initCharts();
    initCourseDynamicFilter();
    initGlobalCourseLinks();
    initAssessment();
    initCourseDetail();
    initLearningPage();
    initProgressPage();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
