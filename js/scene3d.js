/**
 * 3D WebGL Background Scene
 * Floating glass and wireframe geometric shapes, particle field,
 * Creative Studio lighting (#A3FF12 accent & #F5F3EF highlight over #0B0B0D),
 * camera glide on scroll, mouse parallax, and graceful CSS gradient fallback.
 */

(function init3DScene() {
  const canvas = document.getElementById('gl');
  if (!canvas) return;

  // Track pointer coordinates normalized to [-1, 1]
  let mx = 0, my = 0, cx = 0, cy = 0;
  window.addEventListener(
    'pointermove',
    (e) => {
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true }
  );

  function activateFallback() {
    document.body.classList.add('webgl-fallback');
    if (canvas) canvas.style.display = 'none';
  }

  // Verify THREE library exists
  if (typeof THREE === 'undefined') {
    activateFallback();
    return;
  }

  try {
    const isMobile = window.innerWidth < 768;
    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: !isMobile,
      alpha: true,
      powerPreference: 'high-performance'
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b0b0d, 0.035);

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 9;

    // Ambient light
    const ambientLight = new THREE.AmbientLight(0x888891, 0.85);
    scene.add(ambientLight);

    // Lime accent light
    const cyanLight = new THREE.PointLight(0xa3ff12, 2.2, 65);
    cyanLight.position.set(5, 5, 8);
    scene.add(cyanLight);

    // Warm studio highlight light
    const amberLight = new THREE.PointLight(0xf5f3ef, 1.8, 65);
    amberLight.position.set(-6, -8, 6);
    scene.add(amberLight);

    // Parent group for floating meshes
    const group = new THREE.Group();
    scene.add(group);

    // Materials
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xa3ff12,
      roughness: 0.18,
      metalness: 0.25,
      transparent: true,
      opacity: 0.22,
      flatShading: true
    });

    const wireCyanMaterial = new THREE.MeshBasicMaterial({
      color: 0xa3ff12,
      wireframe: true,
      transparent: true,
      opacity: 0.25
    });

    const wireAmberMaterial = new THREE.MeshBasicMaterial({
      color: 0x92929b,
      wireframe: true,
      transparent: true,
      opacity: 0.3
    });

    // Geometries: Icosahedron, Torus Knot, Octahedron, Torus
    const geometries = [
      new THREE.IcosahedronGeometry(1, 0),
      new THREE.TorusKnotGeometry(0.7, 0.22, 100, 12),
      new THREE.OctahedronGeometry(1, 0),
      new THREE.TorusGeometry(0.9, 0.25, 12, 40)
    ];

    const shapeCount = isMobile ? 10 : 18;
    const floatingObjects = [];

    for (let i = 0; i < shapeCount; i++) {
      const mat = i % 3 === 0 ? glassMaterial : i % 3 === 1 ? wireCyanMaterial : wireAmberMaterial;
      const mesh = new THREE.Mesh(geometries[i % 4], mat);

      // Spread along the scroll height
      mesh.position.set(
        (Math.random() - 0.5) * 16,
        -i * (16 / shapeCount) + 2,
        (Math.random() - 0.5) * 8 - 2
      );

      // Keep center column clear so text content remains legible
      if (Math.abs(mesh.position.x) < 3.2) {
        mesh.position.x += mesh.position.x < 0 ? -4.2 : 4.2;
      }

      mesh.scale.setScalar(0.55 + Math.random() * 1.05);
      mesh.userData = {
        rotSpeed: (Math.random() - 0.5) * 0.012,
        baseY: mesh.position.y,
        phase: Math.random() * Math.PI * 2
      };

      group.add(mesh);
      floatingObjects.push(mesh);
    }

    // Particle field
    const particleCount = isMobile ? 500 : 1400;
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 32;
      particlePositions[i * 3 + 1] = Math.random() * -22 + 5;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 22 - 4;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xf5f3ef,
      size: 0.04,
      transparent: true,
      opacity: 0.48
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Large Hero Centerpiece Globe & Orbital Rings
    const hero = new THREE.Group();
    const shell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.7, 1),
      new THREE.MeshBasicMaterial({ color: 0xa3ff12, wireframe: true, transparent: true, opacity: 0.34 })
    );
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.9, 32, 32),
      new THREE.MeshPhysicalMaterial({
        color: 0x17171b,
        emissive: 0xa3ff12,
        emissiveIntensity: 0.24,
        roughness: 0.25,
        transparent: true,
        opacity: 0.65
      })
    );
    hero.add(shell, core);

    const ringCols = [0xa3ff12, 0xf5f3ef, 0x92929b];
    const rings = [];
    ringCols.forEach((c, i) => {
      const r = new THREE.Mesh(
        new THREE.TorusGeometry(2.3 + i * 0.35, 0.018, 8, 120),
        new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.45 - i * 0.12 })
      );
      r.rotation.set(Math.PI / 2 + i * 0.5, i * 0.7, 0);
      hero.add(r);
      rings.push(r);
    });

    const isMobileHero = window.innerWidth < 700;
    hero.position.set(isMobileHero ? 0 : 3, 0, -3);
    hero.scale.setScalar(isMobileHero ? 0.7 : 1);
    scene.add(hero);

    // Responsive resize handler
    function handleResize() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      const mobileHero = width < 700;
      hero.position.x = mobileHero ? 0 : 3;
      hero.scale.setScalar(mobileHero ? 0.7 : 1);
    }
    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });

    // Animation state & reduced-motion check
    let smoothedProgress = 0;
    let isRunning = true;
    let clockTime = 0;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Pause rendering when tab is hidden
    document.addEventListener('visibilitychange', () => {
      isRunning = !document.hidden;
      if (isRunning) requestAnimationFrame(animationLoop);
    });

    // Handle WebGL context loss gracefully
    canvas.addEventListener(
      'webglcontextlost',
      (e) => {
        e.preventDefault();
        isRunning = false;
        activateFallback();
      },
      false
    );

    // Render loop
    function animationLoop() {
      if (!isRunning) return;
      requestAnimationFrame(animationLoop);

      clockTime += 0.01;

      // Scroll progress mapping
      const maxScroll = Math.max(document.body.scrollHeight - window.innerHeight, 1);
      const targetProgress = window.scrollY / maxScroll;

      // Smoothed scroll interpolation
      smoothedProgress += (targetProgress - smoothedProgress) * 0.06;

      // Camera glides down and drifts sideways
      camera.position.y = -smoothedProgress * 15;
      camera.position.x = Math.sin(smoothedProgress * Math.PI * 2) * 1.5;
      camera.lookAt(0, camera.position.y - 1, 0);

      // Lerped mouse parallax
      cx += (mx - cx) * 0.05;
      cy += (my - cy) * 0.05;
      group.rotation.y = cx * 0.12;
      group.rotation.x = cy * 0.06;

      // Floating animations
      if (!prefersReducedMotion) {
        for (let i = 0; i < floatingObjects.length; i++) {
          const obj = floatingObjects[i];
          obj.rotation.x += 0.004 + obj.userData.rotSpeed;
          obj.rotation.y += 0.006;
          obj.position.y = obj.userData.baseY + Math.sin(clockTime + obj.userData.phase) * 0.32;
        }
      }

      particles.rotation.y = clockTime * 0.025;

      // Hero Centerpiece animations (rotations, float, lerped mouse lean, and scroll fade)
      if (!prefersReducedMotion) {
        shell.rotation.y += 0.004;
        shell.rotation.x += 0.002;
        core.rotation.y -= 0.006;
        rings.forEach((r, i) => {
          r.rotation.z += 0.004 * (i + 1);
        });
        hero.position.y = Math.sin(clockTime) * 0.25;
      }
      hero.rotation.y += (cx * 0.5 - hero.rotation.y) * 0.04;
      hero.rotation.x += (cy * 0.3 - hero.rotation.x) * 0.04;

      // Naturally fade away as the camera scrolls down
      const scrollFade = Math.max(0, 1 - smoothedProgress * 2.8);
      hero.visible = scrollFade > 0;
      if (hero.visible) {
        shell.material.opacity = 0.34 * scrollFade;
        core.material.opacity = 0.65 * scrollFade;
        rings.forEach((r, i) => {
          r.material.opacity = (0.45 - i * 0.12) * scrollFade;
        });
      }

      renderer.render(scene, camera);
    }

    animationLoop();
  } catch (err) {
    console.warn('WebGL initialization failed, falling back to CSS background gradient:', err);
    activateFallback();
  }
})();
