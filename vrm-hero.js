/* ==========================================================================
   Consistency English — VRM في الصفحة
   بيحمّل شخصية VRM ويعرضها بحركة idle، وبيسيب المكان فاضي لو أي حاجة فشلت
   (مفيش WebGL، الملف مش موجود، أو الشبكة وقعت) — الصفحة ما تتكسرش أبدًا.

   الاستخدام:
     <div id="hero-vrm" data-model="yara"></div>
     <script type="importmap"> ... three + addons ... </script>
     <script type="module" src="./js/vrm-hero.js"></script>

   الموديلات في window.CE_VRM (js/vrm-config.js): كل صف فيه id والملف
   والمقاس والكاميرا. صف جديد = شخصية جديدة، من غير كود.
   ========================================================================== */

/* الموديلات الافتراضية: الصفحة مش مضطرة تعرّفها. window.CE_VRM لو موجود
   بيغلب، وإلا دي اللي بتشتغل. */
const STARTED = new WeakSet();
/* كل عنصر عنده دالة تحرير للموديل اللي جواه، عشان التبديل ينضّف
   الكانفس القديم بدل ما يتراكم. */
const HOSTS = new Map();

const DEFAULT_VRM = {
  models: [
    { id: 'omar', file: './assets/vrm/omar.vrm' },
    { id: 'yara', file: './assets/vrm/yara.vrm' },
    { id: 'nour', file: './assets/nour/nour.vrm?v=33' }
  ]
};

function cfg() {
  const custom = window.CE_VRM;
  if (custom && custom.models && custom.models.length) return custom;
  return DEFAULT_VRM;
}

function pickModel(id) {
  const list = (cfg().models || []);
  for (const m of list) if (m.id === id) return m;
  /* مش معروف؟ نور، الافتراضية، مش أول واحدة في القايمة */
  for (const m of list) if (m.id === 'nour') return m;
  return list[0] || null;
}

function reduced() {
  return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

/* WebGL قبل أي تحميل: لو مش موجود، مفيش داعي نحمّل 5 ميجا */
function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch (e) { return false; }
}

const REG = new Map();

/* الأطقم = مواد جوه نفس الملف: بنبدّل خريطة اللون بس، وإعدادات التوون
   بتفضل زي ما هي عشان الشكل ما يتغيّرش. ولو الطقم فيه مجسمات زيادة
   (سيلويت) بنخفي/نظهر المجسمات بالاسم. */
