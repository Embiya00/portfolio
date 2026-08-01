/**
 * Hero 3D sahnesi — "kimlik çekirdeği"
 * three.js proje içine yerel olarak gömülüdür (js/vendor/three.module.min.js).
 * Dışarıdan hiçbir CDN'e istek atılmaz.
 */
import * as THREE from './vendor/three.module.min.js';

const canvas = document.getElementById('heroCanvas');
const heroSection = document.getElementById('hero');
const portraitEl = document.querySelector('.hero__portrait');

if (!canvas || !heroSection) {
  // Sayfa bu bölümü içermiyorsa sessizce çık.
} else {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch (err) {
    renderer = null;
  }

  if (!renderer) {
    canvas.style.display = 'none';
  } else {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    let width = heroSection.clientWidth;
    let height = heroSection.clientHeight;

    const camera = new THREE.OrthographicCamera(-width / 2, width / 2, height / 2, -height / 2, 0.1, 2000);
    camera.position.z = 500;

    renderer.setSize(width, height, true);

    /* ---------------------------------------------------------------
       Ambient particle field
    --------------------------------------------------------------- */
    const PALETTE = [
      new THREE.Color('#7C5CFF'),
      new THREE.Color('#FF4FCB'),
      new THREE.Color('#33E6E6'),
    ];

    const isSmall = window.innerWidth < 720;
    const PARTICLE_COUNT = isSmall ? 70 : 160;

    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const speeds = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * width * 1.1;
      positions[i * 3 + 1] = (Math.random() - 0.5) * height * 1.1;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 300;

      const c = PALETTE[i % PALETTE.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      speeds[i] = 4 + Math.random() * 10;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: isSmall ? 2.2 : 2.6,
      vertexColors: true,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    /* ---------------------------------------------------------------
       Identity core: wireframe icosahedron + two orbiting rings
    --------------------------------------------------------------- */
    const core = new THREE.Group();
    scene.add(core);

    const coreMesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1, 1),
      new THREE.MeshBasicMaterial({ color: '#B49CFF', wireframe: true, transparent: true, opacity: 0.9 })
    );
    core.add(coreMesh);

    const ringOuter = new THREE.Mesh(
      new THREE.TorusGeometry(1, 0.012, 8, 96),
      new THREE.MeshBasicMaterial({ color: '#FF4FCB', wireframe: true, transparent: true, opacity: 0.55 })
    );
    ringOuter.rotation.x = Math.PI / 2.4;
    core.add(ringOuter);

    const ringOuter2 = new THREE.Mesh(
      new THREE.TorusGeometry(1, 0.01, 8, 96),
      new THREE.MeshBasicMaterial({ color: '#33E6E6', wireframe: true, transparent: true, opacity: 0.4 })
    );
    ringOuter2.rotation.x = Math.PI / 1.7;
    ringOuter2.rotation.y = Math.PI / 5;
    core.add(ringOuter2);

    /* ---------------------------------------------------------------
       Layout: align the core behind the portrait photo
    --------------------------------------------------------------- */
    function layoutCore() {
      width = heroSection.clientWidth;
      height = heroSection.clientHeight;

      camera.left = -width / 2;
      camera.right = width / 2;
      camera.top = height / 2;
      camera.bottom = -height / 2;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height, true);

      const heroRect = heroSection.getBoundingClientRect();
      let cx = width * 0.78;
      let cy = height * 0.46;
      let scale = Math.min(width, height) * 0.16;

      if (portraitEl) {
        const pRect = portraitEl.getBoundingClientRect();
        cx = pRect.left + pRect.width / 2 - heroRect.left;
        cy = pRect.top + pRect.height / 2 - heroRect.top;
        scale = pRect.width * 0.42;
      }

      core.position.set(cx - width / 2, -(cy - height / 2), 0);
      core.scale.setScalar(scale);

      ringOuter.geometry.dispose();
      ringOuter.geometry = new THREE.TorusGeometry(1.28, 0.01, 8, 96);
      ringOuter2.geometry.dispose();
      ringOuter2.geometry = new THREE.TorusGeometry(1.5, 0.008, 8, 96);
    }

    layoutCore();

    /* ---------------------------------------------------------------
       Mouse parallax
    --------------------------------------------------------------- */
    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;

    if (!prefersReducedMotion) {
      window.addEventListener(
        'pointermove',
        (e) => {
          const nx = (e.clientX / window.innerWidth) * 2 - 1;
          const ny = (e.clientY / window.innerHeight) * 2 - 1;
          targetRotY = nx * 0.35;
          targetRotX = ny * 0.2;
        },
        { passive: true }
      );
    }

    /* ---------------------------------------------------------------
       Render loop — paused off-screen / hidden tab / reduced motion
    --------------------------------------------------------------- */
    let rafId = null;
    let isVisible = true;
    const clock = new THREE.Clock();

    function renderStatic() {
      core.rotation.set(0.35, -0.5, 0.1);
      renderer.render(scene, camera);
    }

    function tick() {
      const dt = clock.getDelta();

      coreMesh.rotation.y += dt * 0.18;
      coreMesh.rotation.x += dt * 0.06;
      ringOuter.rotation.z += dt * 0.12;
      ringOuter2.rotation.z -= dt * 0.09;

      currentRotX += (targetRotX - currentRotX) * 0.04;
      currentRotY += (targetRotY - currentRotY) * 0.04;
      core.rotation.x = 0.25 + currentRotX;
      core.rotation.y = currentRotY;

      const posAttr = particleGeo.attributes.position;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const idx = i * 3 + 1;
        posAttr.array[idx] += Math.sin(clock.elapsedTime * 0.2 + i) * speeds[i] * dt * 0.6;
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    }

    function start() {
      if (rafId === null && isVisible) {
        if (prefersReducedMotion) {
          renderStatic();
        } else {
          clock.getDelta();
          rafId = requestAnimationFrame(tick);
        }
      }
    }

    function stop() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    start();

    /* ---------------------------------------------------------------
       Pause when off-screen or tab hidden (performance)
    --------------------------------------------------------------- */
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
            if (isVisible) start();
            else stop();
          });
        },
        { threshold: 0.05 }
      );
      io.observe(heroSection);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else start();
    });

    /* ---------------------------------------------------------------
       Resize handling
    --------------------------------------------------------------- */
    let resizeTimer;
    window.addEventListener(
      'resize',
      () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          layoutCore();
          if (prefersReducedMotion) renderStatic();
        }, 120);
      },
      { passive: true }
    );

    // Recalculate once more after fonts/layout settle.
    window.addEventListener('load', () => layoutCore());
  }
}
