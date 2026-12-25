// Custom GLSL Monochrome 3D Particle Sculpture & Telemetry Globe
// Built with GPU vertex/fragment shaders: anti-aliased circular points,
// Fresnel rim depth shading, organic surface flow, cursor repulsion, and click ripple.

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
    active: false,
    rippleTime: -10,
    rippleOrigin: [0, 0, 1]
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

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x09090b, 0.04);

    const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 80);
    camera.position.set(0, 0.35, 11.4);

    const group = new THREE.Group();
    scene.add(group);

    // 1. Fibonacci Particle Sphere with Custom GLSL ShaderMaterial
    const count = 3600;
    const positions = new Float32Array(count * 3);
    const normals = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    const sizes = new Float32Array(count);
    const radius = 2.62;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;

      const nx = Math.sin(phi) * Math.cos(theta);
      const ny = Math.cos(phi);
      const nz = Math.sin(phi) * Math.sin(theta);

      // Subtle layered shell depth for sculptural volume
      const shell = i % 23 === 0 ? 1.075 : i % 11 === 0 ? 0.94 : 1.0;
      const r = radius * shell;

      positions[i3] = nx * r;
      positions[i3 + 1] = ny * r;
      positions[i3 + 2] = nz * r;

      normals[i3] = nx;
      normals[i3 + 1] = ny;
      normals[i3 + 2] = nz;

      seeds[i] = (i * 1.6180339) % 1.0;
      sizes[i] = i % 23 === 0 ? 1.55 : i % 5 === 0 ? 1.2 : 0.9;
    }

    const sphereGeo = new THREE.BufferGeometry();
    sphereGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    sphereGeo.setAttribute("aNormal", new THREE.BufferAttribute(normals, 3));
    sphereGeo.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    sphereGeo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

    const uniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: dpr },
      uOpacity: { value: 1.0 },
      uCursor: { value: new THREE.Vector3(99, 99, 99) },
      uCursorStrength: { value: 0.0 },
      uRippleTime: { value: -10.0 },
      uRippleOrigin: { value: new THREE.Vector3(0, 0, 1) }
    };

    const vertexShader = /* glsl */ `
      attribute vec3 aNormal;
      attribute float aSeed;
      attribute float aSize;

      uniform float uTime;
      uniform float uPixelRatio;
      uniform vec3 uCursor;
      uniform float uCursorStrength;
      uniform float uRippleTime;
      uniform vec3 uRippleOrigin;

      varying float vShade;
      varying float vHighlight;

      void main() {
        vec3 p = position;
        vec3 n = normalize(aNormal);

        // Smooth GPU surface flow (topographic harmonic wave)
        float flow = sin(n.x * 3.1 + uTime * 0.72) *
                     cos(n.y * 2.8 - uTime * 0.58) *
                     sin(n.z * 3.4 + uTime * 0.45);
        float micro = sin(uTime * 1.1 + aSeed * 6.28318) * 0.028;
        p += n * (flow * 0.145 + micro);

        // Click shockwave ripple propagating across sphere surface
        float rippleAge = uTime - uRippleTime;
        float rippleBoost = 0.0;
        if (rippleAge > 0.0 && rippleAge < 2.2) {
          float angDist = acos(clamp(dot(n, normalize(uRippleOrigin)), -1.0, 1.0));
          float wavePos = rippleAge * 1.65;
          float band = exp(-pow((angDist - wavePos) * 5.2, 2.0));
          float fade = (1.0 - rippleAge / 2.2);
          p += n * (band * fade * 0.24);
          rippleBoost = band * fade;
        }

        // Tactile cursor repulsion (dhvanil.in signature interaction in 3D)
        vec3 toPoint = p - uCursor;
        float dist = length(toPoint);
        float repelRadius = 1.45;
        float repel = 0.0;
        if (dist < repelRadius && dist > 0.001) {
          repel = pow(1.0 - dist / repelRadius, 1.8) * uCursorStrength;
          p += normalize(toPoint) * repel * 0.72;
          p += n * repel * 0.18;
        }

        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        // Compute view-space Fresnel rim lighting for sculptural 3D volume
        vec3 viewNormal = normalize(normalMatrix * n);
        vec3 viewDir = normalize(-mvPosition.xyz);
        float ndotv = dot(viewNormal, viewDir);
        float front = smoothstep(-0.85, 0.75, ndotv);
        float rim = pow(1.0 - clamp(abs(ndotv), 0.0, 1.0), 2.1);

        vShade = mix(0.16, 0.92, front * 0.78 + rim * 0.65);
        vHighlight = clamp(repel * 1.15 + rippleBoost * 0.9 + rim * 0.28, 0.0, 1.0);

        float baseSize = (18.5 * aSize + rippleBoost * 7.0 + repel * 6.5) * uPixelRatio;
        gl_PointSize = clamp(baseSize / -mvPosition.z, 1.2, 14.0);
      }
    `;

    const fragmentShader = /* glsl */ `
      uniform float uOpacity;
      varying float vShade;
      varying float vHighlight;

      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float d = length(uv);
        if (d > 0.5) discard;

        // Crisp anti-aliased dot with subtle soft core
        float alpha = smoothstep(0.5, 0.16, d);
        float core = smoothstep(0.28, 0.0, d) * 0.22;

        // Pure architectural monochrome (zinc-silver to crisp white)
        vec3 baseCol = mix(vec3(0.58, 0.59, 0.63), vec3(0.98, 0.98, 1.0), vShade);
        vec3 finalCol = mix(baseCol, vec3(1.0), vHighlight * 0.75 + core);

        gl_FragColor = vec4(finalCol, alpha * vShade * uOpacity);
      }
    `;

    const sphereMat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false
    });

    const spherePoints = new THREE.Points(sphereGeo, sphereMat);
    group.add(spherePoints);

    // 2. Subtle inner precision wireframe core (very low opacity)
    const innerGeo = new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.52, 1));
    const innerMat = new THREE.LineBasicMaterial({
      color: 0xa1a1aa,
      transparent: true,
      opacity: 0.08
    });
    const innerWire = new THREE.LineSegments(innerGeo, innerMat);
    group.add(innerWire);

    // 3. Precision engineering gimbal rings (latitude/meridian arcs)
    function createArcRing(r, rx, ry, color, opacity) {
      const mesh = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.0055, 8, 180),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity })
      );
      mesh.rotation.x = rx;
      mesh.rotation.y = ry;
      group.add(mesh);
      return mesh;
    }

    const ringOuter = createArcRing(3.18, Math.PI * 0.43, 0.26, 0x71717a, 0.24);
    const ringMid = createArcRing(3.58, -Math.PI * 0.31, -0.44, 0x52525b, 0.16);
    const ringEquinox = createArcRing(2.86, Math.PI * 0.5, 0.0, 0xa1a1aa, 0.1);

    // 4. Subtle orbital reference ticks (4 tiny nodes on outer gimbal ring)
    const tickMat = new THREE.MeshBasicMaterial({
      color: 0xe4e4e7,
      transparent: true,
      opacity: 0.55
    });
    const ticks = [];
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 10), tickMat);
      dot.position.set(Math.cos(a) * 3.18, Math.sin(a) * 3.18, 0);
      ringOuter.add(dot);
      ticks.push(dot);
    }

    // 5. Minimalist topographic dot horizon plane with round shader points
    const gx = 46;
    const gz = 28;
    const planeCount = gx * gz;
    const planePos = new Float32Array(planeCount * 3);
    let idx = 0;
    for (let ix = 0; ix < gx; ix++) {
      for (let iz = 0; iz < gz; iz++) {
        planePos[idx * 3] = (ix - gx / 2) * 0.62;
        planePos[idx * 3 + 1] = -4.25;
        planePos[idx * 3 + 2] = (iz - gz / 2) * 0.62 - 2.0;
        idx++;
      }
    }
    const planeGeo = new THREE.BufferGeometry();
    planeGeo.setAttribute("position", new THREE.BufferAttribute(planePos, 3));

    const planeUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: dpr }
    };
    const planeMat = new THREE.ShaderMaterial({
      uniforms: planeUniforms,
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vAlpha;
        void main() {
          vec3 p = position;
          float wave = sin(p.x * 0.34 + uTime * 0.55) * 0.19 +
                       cos(p.z * 0.38 + uTime * 0.44) * 0.15;
          p.y += wave;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          float distFade = smoothstep(26.0, 6.0, -mv.z);
          vAlpha = distFade * 0.28;
          gl_PointSize = clamp((13.0 * uPixelRatio) / -mv.z, 1.0, 4.5);
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float a = smoothstep(0.5, 0.12, d);
          gl_FragColor = vec4(0.63, 0.63, 0.67, a * vAlpha);
        }
      `,
      transparent: true,
      depthWrite: false
    });
    const dotPlane = new THREE.Points(planeGeo, planeMat);
    scene.add(dotPlane);

    // Click ripple on sphere surface
    const rayVec = new THREE.Vector3();
    const localCursor = new THREE.Vector3();

    window.addEventListener("pointerdown", (e) => {
      if (pointer.scroll > 0.45) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      rayVec.set(nx, ny, 0.5).unproject(camera);
      const dir = rayVec.sub(camera.position).normalize();
      const dist = (0 - camera.position.z) / dir.z;
      const hit = camera.position.clone().add(dir.multiplyScalar(dist));
      group.worldToLocal(hit);
      if (hit.length() < 4.5) {
        hit.normalize();
        uniforms.uRippleOrigin.value.copy(hit);
        uniforms.uRippleTime.value = uniforms.uTime.value;
      }
    }, { passive: true });

    function onResize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener("resize", onResize);

    let last = performance.now();
    let t = 0;
    let cursorSmooth = 0;

    function animate(now) {
      requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!prefersReduced) t += dt;

      uniforms.uTime.value = t;
      planeUniforms.uTime.value = t;

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      const isDesktop = window.innerWidth >= 960;
      const s = pointer.scroll;

      const targetX = isDesktop ? 2.85 + s * 1.35 : 0;
      const targetY = isDesktop ? 0.12 - s * 0.65 : 0.8;
      const targetScale = isDesktop ? 1.0 - s * 0.18 : 0.68;

      group.position.x += (targetX - group.position.x) * 0.05;
      group.position.y += (targetY - group.position.y) * 0.05;
      const curScale = group.scale.x + (targetScale - group.scale.x) * 0.05;
      group.scale.setScalar(curScale);

      // Gentle dim past the hero so editorial copy stays crystal clear
      const heroFade = Math.max(0.18, 1 - s * 1.32);
      uniforms.uOpacity.value = heroFade;
      ringOuter.material.opacity = 0.24 * heroFade;
      ringMid.material.opacity = 0.16 * heroFade;
      ringEquinox.material.opacity = 0.1 * heroFade;
      innerMat.opacity = 0.08 * heroFade;
      tickMat.opacity = 0.55 * heroFade;

      group.rotation.y = t * 0.095 + pointer.x * 0.22 + s * 1.05;
      group.rotation.x = pointer.y * 0.12 + Math.sin(t * 0.18) * 0.05;
      innerWire.rotation.y = -t * 0.13;
      innerWire.rotation.x = t * 0.06;
      ringOuter.rotation.z = t * 0.09;
      ringMid.rotation.z = -t * 0.06;
      ringEquinox.rotation.z = t * 0.04;

      // Update cursor uniform smoothly in local sphere coordinates
      const wantStrength = pointer.active && s < 0.45 && !prefersReduced ? 1.0 : 0.0;
      cursorSmooth += (wantStrength - cursorSmooth) * 0.1;
      uniforms.uCursorStrength.value = cursorSmooth;

      if (cursorSmooth > 0.01) {
        rayVec.set(pointer.tx, pointer.ty, 0.5).unproject(camera);
        const dir = rayVec.sub(camera.position).normalize();
        const dist = (0 - camera.position.z) / dir.z;
        localCursor.copy(camera.position).add(dir.multiplyScalar(dist));
        group.worldToLocal(localCursor);
        uniforms.uCursor.value.lerp(localCursor, 0.22);
      }

      camera.position.x += (pointer.x * 0.28 - camera.position.x) * 0.04;
      camera.position.y += (0.35 + pointer.y * 0.18 - camera.position.y) * 0.04;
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