window.CEVrm = {
  ready: (id) => REG.has(id),
  register(id, rec) { if (rec && rec.vrm) { REG.set(id, rec); return true; } return false; },
  slots(id) {
    const rec = REG.get(id);
    if (!rec) return [];
    return Object.keys(rec.mats).filter((n) => /TOPS|BOTTOMS|SHOES/i.test(n));
  },
  /* slotMap: { tops: 'url', bottoms: 'url', shoes: 'url' } */
  swap(id, slotMap) {
    const rec = REG.get(id);
    if (!rec || !slotMap) return false;
    const T = rec.THREE;
    const loader = new T.TextureLoader();
    Object.keys(slotMap).forEach((slot) => {
      const url = slotMap[slot];
      const key = Object.keys(rec.mats).find((n) => n.toUpperCase().indexOf(slot.toUpperCase()) > -1);
      const mat = key ? rec.mats[key] : null;
      if (!mat || !url) return;
      loader.load(url, (tex) => {
        tex.colorSpace = T.SRGBColorSpace;
        tex.flipY = false;
        mat.map = tex;
        mat.needsUpdate = true;
      });
    });
    return true;
  },
  /* الأطقم = مجسمات جوه نفس الملف: بنخلي واحد ظاهر والباقي مخفي.
     slot: Tops / Bottoms / Shoes، index: 1 (الأساسي) أو 2 أو 3.
     لو السلوت فيه _01_ بس، بنسيبه زي ما هو. */
  equip(id, slot, index) {
    const rec = REG.get(id);
    if (!rec) return false;
    const token = '_' + String(slot || '').toLowerCase() + '_';
    const want = token + String(index || 1).padStart(2, '0') + '_';
    let seen = 0, shown = 0;
    /* الاسم على المادة مش على الميش. ممنوع نلمس mesh.visible: ميش الجسم
       نفسه شايل الجلد والتوب والشوز والشعر، وإخفاؤه يخفيهم معاه. */
    rec.vrm.scene.traverse((o) => {
      if (!o.isMesh && !o.isSkinnedMesh) return;
      const list = Array.isArray(o.material) ? o.material : [o.material];
      list.forEach((m) => {
        if (!m || !m.name) return;
        const lower = String(m.name).toLowerCase();
        if (lower.indexOf(token) === -1) return;
        seen += 1;
        const on = lower.indexOf(want) > -1;
        m.visible = on;
        if (on) shown += 1;
      });
    });
    if (seen < 2) return false;          /* السلوت فيه بديل واحد بس */
    const vis = new Set();
    rec.vrm.scene.traverse((o) => {
      if (!o.isMesh && !o.isSkinnedMesh) return;
      const list = Array.isArray(o.material) ? o.material : [o.material];
      list.forEach((m) => {
        if (!m || !m.name || m.visible === false) return;
        const lower = String(m.name).toLowerCase();
        if (lower.indexOf(token) === -1) return;
        const hit = lower.match(new RegExp(token + '([0-9]{2})_'));
        if (hit) vis.add(hit[1]);
      });
    });
    return vis.size === 1 && vis.has(String(index || 1).padStart(2, '0'));
  },
  equipped(id, slot) {
    const rec = REG.get(id);
    if (!rec) return 0;
    const token = '_' + String(slot || '').toLowerCase() + '_';
    let idx = 0;
    rec.vrm.scene.traverse((o) => {
      if (!o.isMesh && !o.isSkinnedMesh) return;
      const list = Array.isArray(o.material) ? o.material : [o.material];
      list.forEach((m) => {
        if (!m || !m.name || m.visible === false) return;
        const lower = String(m.name).toLowerCase();
        if (lower.indexOf(token) === -1) return;
        const hit = lower.match(/_([0-9]{2})_[a-z]+$/);
        if (hit) idx = parseInt(hit[1], 10);
      });
    });
    return idx;
  },

  /* مجسمات زيادة في نفس الملف (سيلويت): اسمها وبتظهر أو تختفي */
  setMeshes(id, names, visible) {
    const rec = REG.get(id);
    if (!rec) return false;
    const want = (names || []).map((n) => String(n).toLowerCase());
    rec.vrm.scene.traverse((o) => {
      if (!o.isMesh) return;
      const name = String(o.name || '').toLowerCase();
      const mat = o.material && o.material.name ? String(o.material.name).toLowerCase() : '';
      if (want.indexOf(name) > -1 || want.indexOf(mat) > -1) o.visible = visible !== false;
    });
    return true;
  }
};

