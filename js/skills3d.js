/**
 * 3D Orbiting Skills Visualizer
 * Creates an interactive 3D orbital system around a glowing core sphere.
 * Features:
 * - 3D orbiting skill chips with icons & colors
 * - Mouse drag / touch rotation with inertia
 * - Pause on hover
 * - Auto-rotation with reduced-motion respect
 */

(function initSkills3D() {
  const container = document.getElementById('skills-3d-stage');
  if (!container) return;

  const orbitingItems = (window.PORTFOLIO_CONFIG && window.PORTFOLIO_CONFIG.skills && window.PORTFOLIO_CONFIG.skills.orbiting) || [
    { label: "Photoshop", icon: "Ps", color: "#31A8FF" },
    { label: "Illustrator", icon: "Ai", color: "#FF9A00" },
    { label: "Premiere Pro", icon: "Pr", color: "#9999FF" },
    { label: "After Effects", icon: "Ae", color: "#CF96FD" },
    { label: "InDesign", icon: "Id", color: "#FF3366" },
    { label: "Figma", icon: "Fg", color: "#F24E1E" },
    { label: "CapCut", icon: "Cc", color: "#A3FF12" },
    { label: "Canva", icon: "Ca", color: "#00C4CC" },
    { label: "Branding", icon: "★", color: "#F5F3EF" },
    { label: "Motion", icon: "▶", color: "#A3FF12" },
    { label: "Typography", icon: "T", color: "#F5F3EF" },
    { label: "Thumbnails", icon: "YT", color: "#FF0000" }
  ];

  // Build the 3D structure
  container.innerHTML = `
    <div class="orbit-scene" id="orbit-scene" aria-hidden="true">
      <!-- Central glowing core sphere -->
      <div class="core-sphere">
        <div class="core-glow-inner"></div>
        <div class="core-rings ring-cyan"></div>
        <div class="core-rings ring-amber"></div>
        <div class="core-center-gem">
          <span class="core-icon">✦</span>
          <span class="core-label">CREATIVE</span>
        </div>
      </div>

      <!-- Orbital Rings -->
      <div class="orbital-track track-1"></div>
      <div class="orbital-track track-2"></div>

      <!-- 3D Orbit Rotator containing chips -->
      <div class="orbit-rotator" id="orbit-rotator"></div>
    </div>
    <div class="orbit-hint"><span class="hint-pulse"></span> Drag to spin • Hover to pause</div>
  `;

  const rotator = document.getElementById('orbit-rotator');
  if (!rotator) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.innerWidth < 768;
  const radius = isMobile ? 140 : 220;
  const total = orbitingItems.length;

  // Create chips in 3D circular coordinates
  orbitingItems.forEach((item, index) => {
    const angle = (index / total) * Math.PI * 2;
    const chip = document.createElement('div');
    chip.className = 'orbit-chip';
    chip.style.setProperty('--accent-color', item.color);

    chip.innerHTML = `
      <span class="chip-badge" style="background:${item.color}22; border-color:${item.color}88; color:${item.color};">${item.icon}</span>
      <span class="chip-name">${item.label}</span>
    `;

    // Store polar coordinate data
    chip.dataset.angle = angle;
    rotator.appendChild(chip);
  });

  const chips = rotator.querySelectorAll('.orbit-chip');

  // Animation variables
  let rotationY = 0;
  let rotationX = 14; // slight tilt down for true 3D perspective
  let speed = prefersReducedMotion ? 0 : 0.006;
  let isHovered = false;
  let isDragging = false;
  let startX = 0, startY = 0;
  let dragVelX = 0, dragVelY = 0;

  function updateChipPositions() {
    chips.forEach((chip) => {
      const baseAngle = parseFloat(chip.dataset.angle);
      const curAngle = baseAngle + rotationY;

      // 3D coordinates on an inclined ellipse
      const x = Math.cos(curAngle) * radius;
      const z = Math.sin(curAngle) * radius;
      const y = Math.sin(curAngle) * 35; // gentle vertical wave

      // Depth perception: scale and opacity based on Z
      const depthRatio = (z + radius) / (2 * radius); // 0 (back) to 1 (front)
      const scale = 0.8 + depthRatio * 0.35;
      const opacity = 0.45 + depthRatio * 0.55;
      const zIndex = Math.round(depthRatio * 100);

      chip.style.transform = `translate3d(${x}px, ${y}px, ${z}px) scale(${scale})`;
      chip.style.opacity = opacity;
      chip.style.zIndex = zIndex;
    });
  }

  // Hover detection
  container.addEventListener('mouseenter', () => { isHovered = true; });
  container.addEventListener('mouseleave', () => { isHovered = false; });

  // Drag interaction (Desktop & Touch)
  function handleDragStart(clientX, clientY) {
    isDragging = true;
    startX = clientX;
    startY = clientY;
    dragVelX = 0;
    dragVelY = 0;
  }

  function handleDragMove(clientX, clientY) {
    if (!isDragging) return;
    const deltaX = clientX - startX;
    const deltaY = clientY - startY;

    dragVelX = deltaX * 0.008;
    dragVelY = deltaY * 0.005;

    rotationY += dragVelX;
    rotationX = Math.max(-25, Math.min(35, rotationX - dragVelY * 50));

    startX = clientX;
    startY = clientY;
  }

  function handleDragEnd() {
    isDragging = false;
  }

  container.addEventListener('mousedown', (e) => handleDragStart(e.clientX, e.clientY));
  window.addEventListener('mousemove', (e) => handleDragMove(e.clientX, e.clientY));
  window.addEventListener('mouseup', handleDragEnd);

  container.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      handleDragStart(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (e.touches.length === 1 && isDragging) {
      handleDragMove(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  window.addEventListener('touchend', handleDragEnd);

  // Render loop
  function loop() {
    requestAnimationFrame(loop);

    if (!isDragging) {
      // Inertia decay
      dragVelX *= 0.92;
      rotationY += dragVelX;

      if (!isHovered && !prefersReducedMotion) {
        rotationY += speed;
      }
    }

    rotator.style.transform = `rotateX(${rotationX}deg)`;
    updateChipPositions();
  }

  loop();
})();
