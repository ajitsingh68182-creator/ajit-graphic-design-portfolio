/**
 * Design Work Gallery & Fullscreen Lightbox
 * Features:
 * - Robust ALL filter logic (ALL = 'all')
 * - Safe error isolation per card with try/catch
 * - Extension auto-detection (.jpg, .jpeg, .png, .webp, .JPG, .JPEG, .PNG)
 * - Immediate rendering on DOM ready + window load
 * - Fully accessible fullscreen Lightbox cycling through all loaded items
 * - Console verification logging
 */

(function initGallery() {
  const ALL = 'all';
  const filterContainer = document.getElementById('gallery-filter-buttons');
  const galleryGrid = document.getElementById('gallery-grid');
  const lightbox = document.getElementById('lightbox-dialog');

  if (!galleryGrid || !window.PORTFOLIO_CONFIG) return;

  const categories = window.PORTFOLIO_CONFIG.designCategories || [];
  const basePath = (window.PORTFOLIO_CONFIG.assets && window.PORTFOLIO_CONFIG.assets.workBasePath) || 'assets/work';
  const EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.JPG', '.JPEG', '.PNG'];

  // Build the complete list of gallery items
  const allItems = [];
  categories.forEach((cat) => {
    const count = parseInt(cat.count, 10) || 0;
    if (count === 0) {
      allItems.push({
        id: `${cat.slug}-placeholder`,
        categoryName: cat.name,
        categorySlug: cat.slug,
        slug: cat.slug,
        index: 1,
        totalInCat: 0,
        basePath: `${basePath}/${cat.slug}/01`,
        loadedSrc: null,
        hasLoaded: false,
        failed: false,
        isPlaceholder: true,
        title: `${cat.name}`
      });
    } else {
      for (let i = 1; i <= count; i++) {
        const num = String(i).padStart(2, '0');
        allItems.push({
          id: `${cat.slug}-${num}`,
          categoryName: cat.name,
          categorySlug: cat.slug,
          slug: cat.slug,
          index: i,
          totalInCat: count,
          basePath: `${basePath}/${cat.slug}/${num}`,
          loadedSrc: null,
          hasLoaded: false,
          failed: false,
          isPlaceholder: false,
          title: `${cat.name} #${num}`
        });
      }
    }
  });

  let activeFilter = ALL;
  let currentlyFilteredItems = [...allItems];
  let currentLightboxIndex = 0;

  // Render Filter Buttons
  function renderFilters() {
    if (!filterContainer) return;
    const totalCount = allItems.length;

    let html = `
      <button type="button" class="filter-btn active" data-filter="${ALL}">
        <span class="btn-text">All Projects</span>
        <span class="btn-count">${totalCount}</span>
      </button>
    `;

    categories.forEach((cat) => {
      html += `
        <button type="button" class="filter-btn" data-filter="${cat.slug}">
          <span class="btn-text">${cat.name}</span>
          <span class="btn-count">${cat.count}</span>
        </button>
      `;
    });

    filterContainer.innerHTML = html;

    filterContainer.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        filterContainer.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeFilter = btn.dataset.filter || ALL;
        applyFilter();
      });
    });
  }

  // Filter application
  function applyFilter() {
    if (activeFilter === ALL) {
      currentlyFilteredItems = [...allItems];
    } else {
      currentlyFilteredItems = allItems.filter((i) => (i.slug || i.categorySlug) === activeFilter);
    }
    renderGrid();
  }

  // Render Gallery Grid
  function renderGrid() {
    if (!galleryGrid) return;
    galleryGrid.innerHTML = '';

    // Console verification log as requested
    console.log(`Gallery: ${activeFilter === ALL ? 'All' : activeFilter} → ${currentlyFilteredItems.length} items`);

    if (currentlyFilteredItems.length === 0) {
      galleryGrid.innerHTML = `
        <div class="gallery-empty-state">
          <p class="empty-title">No items in this category yet.</p>
          <p class="empty-hint">Add images to <code>assets/work/${activeFilter}/</code> to showcase your designs.</p>
        </div>
      `;
      return;
    }

    currentlyFilteredItems.forEach((item, index) => {
      try {
        const card = document.createElement('article');
        card.className = 'work-card';
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `View ${item.title}`);
        card.dataset.index = index;

        if (item.isPlaceholder) {
          card.innerHTML = `
            <div class="card-inner placeholder-card">
              <div class="placeholder-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <circle cx="8.5" cy="8.5" r="1.5"></circle>
                  <polyline points="21 15 16 10 5 21"></polyline>
                </svg>
              </div>
              <div class="placeholder-cat">${item.categoryName}</div>
              <div class="placeholder-hint">Add files in <code>assets/work/${item.categorySlug}/</code></div>
            </div>
          `;
        } else {
          card.innerHTML = `
            <div class="card-inner">
              <div class="card-image-wrap">
                <div class="card-glare" aria-hidden="true"></div>
                <div class="card-overlay" aria-hidden="true">
                  <div class="overlay-action">
                    <span class="action-icon">⤢</span>
                    <span class="action-label">Expand</span>
                  </div>
                </div>
              </div>
              <div class="card-caption">
                <span class="card-category-badge">${item.categoryName}</span>
                <span class="card-number">#${String(item.index).padStart(2, '0')}</span>
              </div>
            </div>
          `;

          const imageWrap = card.querySelector('.card-image-wrap');
          const img = document.createElement('img');
          img.alt = `${item.title} by Ajit Kumar Singh`;
          img.decoding = 'async'; // NO loading="lazy" to ensure instant load
          img.className = 'work-img';

          let extIdx = 0;
          const candidateSrcs = EXTENSIONS.map((ext) => item.basePath + ext);

          img.onload = function () {
            item.loadedSrc = this.src;
            item.hasLoaded = true;
            item.failed = false;
          };

          img.onerror = function () {
            extIdx++;
            if (extIdx < candidateSrcs.length) {
              this.src = candidateSrcs[extIdx];
            } else {
              item.failed = true;
              item.hasLoaded = false;
              item.loadedSrc = null;

              card.innerHTML = `
                <div class="card-inner placeholder-card">
                  <div class="placeholder-icon">
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="9" y1="9" x2="15" y2="15"></line>
                      <line x1="15" y1="9" x2="9" y2="15"></line>
                    </svg>
                  </div>
                  <div class="placeholder-cat">${item.categoryName}</div>
                  <div class="placeholder-hint">Missing <code>${item.basePath}.jpg</code></div>
                </div>
              `;
            }
          };

          img.src = item.loadedSrc || candidateSrcs[0];
          imageWrap.insertBefore(img, imageWrap.firstChild);
        }

        // Attach 3D tilt listener
        attachCard3DTilt(card);

        // Click or Enter opens lightbox
        card.addEventListener('click', () => {
          if (!item.isPlaceholder && !item.failed) {
            openLightbox(item);
          }
        });

        card.addEventListener('keydown', (e) => {
          if ((e.key === 'Enter' || e.key === ' ') && !item.isPlaceholder && !item.failed) {
            e.preventDefault();
            openLightbox(item);
          }
        });

        galleryGrid.appendChild(card);
      } catch (err) {
        console.error('Error rendering gallery item:', item, err);
      }
    });

    // Safety visibility assurance
    setTimeout(() => {
      galleryGrid.querySelectorAll('.work-card').forEach((t) => {
        t.style.opacity = '1';
        t.style.visibility = 'visible';
      });
    }, 100);
  }

  // 3D Card Hover Tilt logic
  function attachCard3DTilt(card) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const inner = card.querySelector('.card-inner');
    const glare = card.querySelector('.card-glare');
    if (!inner) return;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      const rotX = (py - 0.5) * -14;
      const rotY = (px - 0.5) * 14;

      inner.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(8px) scale3d(1.02, 1.02, 1.02)`;

      if (glare) {
        glare.style.opacity = '0.25';
        glare.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(163, 255, 18, 0.2) 0%, rgba(245, 243, 239, 0.06) 45%, transparent 70%)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      inner.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale3d(1, 1, 1)';
      if (glare) glare.style.opacity = '0';
    });
  }

  // Return only items that have successfully loaded
  function getLoadedItems() {
    return currentlyFilteredItems.filter(
      (item) => !item.isPlaceholder && !item.failed && (item.hasLoaded || item.loadedSrc)
    );
  }

  // Lightbox Modal
  let previouslyFocusedElement = null;

  function openLightbox(targetItem) {
    if (!lightbox) return;
    const loaded = getLoadedItems();
    if (loaded.length === 0) return;

    let index = loaded.indexOf(targetItem);
    if (index === -1) index = 0;
    currentLightboxIndex = index;
    previouslyFocusedElement = document.activeElement;

    updateLightboxContent();

    if (typeof lightbox.showModal === 'function') {
      lightbox.showModal();
    } else {
      lightbox.setAttribute('open', '');
    }
    document.body.classList.add('lightbox-open');

    const closeBtn = lightbox.querySelector('.lightbox-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    if (typeof lightbox.close === 'function') {
      lightbox.close();
    } else {
      lightbox.removeAttribute('open');
    }
    document.body.classList.remove('lightbox-open');
    if (previouslyFocusedElement) previouslyFocusedElement.focus();
  }

  function updateLightboxContent() {
    const loaded = getLoadedItems();
    if (loaded.length === 0) return;

    if (currentLightboxIndex < 0) currentLightboxIndex = 0;
    if (currentLightboxIndex >= loaded.length) currentLightboxIndex = loaded.length - 1;

    const item = loaded[currentLightboxIndex];
    if (!item) return;

    const img = lightbox.querySelector('.lightbox-img');
    const title = lightbox.querySelector('.lightbox-title');
    const badge = lightbox.querySelector('.lightbox-badge');
    const counter = lightbox.querySelector('.lightbox-counter');

    if (img) {
      img.src = item.loadedSrc || item.basePath + '.jpg';
      img.alt = `${item.title} by Ajit Kumar Singh`;
    }
    if (title) title.textContent = item.title;
    if (badge) badge.textContent = item.categoryName;
    if (counter) counter.textContent = `${currentLightboxIndex + 1} of ${loaded.length}`;
  }

  function showNext() {
    const loaded = getLoadedItems();
    if (loaded.length <= 1) return;
    currentLightboxIndex = (currentLightboxIndex + 1) % loaded.length;
    updateLightboxContent();
  }

  function showPrev() {
    const loaded = getLoadedItems();
    if (loaded.length <= 1) return;
    currentLightboxIndex = (currentLightboxIndex - 1 + loaded.length) % loaded.length;
    updateLightboxContent();
  }

  // Lightbox Event Listeners
  if (lightbox) {
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', showPrev);
    if (nextBtn) nextBtn.addEventListener('click', showNext);

    // Backdrop click close
    lightbox.addEventListener('click', (e) => {
      const rect = lightbox.getBoundingClientRect();
      const isInDialog = (
        rect.top <= e.clientY &&
        e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX &&
        e.clientX <= rect.left + rect.width
      );
      if (!isInDialog || e.target === lightbox) {
        closeLightbox();
      }
    });

    // Keyboard navigation
    window.addEventListener('keydown', (e) => {
      if (!lightbox.open && !lightbox.hasAttribute('open')) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        showNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showPrev();
      }
    });

    // Touch swipe support on mobile
    let touchStartX = 0;
    let touchEndX = 0;

    lightbox.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const threshold = 45;
      if (touchEndX < touchStartX - threshold) {
        showNext();
      } else if (touchEndX > touchStartX + threshold) {
        showPrev();
      }
    }, { passive: true });
  }

  // Public certificate opener for experience timeline
  window.openCertificateModal = function (certPath) {
    if (!lightbox) return;
    const img = lightbox.querySelector('.lightbox-img');
    const title = lightbox.querySelector('.lightbox-title');
    const badge = lightbox.querySelector('.lightbox-badge');
    const counter = lightbox.querySelector('.lightbox-counter');

    if (img) {
      img.src = certPath || 'assets/certificate.jpg';
      img.alt = 'Internship Certificate — Entrepreneurs Woods (Ajit Kumar Singh)';
    }
    if (title) title.textContent = 'Internship Certificate of Completion';
    if (badge) badge.textContent = 'Entrepreneurs Woods • Bhopal';
    if (counter) counter.textContent = 'Official Credential';

    if (typeof lightbox.showModal === 'function') {
      lightbox.showModal();
    } else {
      lightbox.setAttribute('open', '');
    }
    document.body.classList.add('lightbox-open');
  };

  // 1. Initial setup & render
  renderFilters();
  applyFilter();

  // 2. DOMContentLoaded and window load triggers
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyFilter);
  }
  window.addEventListener('load', applyFilter);
})();