async function show(host, model) {
  /* أسماء مجردة، والـimport map في الصفحة هو اللي بيحدد النسخ — كده three
     واحدة بس في الصفحة، وthree-vrm بيستخدم نفس النسخة. */
  const THREE = await import('three');
  const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
  const { VRMLoaderPlugin, VRMUtils } = await import('@pixiv/three-vrm');

  const scene = new THREE.Scene();
  /* كاميرا أورثوغرافيك: الإطار هو طول الشخصية بالظبط، فالقدمين على
     حد الصورة السفلي والراس على حدها العلوي — من غير تخمين مسافة. */
  const FOV = 30;
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.05, 50);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearAlpha(0);
  if (model.unlit) {
    /* موادها unlit: مفيش لمبة بتأثر فيها، فالتون هو اللي بيتحكم في اللون */
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.toneMappingExposure = 1;
  }
  /* أي كانفس قديم في نفس العنصر بيتشال قبل ما نحط الجديد */
  Array.prototype.forEach.call(host.querySelectorAll('canvas'), (c) => { try { c.remove(); } catch (e) {} });
  host.appendChild(renderer.domElement);

  const hemi = new THREE.HemisphereLight(0xffffff, 0x223344, 2.1);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xffffff, 1.5);
  key.position.set(1.2, 2.4, 2.0);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x9ec9ff, 0.7);
  rim.position.set(-1.6, 1.2, -1.4);
  scene.add(rim);

  const loader = new GLTFLoader();
  loader.register((parser) => new VRMLoaderPlugin(parser));

  const gltf = await loader.loadAsync(model.file);
  const vrm = gltf.userData.vrm;
  if (!vrm) throw new Error('not a VRM');

  /* ممنوع الدمج: combineSkeletons وremoveUnnecessaryVertices بيلمّوا مجسمات
     اللبس في ميش واحد، وده بيمسح بدائل الطقم (3 بدائل بقوا ميش واحد باسم
     _02_). الأطقم بتتبدّل بالظهور، فلازم تفضل منفصلة. */
  vrm.scene.rotation.y = Math.PI;   /* VRM بيبص للكاميرا من ضهره */

  scene.add(vrm.scene);

  const mats = {};
  vrm.scene.traverse((o) => {
    if (!o.isMesh || !o.material) return;
    const list = Array.isArray(o.material) ? o.material : [o.material];
    list.forEach((m) => { if (m && m.name) mats[m.name] = m; });
  });
  REG.set(model.id, { vrm, THREE, mats });

  /* الملفات ملهاش أنيميشن، ووضعها الأصلي T-pose. بننزّل الإيدين لوضع
     طبيعي (A-pose) مرة واحدة، والـidle بعد كده بيتنفّس حواليه. */
  if (vrm.humanoid && vrm.humanoid.getNormalizedBoneNode) {
    const bone = (n) => vrm.humanoid.getNormalizedBoneNode(n);
    const lua = bone('leftUpperArm'), rua = bone('rightUpperArm');
    const lla = bone('leftLowerArm'), rla = bone('rightLowerArm');
    const lh = bone('leftHand'), rh = bone('rightHand');
    if (lua) { lua.rotation.set(0.06, 0.10, 1.12); }
    if (rua) { rua.rotation.set(0.06, -0.10, -1.12); }
    if (lla) { lla.rotation.set(0, 0, 0.16); }
    if (rla) { rla.rotation.set(0, 0, -0.16); }
    if (lh) { lh.rotation.set(0, 0, 0.06); }
    if (rh) { rh.rotation.set(0, 0, -0.06); }
  }

  /* المقاس من الصندوق الحقيقي بعد ما الوضع اتظبط: بنطبّع الطول لوحدة
     واحدة، والقدمين على y=0، والكاميرا بتغطي 0..1 بالظبط. */
  vrm.scene.updateMatrixWorld(true);
  /* الصندوق الهندسي مش هو الجسم المرسوم: الـskinned mesh بيترسم من عظام
     السكلتون بعد ما بتتحوّل بمصفوفة الميش نفسه، وsetFromObject بيقيس
     الجيومتري في وضع الـbind. النتيجة: الجسم المرسوم بيطلع واطي عن
     الصندوق بحوالي نص طول، فالشخصية بتترسم في نص الكادر السفلي ومقطوعة.
     الحل: SkinnedMesh.computeBoundingBox بيقيس الوضع الحالي بعد الـskin. */
  vrm.scene.updateMatrixWorld(true);

  /* موديل VRM بيخبّي الهدوم البديلة بعقد معمول لها scale = 0. الصفر ده بيخلي
     inverse bind matrix بتاعة الـskinned mesh مفردة (singular)، فـBox3 على
     المشهد كله بيرجع NaN، والشخصية بتتحط بـNaN وتهبط وحدة كاملة. يارا وعمر
     عندهم عقد بـscale صفر، ونور لأ. بنشيل كل عقدة واقعة تحت scale صفر وقت
     قياس الصندوق، وبعدين بنرجّعها بالظبط مكانها. */
  const parked = [];
  vrm.scene.traverse((o) => {
    if (o === vrm.scene || !o.parent) return;
    const ws = o.getWorldScale(new THREE.Vector3());
    if (ws.x === 0 || ws.y === 0 || ws.z === 0) parked.push(o);
  });
  const putBack = [];
  parked.forEach((o) => {
    const parent = o.parent;
    const index = parent ? parent.children.indexOf(o) : -1;
    if (index < 0) return;
    parent.children.splice(index, 1);
    o.parent = null;
    putBack.push([parent, o, index]);
  });

  const box = new THREE.Box3().setFromObject(vrm.scene);
  const drawn = new THREE.Box3();
  let anyDrawn = false;
  vrm.scene.traverse((o) => {
    if (!o.isSkinnedMesh || typeof o.computeBoundingBox !== 'function') return;
    o.computeBoundingBox();
    if (!o.boundingBox) return;
    const b = o.boundingBox.clone().applyMatrix4(o.matrixWorld);
    if (anyDrawn) drawn.union(b); else { drawn.copy(b); anyDrawn = true; }
  });

  /* العقد ترجع مكانها قبل أي حاجة تانية. */
  putBack.forEach((entry) => {
    const parent = entry[0], node = entry[1], index = entry[2];
    parent.children.splice(index, 0, node);
    node.parent = parent;
  });

  const useDrawn = anyDrawn && isFinite(drawn.min.y) && isFinite(drawn.max.y) && (drawn.max.y - drawn.min.y) > 0.2;
  const src = useDrawn ? drawn : box;
  /* ممنوع نحط الشخصية بـNaN: لو مفيش صندوق سليم، بنستخدم طول إنسان عادي
     عشان تترسم واقفة على رجليها بدل ما تختفي. */
  const usable = isFinite(src.min.x) && isFinite(src.max.x) &&
                 isFinite(src.min.y) && isFinite(src.max.y) &&
                 (src.max.y - src.min.y) > 0.01;
  const rawH = usable ? Math.max(0.2, src.max.y - src.min.y) : 1.7;
  const scale = 1 / rawH;
  vrm.scene.scale.setScalar(scale);
  vrm.scene.position.y = usable ? -src.min.y * scale : 0;
  vrm.scene.position.x = usable ? -((src.min.x + src.max.x) / 2) * scale : 0;
  vrm.scene.updateMatrixWorld(true);

  /* عرض الشخصية بعد التطبيع. ممنوع نستخدم صندوق الموديل كله: الإيدين في
     وضع A مفرودة، فالعرض بيطلع أكبر من الجسم بكتير والكاميرا بتبعد
     والشخصية بتطلع صغيرة في نص الكادر. بنستخدم عرض الكتفين التقريبي. */
  const modelW = 0.62;

  function resize() {
    const w = host.clientWidth || 1;
    const h = host.clientHeight || 1;
    renderer.setSize(w, h, false);
    const aspect = w / h;
    /* مسافة الكاميرا من هندسة مش من أرقام: الطول 1 (من y=0 لـ y=1)،
       والمسافة اللي تخلي الطول ده يغطي الشاشة كلها + 6% هامش. ولو العرض
       أضيق من الطول بنبعد لحد ما العرض كله يبان. */
    const t = Math.tan((FOV / 2) * Math.PI / 180);
    /* bust: من الوسط لفوق عشان الوش يملأ الصندوق والإيدين تفضل في الكادر */
    const bust = model.framing === 'bust';
    const frac = bust ? 0.58 : 0.94;
    /* الكادر الحقيقي = ضعف (0.5*frac*margin) حوالي 1.03، فمركزه لازم
       يبقى 0.5 عشان الجسم (0..1) يقع جواه بالكامل. الـmid القديم 0.47
       كان بيقص 3% من فوق (قمة الراس) ويسيب فراغ تحت. */
    const mid = bust ? 0.74 : 0.5;
    const margin = bust ? 1.06 : 1.10;
    const dH = (0.5 * frac * margin) / t;
    const dW = (0.5 * modelW * margin * (bust ? 1.35 : 1)) / (t * aspect);
    const d = Math.max(dH, dW);
    camera.aspect = aspect;
    camera.position.set(0, mid, d);
    camera.lookAt(0, mid, 0);
    camera.updateProjectionMatrix();
  }
  resize();
  const ro = (window.ResizeObserver) ? new ResizeObserver(resize) : null;
  if (ro) ro.observe(host); else window.addEventListener('resize', resize);

  /* idle: تنفّس هادي + ميل بسيط + الـspring bones بتتحدّث كل فريم */
  const clock = new THREE.Clock();
  let alive = true;
  let visible = true;
  const sway = model.sway == null ? 0.03 : model.sway;

  function frame() {
    if (!alive) return;
    /* الصفحة بتغيّر مقاس المكان بعد الرسم الأول، فبنطابق كل فريم */
    const w = host.clientWidth || 1, h = host.clientHeight || 1;
    if (Math.abs(renderer.domElement.width / (renderer.getPixelRatio() || 1) - w) > 1 ||
        Math.abs(renderer.domElement.height / (renderer.getPixelRatio() || 1) - h) > 1) {
      resize();
    }
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    if (visible && !reduced()) {
      if (vrm.humanoid && vrm.humanoid.getNormalizedBoneNode) {
        const hips = vrm.humanoid.getNormalizedBoneNode('hips');
        const spine = vrm.humanoid.getNormalizedBoneNode('spine');
        if (hips) {
          hips.rotation.y = Math.sin(t * 0.35) * sway * 0.6;
          hips.position.y = Math.sin(t * 0.9) * 0.006;
        }
        if (spine) {
          spine.rotation.x = Math.sin(t * 0.9 + 0.6) * 0.012;
          spine.rotation.z = Math.sin(t * 0.35) * sway * 0.4;
        }
      }
      if (vrm.update) vrm.update(dt);
      renderer.render(scene, camera);
    }
    requestAnimationFrame(frame);
  }
  frame();

  /* بلاش شغل وانت مش شايف */
  if (window.IntersectionObserver) {
    new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
    }, { threshold: 0.05 }).observe(host);
  }
  document.addEventListener('visibilitychange', () => {
    visible = document.visibilityState === 'visible';
  });

  host.setAttribute('data-vrm', 'ready');
  host.setAttribute('data-model', model.id);
  try {
    document.dispatchEvent(new CustomEvent('ce:vrm-ready', { detail: { id: model.id } }));
  } catch (e) {}

  return function dispose() {
    alive = false;
    if (ro) ro.disconnect();
    try { renderer.dispose(); } catch (e) {}
    try { host.removeChild(renderer.domElement); } catch (e) {}
  };
}

