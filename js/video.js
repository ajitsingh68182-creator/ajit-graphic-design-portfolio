/**
 * Video Editing Showcase (YouTube Facades + Local Video Edits)
 * Features:
 * - YouTube long videos (16:9) & shorts (9:16) lightweight facades
 * - Origin & referrerpolicy parameters to prevent embed blocks
 * - "Watch on YouTube ↗" button & file: protocol note
 * - "My Edits" block for local video files (assets/videos/)
 * - Video poster preview from metadata (#t=0.5) with fallback for missing files
 * - Accessible <dialog> modal playing HTML5 <video> or YouTube <iframe>
 * - Instant playback termination on modal dismiss
 */

(function initVideoShowcase() {
  const longGrid = document.getElementById('long-videos-grid');
  const shortsGrid = document.getElementById('shorts-videos-grid');
  const localBlock = document.getElementById('local-videos-block');
  const localGrid = document.getElementById('local-videos-grid');

  const videoDialog = document.getElementById('video-dialog');
  const videoFrameContainer = document.getElementById('video-iframe-container');
  const videoTitleEl = document.getElementById('video-modal-title');
  const videoTypeBadge = document.getElementById('video-modal-type');
  const tabButtons = document.querySelectorAll('.video-tab-btn');
  const watchBtn = document.getElementById('video-watch-external-btn');
  const fileNote = document.getElementById('video-file-protocol-note');

  if (!window.PORTFOLIO_CONFIG || !window.PORTFOLIO_CONFIG.videos) return;

  const longVideos = window.PORTFOLIO_CONFIG.videos.long || [];
  const shortsVideos = window.PORTFOLIO_CONFIG.videos.shorts || [];
  const localVideos = window.PORTFOLIO_CONFIG.videos.local || [];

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
    });
  });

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

  // 3. Render Local Videos ("My Edits" Block)
  if (localBlock && localGrid) {
    if (!localVideos || localVideos.length === 0) {
      localBlock.style.display = 'none';
    } else {
      localBlock.style.display = 'block';
      localGrid.innerHTML = '';

      localVideos.forEach((vid, index) => {
        const isVertical = vid.v === 1;
        const card = document.createElement('article');
        card.className = `video-card ${isVertical ? 'short-card' : 'long-card'} local-video-card`;
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Play ${vid.title}`);

        card.innerHTML = `
          <div class="video-thumbnail-wrap ${isVertical ? 'aspect-9-16' : 'aspect-16-9'}">
            <video
              src="${vid.src}#t=0.5"
              muted
              playsinline
              preload="metadata"
              class="video-thumb-video"
            ></video>
            <div class="video-overlay-gradient"></div>

            <div class="play-button-facade ${isVertical ? 'mini' : ''}" aria-hidden="true">
              <div class="play-ripple"></div>
              <div class="play-icon-triangle">
                <svg viewBox="0 0 24 24" fill="currentColor" width="${isVertical ? 22 : 28}" height="${isVertical ? 22 : 28}">
                  <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
              </div>
            </div>

            <div class="video-badge-top">
              <span class="badge-pill ${isVertical ? 'amber' : 'cyan-badge'}">${isVertical ? '9:16 Reel' : 'MP4 Edit'}</span>
              <span class="badge-time">Original</span>
            </div>
          </div>

          <div class="video-meta ${isVertical ? 'short-meta' : ''}">
            <h4 class="video-title">${vid.title}</h4>
            <p class="video-subtitle">${isVertical ? 'Vertical Short' : 'Local Video Cut'} • #${String(index + 1).padStart(2, '0')}</p>
          </div>
        `;

        // Missing file error handler
        const thumbVideo = card.querySelector('.video-thumb-video');
        if (thumbVideo) {
          thumbVideo.addEventListener('error', () => {
            card.innerHTML = `
              <div class="card-inner placeholder-card ${isVertical ? 'aspect-9-16' : 'aspect-16-9'}">
                <div class="placeholder-icon">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect>
                    <line x1="7" y1="2" x2="7" y2="22"></line>
                    <line x1="17" y1="2" x2="17" y2="22"></line>
                    <line x1="2" y1="12" x2="22" y2="12"></line>
                  </svg>
                </div>
                <div class="placeholder-cat">${vid.title}</div>
                <div class="placeholder-hint">Add file in <code>assets/videos/</code></div>
              </div>
            `;
          });
        }

        // Open local video in modal
        card.addEventListener('click', () => openLocalVideoModal(vid));
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openLocalVideoModal(vid);
          }
        });

        localGrid.appendChild(card);
      });
    }
  }

  // Video Modal Management
  let activeFocusBeforeModal = null;

  function openYouTubeModal(videoId, title, ratio) {
    if (!videoDialog || !videoFrameContainer) return;
    activeFocusBeforeModal = document.activeElement;

    // Set aspect ratio class
    videoFrameContainer.className = `video-player-container ratio-${ratio}`;

    if (videoTitleEl) videoTitleEl.textContent = title;
    if (videoTypeBadge) videoTypeBadge.textContent = ratio === '16-9' ? '16:9 Long Video' : '9:16 Short Reel';

    // 1. Build the iframe with origin, referrerpolicy and permissions
    const origin = location.protocol.startsWith('http') ? '&origin=' + encodeURIComponent(location.origin) : '';
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1&modestbranding=1${origin}`;
    iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    iframe.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen');
    iframe.allowFullscreen = true;
    iframe.className = 'video-iframe';
    iframe.title = title;

    videoFrameContainer.innerHTML = '';
    videoFrameContainer.appendChild(iframe);

    // 2. ALWAYS show "Watch on YouTube ↗" button
    if (watchBtn) {
      watchBtn.style.display = 'inline-flex';
      watchBtn.href = ratio === '9-16'
        ? `https://www.youtube.com/shorts/${videoId}`
        : `https://www.youtube.com/watch?v=${videoId}`;
    }

    // 3. If file: protocol, show note
    if (fileNote) {
      if (location.protocol === 'file:') {
        fileNote.style.display = 'block';
      } else {
        fileNote.style.display = 'none';
      }
    }

    if (typeof videoDialog.showModal === 'function') {
      videoDialog.showModal();
    } else {
      videoDialog.setAttribute('open', '');
    }
    document.body.classList.add('video-modal-open');

    const closeBtn = videoDialog.querySelector('.video-modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function openLocalVideoModal(vid) {
    if (!videoDialog || !videoFrameContainer) return;
    activeFocusBeforeModal = document.activeElement;

    const isVertical = vid.v === 1;
    videoFrameContainer.className = `video-player-container ${isVertical ? 'ratio-9-16' : 'ratio-16-9'}`;

    if (videoTitleEl) videoTitleEl.textContent = vid.title;
    if (videoTypeBadge) videoTypeBadge.textContent = isVertical ? '9:16 Local Reel' : '16:9 Local MP4';

    // Mount HTML5 <video controls autoplay playsinline>
    const video = document.createElement('video');
    video.src = vid.src;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.className = 'video-local-player';
    video.style.width = '100%';
    video.style.height = '100%';
    video.style.borderRadius = 'var(--radius-md)';
    video.style.backgroundColor = '#000';

    videoFrameContainer.innerHTML = '';
    videoFrameContainer.appendChild(video);

    // Hide YouTube-specific external button & file notice for local videos
    if (watchBtn) watchBtn.style.display = 'none';
    if (fileNote) fileNote.style.display = 'none';

    if (typeof videoDialog.showModal === 'function') {
      videoDialog.showModal();
    } else {
      videoDialog.setAttribute('open', '');
    }
    document.body.classList.add('video-modal-open');

    const closeBtn = videoDialog.querySelector('.video-modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeVideoModal() {
    if (!videoDialog) return;

    // Pause & destroy any running <video> or <iframe> to immediately silence playback
    const localVideo = videoFrameContainer.querySelector('video');
    if (localVideo) {
      localVideo.pause();
      localVideo.removeAttribute('src');
      localVideo.load();
    }

    if (videoFrameContainer) videoFrameContainer.innerHTML = '';

    if (typeof videoDialog.close === 'function') {
      videoDialog.close();
    } else {
      videoDialog.removeAttribute('open');
    }
    document.body.classList.remove('video-modal-open');

    if (activeFocusBeforeModal) activeFocusBeforeModal.focus();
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

    // Escape key close
    window.addEventListener('keydown', (e) => {
      if ((videoDialog.open || videoDialog.hasAttribute('open')) && e.key === 'Escape') {
        e.preventDefault();
        closeVideoModal();
      }
    });
  }
})();
