// Monochrome 3D Particle Sculpture & Interactive Wave Field
// Inspired by dhvanil.in's minimalist black particle canvas, elevated into WebGL 3D.

(function () {
  const canvas = document.getElementById("bg-3d");
  if (!canvas) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const pointer = {
    x: 0,
    y: 0,
    tx: 0,
    ty: 0,
    scroll: 0,
    active: false
  };

  window.addEventListener("pointermove", (e) => {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.ty = -(e.clientY / window.innerHeight) * 2 + 1;
    pointer.active = true;
  }, { passive: true });

  window.addEventListener("pointerleave", () => {
    pointer.active = false;
  }, { passive: true });

  window.addEventListener("scroll", () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    pointer.scroll = Math.min(1, Math.max(0, window.scrollY / max));
  }, { passive: true });

  function initThree() {
    if (typeof window.THREE === "undefined") return false;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
      });
    } catch {
      return false;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x09090b, 0.042);

    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 80);
    camera.position.set(0, 0.4, 11.5);

    const group = new THREE.Group();
    scene.add(group);

    // 1. Fibonacci Particle Sphere (matte architectural monochrome, cursor-reactive)
    const count = 2200;
    const basePositions = new Float32Array(count * 3);
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const radius = 2.65;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;

      // Subtle layered shell variation for crisp depth
      const r = radius + (i % 17 === 0 ? 0.22 : (i % 7 === 0 ? -0.14 : 0));
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.cos(phi);
      const z = r * Math.sin(phi) * Math.sin(theta);

      basePositions[i3] = positions[i3] = x;
      basePositions[i3 + 1] = positions[i3 + 1] = y;
      basePositions[i3 + 2] = positions[i3 + 2] = z;

      // Restraint: pure zinc-to-white tonal ramp
      const shade = 0.52 + 0.48 * Math.abs(Math.cos(phi * 1.5));
      colors[i3] = shade;
      colors[i3 + 1] = shade;
      colors[i3 + 2] = Math.min(1, shade + 0.03);
    }

    const sphereGeo = new THREE.BufferGeometry();
    sphereGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    sphereGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const sphereMat = new THREE.PointsMaterial({
      size: 0.038,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      depthWrite: false
    });

    const spherePoints = new THREE.Points(sphereGeo, sphereMat);
    group.add(spherePoints);

    // 2. Subtle inner geodesic structural wireframe (very low opacity)
    const innerGeo = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.75, 1));
    const innerMat = new THREE.LineBasicMaterial({
      color: 0xa1a1aa,
      transparent: true,
      opacity: 0.09
    });
    const innerWire = new THREE.LineSegments(innerGeo, innerMat);
    group.add(innerWire);

    // 3. Precision hairline orbital rings (matte silver)
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(3.25, 0.006, 8, 160),
      new THREE.MeshBasicMaterial({ color: 0x71717a, transparent: true, opacity: 0.22 })
    );
    ring1.rotation.x = Math.PI * 0.42;
    ring1.rotation.y = 0.28;
    group.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.75, 0.004, 8, 160),
      new THREE.MeshBasicMaterial({ color: 0x52525b, transparent: true, opacity: 0.16 })
    );
    ring2.rotation.x = -Math.PI * 0.34;
    ring2.rotation.y = -0.45;
    group.add(ring2);

    // 4. Minimalist ambient topographic dot plane far beneath
    const gx = 42;
    const gz = 26;
    const planeCount = gx * gz;
    const planePos = new Float32Array(planeCount * 3);
    const planeBaseY = new Float32Array(planeCount);
    let idx = 0;
    for (let ix = 0; ix < gx; ix++) {
      for (let iz = 0; iz < gz; iz++) {
        const x = (ix - gx / 2) * 0.65;
        const z = (iz - gz / 2) * 0.65 - 2;
        const y = -4.3;
        planePos[idx * 3] = x;
        planePos[idx * 3 + 1] = y;
        planePos[idx * 3 + 2] = z;
        planeBaseY[idx] = y;
        idx++;
      }
    }
    const planeGeo = new THREE.BufferGeometry();
    planeGeo.setAttribute("position", new THREE.BufferAttribute(planePos, 3));
    const planeMat = new THREE.PointsMaterial({
      color: 0x71717a,
      size: 0.032,
      transparent: true,
      opacity: 0.28,
      depthWrite: false
    });
    const dotPlane = new THREE.Points(planeGeo, planeMat);
    scene.add(dotPlane);

    function onResize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener("resize", onResize);

    // Temp vectors for cursor repulsion in local sphere space
    const rayVec = new THREE.Vector3();
    const localCursor = new THREE.Vector3();
    const tmpPos = new THREE.Vector3();

    let last = performance.now();
    let t = 0;

    function animate(now) {
      requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!prefersReduced) t += dt;

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      const isDesktop = window.innerWidth >= 960;
      const s = pointer.scroll;

      // Keep the sculpture framed cleanly on the right of the hero,
      // then gently fade/recede as the reader scrolls into dense content.
      const targetX = isDesktop ? 2.85 + s * 1.4 : 0;
      const targetY = isDesktop ? 0.15 - s * 0.7 : 0.85;
      const targetScale = isDesktop ? 1.0 - s * 0.18 : 0.68;

      group.position.x += (targetX - group.position.x) * 0.05;
      group.position.y += (targetY - group.position.y) * 0.05;
      const curScale = group.scale.x + (targetScale - group.scale.x) * 0.05;
      group.scale.setScalar(curScale);

      // Dim subtly past the hero so body typography stays razor sharp
      const heroFade = Math.max(0.18, 1 - s * 1.35);
      sphereMat.opacity = 0.88 * heroFade;
      ring1.material.opacity = 0.24 * heroFade;
      ring2.material.opacity = 0.16 * heroFade;
      innerMat.opacity = 0.09 * heroFade;

      group.rotation.y = t * 0.11 + pointer.x * 0.25 + s * 1.1;
      group.rotation.x = pointer.y * 0.14 + Math.sin(t * 0.2) * 0.05;
      innerWire.rotation.y = -t * 0.14;
      ring1.rotation.z = t * 0.08;
      ring2.rotation.z = -t * 0.06;

      // Subtle tactile cursor repulsion on the 3D sphere dots (dhvanil.in nod)
      if (!prefersReduced) {
        const posAttr = sphereGeo.attributes.position;
        const arr = posAttr.array;

        if (pointer.active && s < 0.45) {
          rayVec.set(pointer.tx, pointer.ty, 0.5).unproject(camera);
          const dir = rayVec.sub(camera.position).normalize();
          const dist = (0 - camera.position.z) / dir.z;
          localCursor.copy(camera.position).add(dir.multiplyScalar(dist));
          group.worldToLocal(localCursor);
        } else {
          localCursor.set(999, 999, 999);
        }

        for (let i = 0; i < count; i++) {
          const i3 = i * 3;
          const bx = basePositions[i3];
          const by = basePositions[i3 + 1];
          const bz = basePositions[i3 + 2];

          // Gentle organic breathing wave
          const wave = Math.sin(t * 1.1 + bx * 0.9 + by * 0.7) * 0.045;
          let tx = bx * (1 + wave * 0.22);
          let ty = by * (1 + wave * 0.22);
          let tz = bz * (1 + wave * 0.22);

          if (pointer.active && s < 0.45) {
            const dx = tx - localCursor.x;
            const dy = ty - localCursor.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 1.35) {
              const force = (1 - Math.sqrt(d2) / Math.sqrt(1.35)) * 0.65;
              const len = Math.max(0.01, Math.sqrt(d2));
              tx += (dx / len) * force;
              ty += (dy / len) * force;
              tmpPos.set(tx, ty, tz);
              tz += force * 0.35;
            }
          }

          arr[i3] += (tx - arr[i3]) * 0.12;
          arr[i3 + 1] += (ty - arr[i3 + 1]) * 0.12;
          arr[i3 + 2] += (tz - arr[i3 + 2]) * 0.12;
        }
        posAttr.needsUpdate = true;

        // Subtle undulating horizon dot plane
        const pAttr = planeGeo.attributes.position;
        const pArr = pAttr.array;
        for (let i = 0; i < planeCount; i++) {
          const p3 = i * 3;
          const x = pArr[p3];
          const z = pArr[p3 + 2];
          pArr[p3 + 1] =
            planeBaseY[i] +
            Math.sin(x * 0.35 + t * 0.65) * 0.18 +
            Math.cos(z * 0.4 + t * 0.5) * 0.14;
        }
        pAttr.needsUpdate = true;
      }

      camera.position.x += (pointer.x * 0.32 - camera.position.x) * 0.04;
      camera.position.y += (0.4 + pointer.y * 0.2 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    }

    requestAnimationFrame(animate);
    return true;
  }

  // Clean monochrome Canvas 2D fallback if WebGL is unavailable
  function initFallback() {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    const pts = [];
    for (let i = 0; i < 420; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 420);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      pts.push({
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.cos(phi),
        z: Math.sin(phi) * Math.sin(theta)
      });
    }

    let t = 0;
    function frame() {
      requestAnimationFrame(frame);
      t += 0.004;
      ctx.clearRect(0, 0, w, h);
      const cx = w >= 960 ? w * 0.72 : w * 0.5;
      const cy = h * 0.5;
      const scale = Math.min(w, h) * 0.28;
      const ry = t + pointer.x * 0.25;
      const rx = pointer.y * 0.16;
      const alphaScale = Math.max(0.18, 1 - pointer.scroll * 1.2);

      pts.forEach((p) => {
        const x1 = p.x * Math.cos(ry) - p.z * Math.sin(ry);
        const z1 = p.z * Math.cos(ry) + p.x * Math.sin(ry);
        const y2 = p.y * Math.cos(rx) - z1 * Math.sin(rx);
        const z2 = z1 * Math.cos(rx) + p.y * Math.sin(rx);
        const fov = 3.5 / (3.5 + z2);
        const sx = cx + x1 * scale * fov;
        const sy = cy + y2 * scale * fov;
        ctx.fillStyle = `rgba(228, 228, 231, ${(0.25 + 0.55 * fov) * alphaScale})`;
        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(0.9, 1.8 * fov), 0, Math.PI * 2);
        ctx.fill();
      });
    }
    frame();
  }

  if (!initThree()) {
    initFallback();
  }
})();