/* مفيش تحميل قبل أول رسم: بنستنى load + وقت فاضي، وبعدها بنحمّل
   الشخصية لما مكانها يقرّب من الشاشة. */
function whenIdle(fn) {
  /* مؤقت عادي مش requestIdleCallback: الوقت الفاضي مش مضمون ييجي،
     والمهم إن التحميل يبدأ بعد أول رسم. */
  setTimeout(fn, 1200);
}

function whenVisible(host, cb) {
  if (!('IntersectionObserver' in window)) return cb();
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { io.disconnect(); cb(); }
  }, { rootMargin: '240px' });
  io.observe(host);
}

/* الشخصيات اللي ليها إطارات 2D — الـVRM مش بيتحمّل لهم. */
var VRM_2D_IDS = ['nour', 'omar', 'yara'];

async function loadOne(host, forceId) {
  /* حارس: أكتر من مسار بينادي التحميل (المراقب + pick)، والقصر ده بيمنع
     كانفس تاني يتراكم جوه نفس العنصر. */
  /* data-vrm على .ce-3d بيحطه الويدجت نفسه، فمش دليل إن احنا بدأنا.
     الحارس الحقيقي: كل عنصر بيتحمّل مرة واحدة من عندنا. */
  if (STARTED.has(host)) return;
  /* نقطة التحميل الوحيدة. البوابة هنا كمان عشان أي مسار جديد يتضاف بعد كده
     ما يقدرش يحمّل شخصية والمساعد مقفول. */
  if (!assistantEnabled()) return;
  STARTED.add(host);
  /* .ce-3d بيبقى مخفي وهو فاضي (:empty)، فبنظهره عشان يبقى ليه مقاس */
  if (!host.clientWidth || !host.clientHeight) { try { host.style.display = 'block'; } catch (e) {} }
  const wanted = forceId || host.getAttribute('data-model') ||
    (function () { try { return localStorage.getItem('ce.assistant.id') || ''; } catch (e) { return ''; } })() ||
    ((document.getElementById('ce-companion') || {}).dataset || {}).character || 'nour';
  const model = pickModel(wanted);
  if (!model || !model.file) { host.setAttribute('data-vrm', 'none'); return; }
  /* نور بقت 2D: مش محتاجة VRM، وده بيوفّر تحميل الموديل في الركن */
  /* الـVRM بيشتغل بس للشخصيات اللي مش في قايمة الـ2D. أي شخصية 2D جديدة
     تتضاف للقايمة دي وخلاص، من غير ما نلمس الشرط. */
  if (VRM_2D_IDS.indexOf(model.id) > -1) { host.setAttribute('data-vrm', 'none'); return; }
  host.setAttribute('data-vrm-model', model.id);
  host.setAttribute('data-vrm', 'loading');
  try {
    const dispose = await show(host, model);
    try { HOSTS.set(host, dispose); } catch (e) {}
  } catch (err) {
    /* أي فشل: بنسيب المكان فاضي والموقع شغال زي ما هو */
    host.setAttribute('data-vrm', 'failed');
    try { console.warn('VRM failed:', model.id, err && err.message ? err.message : err); } catch (e) {}
  }
}

