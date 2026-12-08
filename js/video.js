/**
 * Video Editing Showcase (YouTube + Google Drive Auto-Preview & Full Modal Player)
 * Features:
 * - Google Drive "My Edits" showcase replacing outdated local video references
 * - Lazy-loaded silent autoplay + infinite loop previews managed via IntersectionObserver
 * - Automatic pause outside viewport & resume on re-entry (plus tab & visibility management)
 * - Zero black frames / layout shifts via underlying high-res thumbnail fallbacks
 * - Full video playback in <dialog> modal with controls, volume, fullscreen & codec fallback
 */

(function initVideoShowcase() {
  const longGrid = document.getElementById('long-videos-grid');
  const shortsGrid = document.getElementById('shorts-videos-grid');
  const driveBlock = document.getElementById('local-videos-block');
  const driveFilters = document.getElementById('drive-video-filters');
  const driveGrid = document.getElementById('local-videos-grid');

  const videoDialog = document.getElementById('video-dialog');
  const videoFrameContainer = document.getElementById('video-iframe-container');
  const videoTitleEl = document.getElementById('video-modal-title');
  const videoTypeBadge = document.getElementById('video-modal-type');
  const tabButtons = document.querySelectorAll('.video-tab-btn');
  const watchBtn = document.getElementById('video-watch-external-btn');
  const watchBtnLabel = document.getElementById('video-watch-external-label');
  const fileNote = document.getElementById('video-file-protocol-note');

  if (!window.PORTFOLIO_CONFIG || !window.PORTFOLIO_CONFIG.videos) return;

  const longVideos = window.PORTFOLIO_CONFIG.videos.long || [];
  const shortsVideos = window.PORTFOLIO_CONFIG.videos.shorts || [];
  const driveVideos = window.PORTFOLIO_CONFIG.videos.driveEdits || [];
  const driveCategories = window.PORTFOLIO_CONFIG.videos.driveCategories || [
    { id: 'all', label: 'All Drive Videos' }
  ];

  const isHttp = location.protocol.startsWith('http');
  const originParam = isHttp ? '&origin=' + encodeURIComponent(location.origin) : '';

  // Track preview controllers and currently visible cards
  const previewControllers = new Map();
  const visibleCards = new Set();
  const ytIframeById = new Map();
  let ytUidCounter = 0;

  function isModalOpen() {
    return Boolean(videoDialog && (videoDialog.open || videoDialog.hasAttribute('open')));
  }

  function isCardInHiddenTab(card) {
    const tabPanel = card.closest('.tab-content-panel');
    return Boolean(tabPanel && tabPanel.classList.contains('tab-hidden'));
  }

  function sendYouTubeCommand(iframe, func) {
    if (!iframe || !iframe.contentWindow) return;
    try {
      iframe.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func: func, args: [] }),
        '*'
      );
    } catch (_) {
      // Ignore cross-origin postMessage errors before load
    }
  }

  // Listen to YouTube postMessage state updates to reveal iframe only once actually playing
  window.addEventListener('message', (event) => {
    if (!event.origin || !event.origin.includes('youtube.com')) return;
    let payload;
    try {
      payload = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
    } catch (_) {
      return;
    }
    if (!payload || !payload.id) return;
    const entry = ytIframeById.get(String(payload.id));
    if (!entry) return;

    if (payload.event === 'infoDelivery' && payload.info && typeof payload.info.playerState === 'number') {
      // 1 = PLAYING, 2 = PAUSED
      if (payload.info.playerState === 1) {
        if (!visibleCards.has(entry.card) || isModalOpen() || document.hidden || isCardInHiddenTab(entry.card)) {
          sendYouTubeCommand(entry.iframe, 'pauseVideo');
          entry.wrap.classList.remove('is-playing');
          entry.card.dataset.previewState = 'paused';
        } else {
          entry.wrap.classList.add('is-playing');
          entry.card.dataset.previewState = 'playing';
        }
      } else if (payload.info.playerState === 2) {
        entry.wrap.classList.remove('is-playing');
        entry.card.dataset.previewState = 'paused';
      }
    } else if (payload.event === 'onError') {
      entry.hasError = true;
      entry.wrap.classList.remove('is-playing');
      entry.card.dataset.previewState = 'error';
    }
  });

  // IntersectionObserver for lazy-loading, autoplaying, pausing & resuming previews
  const previewObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const card = entry.target;
            const ctrl = previewControllers.get(card);
            if (!ctrl) return;

            if (entry.isIntersecting) {
              visibleCards.add(card);
              if (!isModalOpen() && !document.hidden && !isCardInHiddenTab(card)) {
                ctrl.play();
              }
            } else {
              visibleCards.delete(card);
              ctrl.pause();
            }
          });
        },
        { rootMargin: '80px 0px', threshold: 0.25 }
      )
    : null;

  function pauseAllPreviews() {
    previewControllers.forEach((ctrl) => ctrl.pause());
  }

  function resumeVisiblePreviews() {
    if (isModalOpen() || document.hidden) return;
    visibleCards.forEach((card) => {
      if (!isCardInHiddenTab(card)) {
        const ctrl = previewControllers.get(card);
        if (ctrl) ctrl.play();
      }
    });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      pauseAllPreviews();
    } else {
      resumeVisiblePreviews();
    }
  });

  // Tab switching (Long-form vs Shorts)
  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const targetTab = btn.dataset.tab;
      const longSection = document.getElementById('tab-content-long');
      const shortsSection = document.getElementById('tab-content-shorts');

      if (targetTab === 'long') {
        if (longSection) longSection.classList.remove('tab-hidden');
        if (shortsSection) shortsSection.classList.add('tab-hidden');
      } else {
        if (longSection) longSection.classList.add('tab-hidden');
        if (shortsSection) shortsSection.classList.remove('tab-hidden');
      }

      // Pause players in the hidden tab & resume visible players in the active tab
      previewControllers.forEach((ctrl, card) => {
        if (isCardInHiddenTab(card)) {
          ctrl.pause();
        } else if (visibleCards.has(card)) {
          ctrl.play();
        }
      });
    });
  });

  function registerYouTubePreview(card, wrap, videoId) {
    let iframe = null;
    let mounted = false;
    const uid = 'ytp-' + (++ytUidCounter);

    const ctrl = {
      play() {
        // Only load YouTube live preview over HTTP/HTTPS (file:// rejects embeds)
        if (!isHttp) return;
        const existing = ytIframeById.get(uid);
        if (existing && existing.hasError) return;

        if (!mounted) {
          mounted = true;
          iframe = document.createElement('iframe');
          iframe.className = 'video-preview-iframe';
          iframe.title = `${videoId} silent preview`;
          iframe.setAttribute('aria-hidden', 'true');
          iframe.setAttribute('tabindex', '-1');
          iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
          iframe.setAttribute('allow', 'autoplay; encrypted-media');
          iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}&playsinline=1&modestbranding=1&rel=0&disablekb=1&fs=0&iv_load_policy=3&enablejsapi=1${originParam}`;

          const record = { card, wrap, iframe, hasError: false };
          ytIframeById.set(uid, record);

          iframe.addEventListener('load', () => {
            try {
              iframe.contentWindow.postMessage(
                JSON.stringify({ event: 'listening', id: uid }),
                '*'
              );
            } catch (_) {}
          });

          const thumbImg = wrap.querySelector('.video-thumb-img');
          if (thumbImg && thumbImg.nextSibling) {
            wrap.insertBefore(iframe, thumbImg.nextSibling);
          } else {
            wrap.appendChild(iframe);
          }
        } else if (iframe) {
          sendYouTubeCommand(iframe, 'playVideo');
          card.dataset.previewState = 'playing';
        }
      },
      pause() {
        wrap.classList.remove('is-playing');
        card.dataset.previewState = 'paused';
        if (iframe) {
          sendYouTubeCommand(iframe, 'pauseVideo');
        }
      }
    };

    previewControllers.set(card, ctrl);
    if (previewObserver) previewObserver.observe(card);
  }

  function registerDrivePreview(card, wrap, videoEl, streamUrl) {
    let initialized = false;
    let codecFailed = false;

    videoEl.muted = true;
    videoEl.defaultMuted = true;
    videoEl.playsInline = true;
    videoEl.loop = true;
    videoEl.autoplay = true;

    videoEl.addEventListener('loadeddata', () => {
      if (videoEl.videoWidth > 0) {
        wrap.classList.add('is-playing');
      } else {
        // Unsupported video codec (e.g., HEVC without hardware decoder): fall back to crisp thumbnail
        codecFailed = true;
        wrap.classList.remove('is-playing');
      }
    });

    videoEl.addEventListener('playing', () => {
      if (videoEl.videoWidth > 0) {
        wrap.classList.add('is-playing');
      }
    });

    videoEl.addEventListener('error', () => {
      codecFailed = true;
      wrap.classList.remove('is-playing');
    });

    const ctrl = {
      play() {
        if (codecFailed) return;
        if (!initialized) {
          initialized = true;
          videoEl.preload = 'metadata';
          videoEl.src = streamUrl;
        }
        const playPromise = videoEl.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      },
      pause() {
        if (initialized && !videoEl.paused) {
          videoEl.pause();
        }
      }
    };

    previewControllers.set(card, ctrl);
    if (previewObserver) {
      previewObserver.observe(card);
    } else {
      ctrl.play();
    }
  }

  // 1. Render Long-Form YouTube Videos (16:9)
  if (longGrid) {
    longGrid.innerHTML = '';
    longVideos.forEach((vid, index) => {
      const card = document.createElement('article');
      card.className = 'video-card long-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Play ${vid.title}`);

      card.innerHTML = `
        <div class="video-thumbnail-wrap aspect-16-9">
          <img
            src="https://img.youtube.com/vi/${vid.id}/hqdefault.jpg"
            alt="${vid.title} - Video Edit by Ajit Kumar Singh"
            loading="lazy"
            decoding="async"
            class="video-thumb-img"
          />
          <div class="video-overlay-gradient"></div>
          
          <div class="play-button-facade" aria-hidden="true">
            <div class="play-ripple"></div>
            <div class="play-icon-triangle">
              <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              </svg>
            </div>
          </div>

          <div class="video-badge-top">
            <span class="badge-pill cyan-badge">${vid.category || 'Video Edit'}</span>
            <span class="badge-time">16:9 HD</span>
          </div>
        </div>

        <div class="video-meta">
          <h4 class="video-title">${vid.title}</h4>
          <p class="video-subtitle">Project #${String(index + 1).padStart(2, '0')} • YouTube Showcase</p>
        </div>
      `;

      const wrap = card.querySelector('.video-thumbnail-wrap');
      registerYouTubePreview(card, wrap, vid.id);

      card.addEventListener('click', () => openYouTubeModal(vid.id, vid.title, '16-9'));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openYouTubeModal(vid.id, vid.title, '16-9');
        }
      });

      longGrid.appendChild(card);
    });
  }

  // 2. Render YouTube Shorts (9:16)
  if (shortsGrid) {
    shortsGrid.innerHTML = '';
    shortsVideos.forEach((vid, index) => {
      const card = document.createElement('article');
      card.className = 'video-card short-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Play Short: ${vid.title}`);

      card.innerHTML = `
        <div class="video-thumbnail-wrap aspect-9-16">
          <img
            src="https://img.youtube.com/vi/${vid.id}/hqdefault.jpg"
            alt="${vid.title} - YouTube Short Edit by Ajit Kumar Singh"
            loading="lazy"
            decoding="async"
            class="video-thumb-img"
          />
          <div class="video-overlay-gradient"></div>

          <div class="reel-watermark">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="23 7 16 12 23 17 23 7"></polygon>
              <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
            </svg>
            <span>SHORT</span>
          </div>

          <div class="play-button-facade mini" aria-hidden="true">
            <div class="play-ripple"></div>
            <div class="play-icon-triangle">
              <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              </svg>
            </div>
          </div>

          <div class="short-number">#${String(index + 1).padStart(2, '0')}</div>
        </div>

        <div class="video-meta short-meta">
          <h4 class="video-title">${vid.title}</h4>
          <span class="short-tag">9:16 Reel</span>
        </div>
      `;

      const wrap = card.querySelector('.video-thumbnail-wrap');
      registerYouTubePreview(card, wrap, vid.id);

      card.addEventListener('click', () => openYouTubeModal(vid.id, vid.title, '9-16'));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openYouTubeModal(vid.id, vid.title, '9-16');
        }
      });

      shortsGrid.appendChild(card);
    });
  }

  // 3. Render Google Drive Videos ("My Edits & AI Video Ads" Block)
  let activeDriveFilter = 'all';

  function renderDriveCards(filterGroup) {
    if (!driveGrid) return;

    // Clean up any existing observers/controllers for Drive cards before re-rendering
    driveGrid.querySelectorAll('.drive-video-card').forEach((oldCard) => {
      const ctrl = previewControllers.get(oldCard);
      if (ctrl) ctrl.pause();
      if (previewObserver) previewObserver.unobserve(oldCard);
      previewControllers.delete(oldCard);
      visibleCards.delete(oldCard);
    });

    const filtered = filterGroup === 'all'
      ? driveVideos
      : driveVideos.filter((v) => v.group === filterGroup);

    driveGrid.innerHTML = '';

    filtered.forEach((vid, index) => {
      const isVertical = vid.v === 1;
      const card = document.createElement('article');
      card.className = 'video-card long-card drive-video-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Play ${vid.title}`);

      card.innerHTML = `
        <div class="video-thumbnail-wrap aspect-16-9 ${isVertical ? 'has-vertical' : ''}">
          <img
            src="${vid.thumbnailUrl || `assets/video-thumbs/${vid.id}.jpg`}"
            alt="${vid.title} - Video Edit by Ajit Kumar Singh"
            decoding="async"
            referrerpolicy="no-referrer"
            class="video-thumb-img ${isVertical ? 'vertical-preview' : ''}"
          />
          <div class="video-overlay-gradient"></div>

          <div class="play-button-facade" aria-hidden="true">
            <div class="play-ripple"></div>
            <div class="play-icon-triangle">
              <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              </svg>
            </div>
          </div>

          <div class="video-badge-top">
            <span class="badge-pill cyan-badge">${vid.category || (isVertical ? '9:16 Reel' : 'Video Edit')}</span>
            <span class="badge-time">${isVertical ? '9:16' : 'HD'}</span>
          </div>
        </div>

        <div class="video-meta">
          <h4 class="video-title">${vid.title}</h4>
          <p class="video-subtitle">${vid.fileName || 'Featured Edit'} • #${String(index + 1).padStart(2, '0')}</p>
        </div>
      `;

      const wrap = card.querySelector('.video-thumbnail-wrap');
      const thumbImg = card.querySelector('.video-thumb-img');

      if (thumbImg) {
        let triedFallback = false;
        thumbImg.addEventListener('error', () => {
          if (!triedFallback && vid.fallbackThumbnailUrl && thumbImg.src !== vid.fallbackThumbnailUrl) {
            triedFallback = true;
            thumbImg.src = vid.fallbackThumbnailUrl;
          } else {
            thumbImg.style.display = 'none';
          }
        });
      }

      // Only mount HTML5 <video> preview when a direct CORS-enabled CDN/Cloudinary URL is provided
      if (vid.previewVideoUrl) {
        const thumbVideo = document.createElement('video');
        thumbVideo.muted = true;
        thumbVideo.playsInline = true;
        thumbVideo.loop = true;
        thumbVideo.autoplay = true;
        thumbVideo.preload = 'none';
        thumbVideo.crossOrigin = 'anonymous';
        thumbVideo.setAttribute('aria-hidden', 'true');
        thumbVideo.className = `video-thumb-video ${isVertical ? 'vertical-preview' : ''}`;
        wrap.insertBefore(thumbVideo, wrap.querySelector('.video-overlay-gradient'));
        registerDrivePreview(card, wrap, thumbVideo, vid.previewVideoUrl);
      }

      card.addEventListener('click', () => openDriveVideoModal(vid));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDriveVideoModal(vid);
        }
      });

      driveGrid.appendChild(card);
    });
  }

  function renderDriveFilterButtons() {
    if (!driveFilters) return;
    driveFilters.innerHTML = '';

    driveCategories.forEach((cat) => {
      const count = cat.id === 'all'
        ? driveVideos.length
        : driveVideos.filter((v) => v.group === cat.id).length;

      if (cat.id !== 'all' && count === 0) return;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `video-tab-btn drive-filter-btn ${cat.id === activeDriveFilter ? 'active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(cat.id === activeDriveFilter));
      btn.dataset.group = cat.id;
      btn.innerHTML = `<span>${cat.label} (${count})</span>`;

      btn.addEventListener('click', () => {
        if (activeDriveFilter === cat.id) return;
        activeDriveFilter = cat.id;
        driveFilters.querySelectorAll('.drive-filter-btn').forEach((b) => {
          const isActive = b.dataset.group === activeDriveFilter;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-selected', String(isActive));
        });
        renderDriveCards(activeDriveFilter);
      });

      driveFilters.appendChild(btn);
    });
  }

  if (driveBlock && driveGrid) {
    if (!driveVideos || driveVideos.length === 0) {
      driveBlock.style.display = 'none';
    } else {
      driveBlock.style.display = 'block';
      renderDriveFilterButtons();
      renderDriveCards(activeDriveFilter);
    }
  }

  // Video Modal Management
  let activeFocusBeforeModal = null;

  function showModalDialog() {
    pauseAllPreviews();
    if (typeof videoDialog.showModal === 'function') {
      videoDialog.showModal();
    } else {
      videoDialog.setAttribute('open', '');
    }
    document.body.classList.add('video-modal-open');

    const closeBtn = videoDialog.querySelector('.video-modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function openYouTubeModal(videoId, title, ratio) {
    if (!videoDialog || !videoFrameContainer) return;
    activeFocusBeforeModal = document.activeElement;

    videoFrameContainer.className = `video-player-container ratio-${ratio}`;
    if (videoTitleEl) videoTitleEl.textContent = title;
    if (videoTypeBadge) videoTypeBadge.textContent = ratio === '16-9' ? '16:9 Long Video' : '9:16 Short Reel';

    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1&modestbranding=1${originParam}`;
    iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    iframe.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen');
    iframe.allowFullscreen = true;
    iframe.className = 'video-iframe';
    iframe.title = title;

    videoFrameContainer.innerHTML = '';
    videoFrameContainer.appendChild(iframe);

    if (watchBtn) {
      watchBtn.style.display = 'inline-flex';
      watchBtn.href = ratio === '9-16'
        ? `https://www.youtube.com/shorts/${videoId}`
        : `https://www.youtube.com/watch?v=${videoId}`;
      const iconSvg = watchBtn.querySelector('svg');
      if (iconSvg) iconSvg.style.display = '';
    }
    if (watchBtnLabel) watchBtnLabel.textContent = 'Watch on YouTube ↗';

    if (fileNote) {
      fileNote.style.display = location.protocol === 'file:' ? 'block' : 'none';
    }

    showModalDialog();
  }

  function mountDriveIframeFallback(vid) {
    if (!videoFrameContainer) return;
    const iframe = document.createElement('iframe');
    iframe.src = `${vid.embedUrl}?autoplay=1`;
    iframe.title = vid.title;
    iframe.setAttribute('allow', 'autoplay; fullscreen');
    iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    iframe.allowFullscreen = true;
    iframe.className = 'video-iframe';

    videoFrameContainer.innerHTML = '';
    videoFrameContainer.appendChild(iframe);
  }

  function openDriveVideoModal(vid) {
    if (!videoDialog || !videoFrameContainer) return;
    activeFocusBeforeModal = document.activeElement;

    const isVertical = vid.v === 1;
    videoFrameContainer.className = `video-player-container ${isVertical ? 'ratio-9-16' : 'ratio-16-9'}`;

    if (videoTitleEl) videoTitleEl.textContent = vid.title;
    if (videoTypeBadge) videoTypeBadge.textContent = isVertical ? '9:16 Motion Reel' : 'Full Video Edit';

    if (vid.previewVideoUrl) {
      const video = document.createElement('video');
      video.src = vid.previewVideoUrl;
      video.poster = vid.thumbnailUrl;
      video.crossOrigin = 'anonymous';
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.currentTime = 0;
      video.className = 'video-local-player';

      let swappedToIframe = false;
      video.addEventListener('loadedmetadata', () => {
        if (!swappedToIframe && video.videoWidth === 0) {
          swappedToIframe = true;
          mountDriveIframeFallback(vid);
        }
      });
      video.addEventListener('error', () => {
        if (!swappedToIframe) {
          swappedToIframe = true;
          mountDriveIframeFallback(vid);
        }
      });

      videoFrameContainer.innerHTML = '';
      videoFrameContainer.appendChild(video);
    } else {
      mountDriveIframeFallback(vid);
    }

    if (watchBtn) {
      watchBtn.style.display = 'inline-flex';
      watchBtn.href = vid.viewUrl;
      const iconSvg = watchBtn.querySelector('svg');
      if (iconSvg) iconSvg.style.display = 'none';
    }
    if (watchBtnLabel) watchBtnLabel.textContent = 'Open in Google Drive ↗';
    if (fileNote) fileNote.style.display = 'none';

    showModalDialog();
  }

  function closeVideoModal() {
    if (!videoDialog) return;

    const activeVideo = videoFrameContainer.querySelector('video');
    if (activeVideo) {
      activeVideo.pause();
      activeVideo.removeAttribute('src');
      activeVideo.load();
    }

    if (videoFrameContainer) videoFrameContainer.innerHTML = '';

    if (typeof videoDialog.close === 'function') {
      videoDialog.close();
    } else {
      videoDialog.removeAttribute('open');
    }
    document.body.classList.remove('video-modal-open');

    if (activeFocusBeforeModal) activeFocusBeforeModal.focus();

    // Resume only previews currently visible in the viewport
    setTimeout(resumeVisiblePreviews, 80);
  }

  if (videoDialog) {
    const closeBtn = videoDialog.querySelector('.video-modal-close');
    if (closeBtn) closeBtn.addEventListener('click', closeVideoModal);

    // Backdrop click close
    videoDialog.addEventListener('click', (e) => {
      const rect = videoDialog.getBoundingClientRect();
      const isInside = (
        rect.top <= e.clientY &&
        e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX &&
        e.clientX <= rect.left + rect.width
      );
      if (!isInside || e.target === videoDialog) {
        closeVideoModal();
      }
    });

    // Escape key close (handles native <dialog> cancel event too)
    videoDialog.addEventListener('cancel', (e) => {
      e.preventDefault();
      closeVideoModal();
    });

    window.addEventListener('keydown', (e) => {
      if (isModalOpen() && e.key === 'Escape') {
        e.preventDefault();
        closeVideoModal();
      }
    });
  }
})();