/* البوابة بتتقري في كل مرة، مش مرة واحدة: لو المساعد اتقفل والصفحة مفتوحة،
   المراقب اللي تحت لازم يبطل يحمّل أي شخصية جديدة. */
function assistantEnabled() {
  try { return localStorage.getItem('ce.assistant') === '1'; } catch (e) { return false; }
}

/* التفعيل من المتجر بينادي الدالة دي بعد ما يكتب المفاتيح: الموديل
   بيتبدّل في نفس الصفحة من غير ريلود، والقديم بيتحرر. */
window.CEVRMRefresh = function (id) {
  if (!assistantEnabled()) return false;
  let want = '';
  try { want = String(id || localStorage.getItem('ce.assistant.id') || '').toLowerCase(); } catch (e) { want = ''; }
  if (!want) {
    try { want = String((document.getElementById('ce-companion') || {}).dataset.character || 'nour'); } catch (e) { want = 'nour'; }
  }
  const targets = Array.from(document.querySelectorAll('[data-model], .ce-3d'));
  targets.forEach((host) => {
    /* ركن المساعد بياخد المفعّلة دايمًا. عناصر الهيرو ليها شخصيتها
       المكتوبة، وبنحمّلها بس لو لسه ما اتحمّلتش. */
    const isSlot = host.classList.contains('ce-3d');
    const own = host.getAttribute('data-model');
    const next = isSlot ? want : (own || want);
    if (isSlot && own !== next) host.setAttribute('data-model', next);
    const loaded = host.getAttribute('data-vrm-model');
    const st = host.getAttribute('data-vrm');
    if (loaded === next && (st === 'ready' || st === 'loading')) return;
    const dispose = HOSTS.get(host);
    if (dispose) { try { dispose(); } catch (e) {} HOSTS.delete(host); }
    STARTED.delete(host);
    host.removeAttribute('data-vrm');
    host.removeAttribute('data-vrm-model');
    loadOne(host, next);
  });
  return targets.length > 0;
};

async function boot() {
  document.documentElement.setAttribute('data-vrm-boot', '1');

  /* مفيش أي موديل تلاتي الأبعاد بيتحمّل لوحده. المساعد لازم المستخدم
     يشغّله بنفسه (ce.assistant = '1')، وساعتها موديل واحد بس.
     البوابة دي أول حاجة في boot عن قصد: المراقب اللي تحت بيحمّل أي عنصر
     [data-model] يتضاف للصفحة، فلو كان فوق البوابة كان أي عنصر جديد
     هيحمّل شخصية والمساعد مقفول. */
  if (!assistantEnabled()) return;
  /* الويدجت بتضيف عنصر [data-model] بعد ما اللودر بيبدأ (وبتضيفه في
     .ce-3d)، فمن غير المراقبة دي الموديل بيتحط في عنصر مش موجود والصور
     المسطحة تفضل ظاهرة. بنراقب أي عنصر جديد وبنحمّله زي أي عنصر تاني. */
  try {
    const mo = new MutationObserver((muts) => {
      if (!assistantEnabled()) return;
      muts.forEach((mu) => {
        Array.prototype.forEach.call(mu.addedNodes || [], (n) => {
          if (!n || n.nodeType !== 1) return;
          const list = [];
          if (n.matches && n.matches('[data-model], .ce-3d')) list.push(n);
          if (n.querySelectorAll) Array.prototype.forEach.call(n.querySelectorAll('[data-model]'), (h) => list.push(h));
          list.forEach((h) => { if (!h.getAttribute('data-vrm')) loadOne(h); });
        });
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
  } catch (e) { /* متصفح قديم: العناصر الموجودة بس */ }

  /* عنصر الويدجت بييجي .ce-3d من غير data-model، فبنعتبره عنصر
     للشخصية الحالية (أو نور لو مفيش). */
  const hosts = Array.from(document.querySelectorAll('[data-model], .ce-3d'));
  document.documentElement.setAttribute('data-vrm-hosts', String(hosts.length));
  if (!hosts.length) return;
  if (!hasWebGL()) {
    hosts.forEach((h) => h.setAttribute('data-vrm', 'no-webgl'));
    return;
  }
  /* الصفحة بتعيد رسم الهيرو أكتر من مرة (بعد تسجيل الدخول مثلًا)،
     فاللي بيبدأ التحميل لازم يشتغل على العناصر الجديدة كمان. */
  const pick = () => {
    if (!assistantEnabled()) return;
    Array.from(document.querySelectorAll('[data-model], .ce-3d')).forEach((host) => {
      const st = host.getAttribute('data-vrm');
      if (st === 'loading' || st === 'ready' || st === 'failed' || st === 'none') return;
      let started = false;
      const go = () => { if (started) return; started = true; loadOne(host); };
      host.setAttribute('data-vrm', 'wait');
      whenVisible(host, go);
      setTimeout(() => { if (host.getAttribute('data-vrm') === 'wait') go(); }, 2000);
    });
  };
  const start = () => {
    pick();
    if (!window.MutationObserver) return;
    let t = 0;
    new MutationObserver(() => {
      clearTimeout(t);
      t = setTimeout(pick, 400);
    }).observe(document.body, { childList: true, subtree: true });
  };
  const later = () => whenIdle(() => setTimeout(start, 300));
  if (document.readyState === 'complete') later();
  else window.addEventListener('load', later, { once: true });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
