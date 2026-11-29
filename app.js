
'use strict';

/* =========================================================
   MEDICAL LEARNING HUB
   Complete Updated Application Core
========================================================= */

const main = document.getElementById('main');
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const searchInput = document.getElementById('searchInput');

let currentView = 'home';
let searchResultsBox = null;
let favorites = JSON.parse(localStorage.getItem('mlh_favorites') || '[]');

/* =========================
   DEPARTMENTS
========================= */

const departments = [
 {id:'anatomy',ar:'التشريح',en:'Anatomy',icon:'♙',color:'#39d5ff',desc:'استكشف تركيب جسم الإنسان من المستوى الخلوي إلى أجهزة الجسم، مع أطلس تشريحي ومجسمات تفاعلية.',progress:28,tag:'3D EXPLORER'},
 {id:'physiology',ar:'وظائف الأعضاء',en:'Physiology',icon:'♡',color:'#ff7acb',desc:'تعلم آليات عمل أجهزة الجسم، التنظيم الحيوي، الرسوم المتحركة والمحاكاة الفسيولوجية.',progress:16,tag:'MECHANISMS'},
 {id:'pathology',ar:'علم الأمراض',en:'Pathology',icon:'◉',color:'#b28bff',desc:'فهم آليات المرض والتغيرات الخلوية والنسيجية، أطلس صور مرضية وحالات تعليمية.',progress:12,tag:'PATHOLOGY ATLAS'},
 {id:'pharmacology',ar:'علم الأدوية',en:'Pharmacology',icon:'⚕',color:'#6df1b6',desc:'تصنيف الأدوية، آليات العمل، الحرائك والديناميكا الدوائية والتداخلات والآثار الجانبية.',progress:22,tag:'DRUG MECHANISMS'},
 {id:'microbiology',ar:'الأحياء المجهرية',en:'Microbiology',icon:'♧',color:'#ffd06d',desc:'استكشف البكتيريا والفيروسات والفطريات والطفيليات والصور المجهرية والمختبر الافتراضي.',progress:8,tag:'MICROBE ATLAS'},
 {id:'biochemistry',ar:'الكيمياء الحيوية',en:'Biochemistry',icon:'⌬',color:'#72aaff',desc:'المسارات الأيضية، الجزيئات الحيوية، الإنزيمات والتفاعلات الكيميائية في الجسم.',progress:0,tag:'METABOLISM'},
 {id:'hematology',ar:'علم الدم',en:'Hematology',icon:'◌',color:'#ff8199',desc:'خلايا الدم، اضطرابات الدم، التخثر، صور الدم ومفاهيم التشخيص المخبري.',progress:0,tag:'BLOOD & COAGULATION'},
 {id:'immunology',ar:'علم المناعة',en:'Immunology',icon:'⛨',color:'#58e8dc',desc:'المناعة الفطرية والمكتسبة، الخلايا المناعية، الأجسام المضادة وآليات الاستجابة.',progress:0,tag:'IMMUNE SYSTEM'},
 {id:'clinical',ar:'الأمراض السريرية',en:'Clinical Medicine',icon:'☷',color:'#ffb86d',desc:'مبادئ التقييم السريري، التفكير الطبي، الفحوصات والحالات التعليمية متعددة التخصصات.',progress:0,tag:'CLINICAL LEARNING'}
];

/* =========================
   ANATOMY MODULES
========================= */

const anatomyModules = [
 ['Anatomical Position & Terms','الوضعية التشريحية والمصطلحات','🧭','مصطلحات الاتجاهات، المستويات، الحركات والوضعية القياسية.'],
 ['Levels of Organization','مستويات التنظيم','🧬','من المستوى الكيميائي والخلوي إلى الأنسجة والأعضاء والأجهزة.'],
 ['Human Body Systems','أجهزة جسم الإنسان','🫀','استكشاف أجهزة الجسم مع أعضاء كل جهاز.'],
 ['Body Regions','مناطق الجسم','🧍','الرأس والرقبة والصدر والبطن والحوض والأطراف.'],
 ['Body Cavities','تجاويف الجسم','🫁','التجاويف القحفية والعمودية والصدرية والبطنية والحوضية.'],
 ['Tissues','الأنسجة','🔬','الأنسجة الطلائية والضامة والعضلية والعصبية.'],
 ['Histology','علم الأنسجة','🔍','مكتبة شرائح مجهرية ووسوم وتكبير ومقارنة.'],
 ['Embryology','علم الأجنة','👶','التطور الجنيني وفق المراحل الزمنية.'],
 ['Surface Anatomy','التشريح السطحي','📍','العلامات السطحية وربطها بالتراكيب العميقة.'],
 ['Clinical Anatomy','التشريح السريري','🩺','ارتباطات تشريحية، إصابات، أعصاب وإجراءات سريرية تعليمية.'],
 ['3D Anatomy Center','مركز المجسمات ثلاثية الأبعاد','🧊','مجسمات الجسم والأعضاء مع أدوات العرض والتفاعل.'],
 ['Atlas & Image Library','الأطلس ومكتبة الصور','🖼️','صور تشريحية منظمة حسب الموضوع والمنطقة والجهاز.']
];

const systemList = [
 'Skeletal System|الجهاز الهيكلي|🦴',
 'Muscular System|الجهاز العضلي|💪',
 'Nervous System|الجهاز العصبي|🧠',
 'Cardiovascular System|القلب والأوعية|❤️',
 'Respiratory System|الجهاز التنفسي|🫁',
 'Digestive System|الجهاز الهضمي|🍽️',
 'Urinary System|الجهاز البولي|🫘',
 'Endocrine System|الغدد الصماء|🧪',
 'Reproductive System|الجهاز التناسلي|⚕️',
 'Lymphatic & Immune|اللمفاوي والمناعي|🛡️',
 'Integumentary System|الجهاز اللحافي|🧴',
 'Special Senses|الحواس الخاصة|👁️'
];

/* =========================
   MICROBIOLOGY
========================= */

const microModules = [
 ['Bacteriology','علم البكتيريا','🦠','Morphology, classification and bacterial structures.','bacteria'],
 ['Virology','علم الفيروسات','🧬','Virus structure, families and replication concepts.','virus'],
 ['Mycology','علم الفطريات','🍄','Yeasts, molds and fungal morphology.','fungi'],
 ['Parasitology','علم الطفيليات','🪱','Protozoa, helminths and life-cycle concepts.','parasite'],
 ['Microbial Identification','التعرف على الميكروبات','🔬','Educational identification based on selected characteristics.','bacteria'],
 ['Microscopy Atlas','أطلس الصور المجهرية','🧫','Microscopy gallery with zoom and annotations.','virus'],
 ['Virtual Microbiology Lab','المختبر الافتراضي','🧪','Safe simulated learning activities.','fungi'],
 ['Infectious Diseases','الأمراض المعدية','🩺','Pathogenesis, clinical features and diagnostics.','parasite'],
 ['Microbial Genetics','الوراثة الميكروبية','🧬','Genetic variation and broad molecular concepts.','virus'],
 ['Quiz & Clinical Cases','الاختبارات والحالات','📝','Knowledge checks and educational cases.','bacteria']
];

/* =========================
   HELPERS
========================= */

function header(ar,en,icon,desc){
 return `
 <div class="page-title">
  <div class="big-icon">${icon}</div>
  <div>
   <h1>${ar}</h1>
   <div class="english">${en}</div>
   <p>${desc}</p>
  </div>
 </div>`;
}

function card(d){
 return `
 <article class="dept-card" data-view="${d.id}"
 style="--accent:${d.color};--progress:${d.progress}%">
  <div class="card-top">
   <div class="dept-icon">${d.icon}</div>
   <span class="tag">${d.tag}</span>
  </div>
  <h3>${d.ar}</h3>
  <div class="english">${d.en}</div>
  <p>${d.desc}</p>
  <div class="progress-line"><span></span></div>
 </article>`;
}

function moduleCard(m){
 return `
 <article class="module-card" data-module="${m[0]}">
  <div class="m-icon">${m[2]}</div>
  <h3>${m[1]}</h3>
  <small>${m[0]}</small>
  <p>${m[3]}</p>
 </article>`;
}

function scrollTop(){
 window.scrollTo({top:0,behavior:'smooth'});
}

function closeModal(){
 modal?.classList.add('hidden');
}

function openModal(){
 modal?.classList.remove('hidden');
}

function safeText(value){
 return String(value ?? '');
}

function saveFavorites(){
 localStorage.setItem('mlh_favorites',JSON.stringify(favorites));
}

function toggleFavorite(name){
 if(favorites.includes(name)){
  favorites=favorites.filter(x=>x!==name);
 }else{
  favorites.push(name);
 }
 saveFavorites();
}

/* =========================
   HOME
========================= */

function renderHome(){
 main.innerHTML=`
 <section class="hero">
  <div class="hero-copy">
   <div class="eyebrow">MEDICAL LEARNING HUB · STUDENT PLATFORM</div>
   <h1>المنصة الطبية التعليمية</h1>
   <p>
    تعلم • استكشف • افهم • تدرب<br>
    <span dir="ltr">Learn · Explore · Understand · Practice</span><br>
    منصة تعليمية تفاعلية تجمع العلوم الطبية الأساسية والسريرية،
    الصور، المجسمات، الحالات والاختبارات في مكان واحد.
   </p>
   <div class="tool-row">
    <button class="tool-chip active" data-view="medicine">ابدأ كلية الطب / Start Medicine</button>
    <button class="tool-chip" data-view="library">المكتبة الطبية</button>
   </div>
  </div>
  <div class="hero-visual">
   <div class="orbit"></div>
   <div class="orbit two"></div>
   <div class="orb">🫀</div>
   <div class="hero-stat">مسارات تعليمية <strong>9+</strong></div>
  </div>
 </section>

 <div class="stats">
  <div class="stat-card"><div class="label">التخصصات والمسارات</div><strong>9 <em>مسارات</em></strong></div>
  <div class="stat-card"><div class="label">المحتوى التفاعلي</div><strong>3D + Atlas</strong><em>تصور تعليمي</em></div>
  <div class="stat-card"><div class="label">حالات تعليمية</div><strong>Clinical Cases</strong><em>قيد التطوير</em></div>
  <div class="stat-card"><div class="label">تقدم التعلم</div><strong>0%</strong><em>Demo Profile</em></div>
 </div>

 <div class="section-header">
  <div><h2>المسارات الطبية</h2><p>Medical Learning Paths</p></div>
  <button class="view-all" data-view="medicine">عرض كلية الطب ←</button>
 </div>

 <div class="grid-cards">${departments.map(card).join('')}</div>

 <div class="section-header">
  <div><h2>أدوات التعلم</h2><p>Student Learning Tools</p></div>
 </div>

 <div class="split">
  <div class="panel">
   <h3>متابعة التعلم · Learning Activity</h3>
   <div class="recent-list">
    <div class="recent-item"><div class="recent-icon">🧊</div><div><b>3D Anatomy Explorer</b><small>Interactive model concept</small></div></div>
    <div class="recent-item"><div class="recent-icon">🔬</div><div><b>Microscopy Atlas</b><small>Image exploration</small></div></div>
    <div class="recent-item"><div class="recent-icon">📝</div><div><b>Quiz & Exams</b><small>Practice and self-assessment</small></div></div>
   </div>
  </div>

  <div class="panel">
   <h3>الوصول السريع</h3>
   <div class="quick-tools">
    <button class="quick-tool" data-view="cases"><span>🩺</span>حالات سريرية</button>
    <button class="quick-tool" data-view="library"><span>📚</span>المكتبة</button>
    <button class="quick-tool" data-view="exams"><span>📝</span>الاختبارات</button>
    <button class="quick-tool" data-view="anatomy"><span>🧊</span>مجسمات 3D</button>
   </div>
  </div>
 </div>`;
}

/* =========================
   MEDICINE
========================= */

function renderMedicine(){
 main.innerHTML=`
 ${header('كلية الطب العام','GENERAL MEDICINE','✚','Basic & Clinical Medical Sciences — مركز علوم الطب الأساسية والسريرية')}

 <div class="feature-banner">
  <div class="feature-graphic">🧑‍⚕️</div>
  <div><h3>Medicine Learning Center</h3>
   <p>مسار متكامل يبدأ بالعلوم الأساسية ويصل إلى التعلم السريري. اختر المادة لفتح واجهتها التعليمية.</p>
  </div>
 </div>

 <div class="section-header"><div><h2>العلوم الأساسية والسريرية</h2><p>Basic & Clinical Medical Sciences</p></div></div>
 <div class="grid-cards">${departments.map(card).join('')}</div>
 <div class="notice">المحتوى العلمي الموسع، المصادر، المجسمات الأصلية والحالات الكاملة ستضاف تدريجياً.</div>`;
}

/* =========================
   ANATOMY
========================= */

function renderAnatomy(){
 main.innerHTML=`
 ${header('التشريح','ANATOMY','♙','Interactive Human Anatomy · مركز استكشاف تركيب جسم الإنسان')}

 <div class="feature-banner">
  <div class="feature-graphic">🧍</div>
  <div><h3>3D Anatomy Explorer</h3>
   <p>واجهة استكشاف جسم الإنسان والأجهزة والمناطق والطبقات. دوران 360° الحقيقي يحتاج مجسم 3D فعلي.</p>
  </div>
 </div>

 <div class="section-header"><div><h2>الرسم التشريحي التفاعلي</h2><p>Interactive Anatomy Illustration · Demo</p></div></div>

 <div class="anatomy-viewer" id="viewer">
  <div class="viewer-label">ANATOMY ILLUSTRATION · DRAG TO ROTATE · DEMO</div>

  <div class="body-silhouette" id="bodyModel">
   <svg class="human-svg" viewBox="0 0 220 480" role="img">
    <g id="layer-skin" class="anatomy-layer skin-layer">
     <circle cx="110" cy="48" r="32"/>
     <path d="M80 83 Q110 72 140 83 L153 171 Q148 190 136 195 L143 255 L158 385 L137 385 L110 274 L83 385 L62 385 L77 255 L84 195 Q70 190 67 171 Z"/>
     <path d="M70 104 L35 205 L49 215 L87 135 M150 104 L185 205 L171 215 L133 135"/>
    </g>
    <g id="layer-skeleton" class="anatomy-layer skeleton-layer">
     <path d="M110 84 L110 242 M92 112 L128 112 M91 139 L129 139 M91 166 L129 166 M92 193 L128 193 M93 220 L127 220 M110 240 L78 320 M110 240 L142 320 M78 320 L67 382 M142 320 L153 382" fill="none" stroke="#e7edf5" stroke-width="8" stroke-linecap="round"/>
     <circle cx="110" cy="48" r="25" fill="none" stroke="#e7edf5" stroke-width="7"/>
     <path d="M82 98 Q110 80 138 98 L137 190 Q110 205 83 190 Z" fill="none" stroke="#e7edf5" stroke-width="5"/>
    </g>
    <g id="layer-muscles" class="anatomy-layer muscle-layer">
     <path d="M85 91 Q70 98 75 137 L92 159 L100 118 Z M135 91 Q150 98 145 137 L128 159 L120 118 Z M87 164 Q110 148 133 164 L130 225 Q110 238 90 225 Z M83 245 L98 260 L85 322 L72 380 L60 380 L68 318 Z M137 245 L122 260 L135 322 L148 380 L160 380 L152 318 Z" fill="#e65c6e" opacity=".82"/>
    </g>
    <g id="layer-organs" class="anatomy-layer organ-layer">
     <path d="M88 132 Q72 114 78 150 Q83 172 102 171 L110 153 Z M132 132 Q148 114 142 150 Q137 172 118 171 L110 153 Z" fill="#db6575"/>
     <path d="M102 182 Q89 173 90 190 Q96 207 109 205 Q122 211 132 194 Q132 178 118 182 L110 189 Z" fill="#b95b9b"/>
     <ellipse cx="110" cy="225" rx="22" ry="16" fill="#bd8556"/>
    </g>
   </svg>
  </div>

  <div class="viewer-controls">
   <button id="rotateBtn">↻ 360° Rotation</button>
   <button id="zoomIn">＋ Zoom</button>
   <button id="zoomOut">－ Zoom</button>
   <button id="resetModel">Reset</button>
  </div>
 </div>

 <div class="viewer-side">
  <div class="panel">
   <h3>Layers · الطبقات التشريحية</h3>
   <div class="layer-list">
    <label class="layer-toggle"><input type="checkbox" checked data-layer="layer-skin">Skin · الجلد</label>
    <label class="layer-toggle"><input type="checkbox" checked data-layer="layer-skeleton">Skeleton · العظام</label>
    <label class="layer-toggle"><input type="checkbox" checked data-layer="layer-muscles">Muscles · العضلات</label>
    <label class="layer-toggle"><input type="checkbox" checked data-layer="layer-organs">Organs · الأعضاء</label>
   </div>
   <div class="notice">الطبقات تعمل على الرسم التوضيحي الحالي.</div>
  </div>

  <div class="panel">
   <h3>Viewer Tools · أدوات العرض</h3>
   <div class="quick-tools">
    <button class="quick-tool" id="frontView"><span>◉</span>Front View</button>
    <button class="quick-tool" id="backView"><span>◉</span>Back View</button>
    <button class="quick-tool" id="transparent"><span>◌</span>Transparency</button>
    <button class="quick-tool" id="fullscreen"><span>⛶</span>Full Screen</button>
   </div>
  </div>
 </div>

 <div class="section-header"><div><h2>محتويات Anatomy</h2><p>Explore the Anatomy Curriculum</p></div></div>
 <div class="module-grid">${anatomyModules.map(moduleCard).join('')}</div>

 <div class="section-header"><div><h2>أجهزة الجسم</h2><p>Human Body Systems</p></div></div>

 <div class="topic-list">
 ${systemList.map(x=>{
  const [en,ar,icon]=x.split('|');
  return `<div class="topic-row" data-module="${en}"><span>${icon} ${ar}</span><small>${en}</small></div>`;
 }).join('')}
 </div>

 <div class="notice">ملاحظة: هذا الرسم تجريبي. سنستبدله بالمجسمات والصور التي اعتمدتها.</div>`;

 bindViewer();
}

function bindViewer(){
 const model=document.getElementById('bodyModel');
 const viewer=document.getElementById('viewer');
 if(!model||!viewer)return;

 let zoom=1,rotation=0,drag=false,lastX=0,lastY=0,verticalRotation=0;

 const apply=()=>{
  model.style.transform=`perspective(900px) rotateX(${verticalRotation}deg) rotateY(${rotation}deg) scale(${zoom})`;
 };

 document.querySelectorAll('[data-layer]').forEach(input=>{
  input.addEventListener('change',()=>{
   const layer=document.getElementById(input.dataset.layer);
   if(layer)layer.style.display=input.checked?'':'none';
  });
 });

 viewer.addEventListener('pointerdown',e=>{
  if(e.target.closest('button'))return;
  drag=true;lastX=e.clientX;lastY=e.clientY;
  viewer.setPointerCapture?.(e.pointerId);
 });

 viewer.addEventListener('pointermove',e=>{
  if(!drag)return;
  rotation+=(e.clientX-lastX)*.8;
  verticalRotation+=(e.clientY-lastY)*.35;
  verticalRotation=Math.max(-30,Math.min(30,verticalRotation));
  lastX=e.clientX;lastY=e.clientY;apply();
 });

 const stop=()=>drag=false;
 viewer.addEventListener('pointerup',stop);
 viewer.addEventListener('pointercancel',stop);
 viewer.addEventListener('lostpointercapture',stop);

 document.getElementById('rotateBtn').onclick=()=>{rotation+=360;apply();};
 document.getElementById('zoomIn').onclick=()=>{zoom=Math.min(2.2,zoom+.12);apply();};
 document.getElementById('zoomOut').onclick=()=>{zoom=Math.max(.55,zoom-.12);apply();};
 document.getElementById('resetModel').onclick=()=>{zoom=1;rotation=0;verticalRotation=0;model.style.opacity='1';apply();};
 document.getElementById('frontView').onclick=()=>{rotation=0;verticalRotation=0;apply();};
 document.getElementById('backView').onclick=()=>{rotation=180;verticalRotation=0;apply();};
 document.getElementById('transparent').onclick=()=>{model.style.opacity=model.style.opacity==='0.5'?'1':'0.5';};
 document.getElementById('fullscreen').onclick=()=>viewer.requestFullscreen?.();
 apply();
}

/* =========================
   PHYSIOLOGY
========================= */

function renderPhysiology(){
 const m=[
 ['Cell Physiology','فسيولوجيا الخلية','🧬','Membrane transport, signaling and cellular homeostasis.'],
 ['Blood Physiology','فسيولوجيا الدم','🩸','Blood components, functions and regulation.'],
 ['Nerve & Muscle','الأعصاب والعضلات','⚡','Excitability, action potentials, synapses and contraction.'],
 ['Cardiovascular','القلب والأوعية','❤️','Cardiac cycle, circulation and blood pressure.'],
 ['Respiratory','التنفس','🫁','Ventilation, gas exchange and respiratory control.'],
 ['Renal','فسيولوجيا الكلية','🫘','Filtration, reabsorption, secretion and fluid balance.'],
 ['Gastrointestinal','الجهاز الهضمي','🍽️','Motility, digestion, absorption and regulation.'],
 ['Endocrine','الغدد الصماء','🧪','Hormones and feedback systems.'],
 ['Reproductive','التكاثر','⚕️','Reproductive physiology and hormonal cycles.'],
 ['Nervous System','الجهاز العصبي','🧠','Central and peripheral nervous system functions.'],
 ['Special Senses','الحواس','👁️','Vision, hearing, balance, taste and smell.'],
 ['Homeostasis','التوازن الداخلي','⚖️','Integrated regulation of body systems.']
 ];
 main.innerHTML=`
 ${header('وظائف الأعضاء','PHYSIOLOGY','♡','Human Body Functions & Mechanisms')}
 <div class="feature-banner"><div class="feature-graphic">❤️</div><div><h3>Physiology Mechanism Explorer</h3><p>محاكاة توضيحية للآليات الفسيولوجية والرسوم البيانية والتوازن الداخلي.</p></div></div>
 <div class="section-header"><div><h2>المحاور الرئيسية</h2><p>Physiology Modules</p></div></div>
 <div class="module-grid">${m.map(moduleCard).join('')}</div>`;
}

/* =========================
   PATHOLOGY
========================= */

function renderPathology(){
 const m=[
 ['General Pathology','علم الأمراض العام','🔬','Cell injury, adaptation, inflammation, healing and neoplasia.'],
 ['Systemic Pathology','أمراض الأجهزة','🫀','Disease patterns organized by organ systems.'],
 ['Histopathology','علم الأمراض النسيجي','🧫','Microscopic morphology and tissue pathology.'],
 ['Cytopathology','علم الأمراض الخلوي','🔍','Cellular morphology and cytological concepts.'],
 ['Hematopathology','أمراض الدم','🩸','Blood, marrow and lymphoid pathology.'],
 ['Molecular Pathology','الأمراض الجزيئية','🧬','Molecular mechanisms and diagnostic concepts.'],
 ['Pathology Atlas','أطلس الأمراض','🖼️','Normal-versus-pathological comparisons.'],
 ['Clinical Cases','الحالات المرضية','🩺','Educational cases and reasoning.'],
 ['Quiz & Exams','الاختبارات','📝','Image-based and knowledge assessment.']
 ];
 main.innerHTML=`
 ${header('علم الأمراض','PATHOLOGY','◉','Disease Mechanisms · Morphology · Pathology Atlas')}
 <div class="feature-banner"><div class="feature-graphic">🔬</div><div><h3>Pathology Image & Disease Explorer</h3><p>مساحة تعليمية لفهم آليات المرض ومقارنة الطبيعي والمرضي والصور المجهرية.</p></div></div>
 <div class="section-header"><div><h2>محاور علم الأمراض</h2><p>Pathology Modules</p></div></div>
 <div class="module-grid">${m.map(moduleCard).join('')}</div>
 <div class="notice">المحتوى تعليمي ولا يستخدم لتشخيص الحالات الحقيقية.</div>`;
}

/* =========================
   PHARMACOLOGY
========================= */

function renderPharmacology(){
 const m=[
 ['General Pharmacology','علم الأدوية العام','💊','Principles and drug concepts.'],
 ['Drug Classification','تصنيف الأدوية','🧩','Organized drug classes.'],
 ['Pharmacokinetics (PK)','الحرائك الدوائية','⚗️','Absorption, distribution, metabolism and excretion.'],
 ['Pharmacodynamics (PD)','الديناميكا الدوائية','🎯','Drug effects, receptors and dose-response.'],
 ['Mechanisms of Action','آليات العمل','🧬','Conceptual drug targets and pathways.'],
 ['Drug Interactions','التداخلات الدوائية','↔️','Educational interaction concepts.'],
 ['Adverse Effects','الآثار الجانبية','⚠️','Adverse reactions and safety concepts.'],
 ['Clinical Pharmacology','علم الأدوية السريري','🩺','Clinical use concepts and monitoring.'],
 ['Drug Atlas','أطلس الأدوية','📚','Drug profiles and comparisons.'],
 ['Clinical Cases & Quiz','حالات واختبارات','📝','Educational scenarios and self-assessment.']
 ];
 main.innerHTML=`
 ${header('علم الأدوية','PHARMACOLOGY','⚕','Drugs · Mechanisms · Therapeutics')}
 <div class="feature-banner"><div class="feature-graphic">💊</div><div><h3>Drug Mechanism Explorer</h3><p>التصنيف، آليات العمل، PK/PD، التداخلات والآثار الجانبية. القسم مخصص للتعلم وليس لتقديم وصفات.</p></div></div>
 <div class="section-header"><div><h2>محاور علم الأدوية</h2><p>Pharmacology Modules</p></div></div>
 <div class="module-grid">${m.map(moduleCard).join('')}</div>`;
}

/* =========================
   MICROBIOLOGY
========================= */

function renderMicrobiology(){
 main.innerHTML=`
 ${header('الأحياء المجهرية','MICROBIOLOGY','♧','Microorganisms · Microscopy · Infectious Disease Learning')}
 <div class="feature-banner"><div class="feature-graphic">🦠</div><div><h3>Microbiology Atlas & Virtual Lab</h3><p>استكشاف الكائنات الدقيقة وتصنيفها وصورها ومفاهيم التشخيص. المختبر الافتراضي محاكاة تعليمية آمنة.</p></div></div>
 <div class="section-header"><div><h2>المحاور الرئيسية</h2><p>Microbiology Learning Modules</p></div></div>
 <div class="module-grid">
 ${microModules.map(m=>`
  <article class="module-card microbe-card" data-module="${m[0]}">
   <div class="microbe-visual ${m[4]}">${m[2]}</div>
   <h3>${m[1]}</h3><small>${m[0]}</small><p>${m[3]}</p>
  </article>`).join('')}
 </div>
 <div class="section-header"><div><h2>استكشف بالتصنيف</h2><p>Explore Microbial Groups</p></div></div>
 <div class="topic-list">
 ${['Gram-positive bacteria|بكتيريا موجبة الغرام','Gram-negative bacteria|بكتيريا سالبة الغرام','Viruses|الفيروسات','Yeasts & Molds|الخمائر والعفن','Protozoa|الأوالي','Helminths|الديدان الطفيلية','Microscopy|المجهر','Laboratory Concepts|مفاهيم المختبر'].map(x=>{
  const [en,ar]=x.split('|');
  return `<div class="topic-row" data-module="${en}"><span>🔬 ${ar}</span><small>${en}</small></div>`;
 }).join('')}
 </div>
 <div class="notice">المختبر الافتراضي محاكاة تعليمية آمنة.</div>`;
}

/* =========================
   LIBRARY / CASES / EXAMS
========================= */

function renderGeneric(id){

 const pages={
  library:{
   ar:'المكتبة الطبية',en:'Medical Library',icon:'📚',
   desc:'مكتبة تعليمية تجمع المصادر والصور والأطالس والكتب الطبية.',
   modules:[
    ['Medical Books','الكتب الطبية','📚','Medical educational books and references.'],
    ['Medical Atlas','الأطلس الطبي','🖼️','Anatomical, pathological and medical atlases.'],
    ['Medical Images','الصور الطبية','🔬','Educational medical images and illustrations.'],
    ['3D Models','المجسمات ثلاثية الأبعاد','🧊','Interactive educational 3D models.'],
    ['Videos','الفيديوهات التعليمية','🎥','Educational medical videos.'],
    ['Saved Resources','المحفوظات','⭐','Your saved educational resources.']
   ]
  },
  cases:{
   ar:'الحالات السريرية',en:'Clinical Cases',icon:'🩺',
   desc:'التعلم من الحالات السريرية والتفكير الطبي خطوة بخطوة.',
   modules:[
    ['Cardiology Cases','حالات القلب','❤️','Educational cardiovascular cases.'],
    ['Respiratory Cases','حالات الجهاز التنفسي','🫁','Educational respiratory cases.'],
    ['Neurology Cases','حالات الجهاز العصبي','🧠','Educational neurological cases.'],
    ['Gastroenterology Cases','حالات الجهاز الهضمي','🍽️','Educational gastrointestinal cases.'],
    ['Renal Cases','حالات الكلى','🫘','Educational renal cases.'],
    ['Laboratory Cases','حالات المختبر','🧪','Laboratory interpretation learning cases.']
   ]
  },
  exams:{
   ar:'الاختبارات',en:'Quizzes & Exams',icon:'📝',
   desc:'اختبارات تعليمية ومراجعة ذاتية حسب المادة والتخصص.',
   modules:[
    ['Anatomy Quiz','اختبار التشريح','🦴','Anatomy knowledge assessment.'],
    ['Physiology Quiz','اختبار وظائف الأعضاء','❤️','Physiology knowledge assessment.'],
    ['Pathology Quiz','اختبار علم الأمراض','🔬','Pathology knowledge assessment.'],
    ['Pharmacology Quiz','اختبار علم الأدوية','💊','Pharmacology knowledge assessment.'],
    ['Microbiology Quiz','اختبار الأحياء المجهرية','🦠','Microbiology knowledge assessment.'],
    ['Mixed Medical Exam','اختبار طبي شامل','📋','Mixed medical knowledge assessment.']
   ]
  }
 };

 const page=pages[id];

 if(page){
  main.innerHTML=`
   ${header(page.ar,page.en,page.icon,page.desc)}
   <div class="feature-banner"><div class="feature-graphic">${page.icon}</div><div><h3>${page.en} Center</h3><p>${page.desc}</p></div></div>
   <div class="section-header"><div><h2>الأقسام</h2><p>Explore ${page.en}</p></div></div>
   <div class="module-grid">${page.modules.map(moduleCard).join('')}</div>`;
  return;
 }

 const d=departments.find(x=>x.id===id);

 if(!d){
  main.innerHTML=`
   ${header('صفحة غير متوفرة','PAGE NOT FOUND','⚠️','')}
   <div class="notice">هذه الصفحة غير موجودة حالياً.</div>`;
  return;
 }

 const m=[
 ['Overview','نظرة عامة','📘','Structured introduction and learning objectives.'],
 ['Learning Topics','الموضوعات','📑','Topic organization and study navigation.'],
 ['Visual Atlas','الأطلس البصري','🖼️','Images, diagrams and visual learning resources.'],
 ['Interactive Learning','التعلم التفاعلي','🧩','Interactive activities and guided learning.'],
 ['Clinical Cases','الحالات السريرية','🩺','Educational scenarios and reasoning.'],
 ['Quiz & Review','اختبارات ومراجعة','📝','Practice questions and review activities.']
 ];

 main.innerHTML=`
 ${header(d.ar,d.en,d.icon,d.desc)}
 <div class="feature-banner"><div class="feature-graphic">${d.icon}</div><div><h3>${d.en} Learning Center</h3><p>واجهة المسار التعليمي. سيتم إضافة المحتوى التفصيلي والصور والمراجع والمجسمات والأنشطة تدريجياً.</p></div></div>
 <div class="module-grid">${m.map(moduleCard).join('')}</div>`;
}

/* =========================
   NAVIGATION
========================= */

function renderView(id){
 currentView=id;

 document.querySelectorAll('.nav-item,.bottom-item')
  .forEach(b=>b.classList.toggle('active',b.dataset.view===id));

 switch(id){
  case 'home':renderHome();break;
  case 'medicine':renderMedicine();break;
  case 'anatomy':renderAnatomy();break;
  case 'physiology':renderPhysiology();break;
  case 'pathology':renderPathology();break;
  case 'pharmacology':renderPharmacology();break;
  case 'microbiology':renderMicrobiology();break;
  default:renderGeneric(id);
 }

 document.getElementById('sidebar')?.classList.remove('mobile-open');
 scrollTop();
}

/* =========================
   MODULE DETAILS
========================= */

const moduleDetails={
 'Skeletal System':{
  ar:'الجهاز الهيكلي',
  intro:'دراسة العظام والمفاصل والعلامات التشريحية والهيكل المحوري والطرفي.',
  topics:['Bone classification · تصنيف العظام','Axial skeleton · الهيكل المحوري','Appendicular skeleton · الهيكل الطرفي','Joints · المفاصل','Bone landmarks · العلامات العظمية','Clinical anatomy · التشريح السريري'],
  quiz:['Which division includes the skull and vertebral column?'],
  answers:['axial skeleton']
 },
 'Muscular System':{
  ar:'الجهاز العضلي',intro:'استكشاف العضلات حسب المنطقة والمنشأ والارتكاز والوظيفة والتعصيب.',
  topics:['Muscle types · أنواع العضلات','Regional groups · مجموعات العضلات','Origin & insertion · المنشأ والارتكاز','Action · الوظيفة','Innervation · التعصيب','Clinical anatomy · التشريح السريري'],
  quiz:['What is the relatively fixed attachment of a muscle called?'],answers:['origin']
 },
 'Nervous System':{
  ar:'الجهاز العصبي',intro:'التقسيم المركزي والطرفي، الأعصاب، المسارات والارتباطات التشريحية.',
  topics:['Central nervous system · المركزي','Peripheral nervous system · الطرفي','Brain · الدماغ','Spinal cord · الحبل الشوكي','Cranial nerves · الأعصاب القحفية','Clinical anatomy · التشريح السريري'],
  quiz:['Which structures form the central nervous system?'],answers:['brain and spinal cord']
 },
 'Cardiovascular System':{
  ar:'الجهاز القلبي الوعائي',intro:'القلب والأوعية الدموية والحجرات والصمامات والأوعية الكبرى والدوران.',
  topics:['Heart chambers · حجرات القلب','Valves · الصمامات','Great vessels · الأوعية الكبرى','Coronary circulation · الدوران التاجي','Systemic circulation · الدوران الجهازي','Clinical anatomy · التشريح السريري'],
  quiz:['How many chambers does the human heart have?'],answers:['four']
 },
 'Respiratory System':{
  ar:'الجهاز التنفسي',intro:'الطرق الهوائية والرئتان والغشاء الجنبي ومناطق تبادل الغازات.',
  topics:['Upper airway · الطرق العليا','Tracheobronchial tree · الشجرة القصبية','Lungs & lobes · الرئتان والفصوص','Pleura · غشاء الجنب','Thoracic anatomy · تشريح الصدر','Clinical anatomy · التشريح السريري'],
  quiz:['What is the membrane surrounding the lungs called?'],answers:['pleura']
 },
 'Digestive System':{
  ar:'الجهاز الهضمي',intro:'الجهاز الهضمي من الفم إلى القناة الشرجية والأعضاء الملحقة.',
  topics:['Oral cavity · التجويف الفموي','Esophagus · المريء','Stomach · المعدة','Small & large intestine · الأمعاء','Liver & pancreas · الكبد والبنكرياس','Clinical anatomy · التشريح السريري'],
  quiz:['Name one accessory digestive organ.'],answers:['liver']
 },
 'Urinary System':{
  ar:'الجهاز البولي',intro:'الكليتان والحالبان والمثانة والإحليل والعلاقات التشريحية.',
  topics:['Kidney anatomy · تشريح الكلية','Nephron · النفرون','Ureters · الحالبان','Urinary bladder · المثانة','Urethra · الإحليل','Clinical anatomy · التشريح السريري'],
  quiz:['Which structures carry urine from kidneys to bladder?'],answers:['ureters']
 },
 'Endocrine System':{
  ar:'جهاز الغدد الصماء',intro:'مواقع الغدد الصماء الرئيسية وعلاقاتها التشريحية.',
  topics:['Pituitary · النخامية','Thyroid · الدرقية','Parathyroids · جارات الدرق','Adrenal glands · الكظرية','Pancreatic islets · جزر البنكرياس','Clinical anatomy · التشريح السريري'],
  quiz:['Which gland lies in the anterior neck?'],answers:['thyroid']
 },
 'Reproductive System':{
  ar:'الجهاز التناسلي',intro:'التراكيب التناسلية الذكرية والأنثوية وعلاقاتها التشريحية.',
  topics:['Male anatomy · الذكري','Female anatomy · الأنثوي','Pelvic organs · أعضاء الحوض','Reproductive ducts · القنوات','Anatomical relationships · العلاقات','Clinical anatomy · التشريح السريري'],
  quiz:['Where are the ovaries located?'],answers:['pelvic cavity']
 },
 'Lymphatic & Immune':{
  ar:'الجهاز اللمفاوي والمناعي',intro:'الأعضاء اللمفاوية ومسارات اللمف والعلاقات التشريحية.',
  topics:['Lymph nodes · العقد','Lymphatic vessels · الأوعية','Thymus · الزعترية','Spleen · الطحال','Tonsils · اللوزتان','Clinical anatomy · التشريح السريري'],
  quiz:['Which organ filters blood and is part of the lymphatic system?'],answers:['spleen']
 },
 'Integumentary System':{
  ar:'الجهاز اللحافي',intro:'طبقات الجلد وملحقاته والبنية السطحية.',
  topics:['Epidermis · البشرة','Dermis · الأدمة','Subcutaneous tissue · تحت الجلد','Hair & nails · الشعر والأظافر','Skin glands · الغدد','Clinical anatomy · التشريح السريري'],
  quiz:['What is the outermost skin layer?'],answers:['epidermis']
 },
 'Special Senses':{
  ar:'الحواس الخاصة',intro:'التراكيب التشريحية للعين والأذن والشم والتذوق.',
  topics:['Eye · العين','Ear · الأذن','Visual pathways · المسارات البصرية','Auditory pathways · السمعية','Taste & smell · التذوق والشم','Clinical anatomy · التشريح السريري'],
  quiz:['Which structure focuses light onto the retina?'],answers:['lens']
 }
};

/* Anatomy module details */
Object.assign(moduleDetails,{
 'Anatomical Position & Terms':{
  ar:'الوضعية التشريحية والمصطلحات',intro:'تعلم الوضعية القياسية والاتجاهات والمستويات والحركات.',
  topics:['Standard position · الوضعية القياسية','Directional terms · الاتجاهات','Planes · المستويات','Movements · الحركات','Regional terms · المناطق','Practice · تدريب'],
  quiz:['Describe the standard anatomical position.'],
  answers:['standing upright facing forward arms at sides palms forward']
 },
 'Levels of Organization':{
  ar:'مستويات التنظيم',intro:'تدرج جسم الإنسان من الذرات والجزيئات إلى الخلايا والأنسجة والأعضاء والأجهزة.',
  topics:['Chemical · الكيميائي','Cellular · الخلوي','Tissue · الأنسجة','Organ · الأعضاء','Organ system · الأجهزة','Organism · الكائن'],
  quiz:['Which level is formed by multiple tissues working together?'],answers:['organ']
 },
 'Human Body Systems':{
  ar:'أجهزة جسم الإنسان',intro:'خريطة تعلم لأجهزة الجسم وأعضائها ووظائفها.',
  topics:systemList.map(x=>x.split('|')[1]),
  quiz:['Which system transports blood throughout the body?'],answers:['cardiovascular system']
 },
 'Body Regions':{
  ar:'مناطق الجسم',intro:'تقسيم الجسم إلى مناطق تشريحية.',
  topics:['Head · الرأس','Neck · الرقبة','Thorax · الصدر','Abdomen · البطن','Pelvis · الحوض','Upper limb · الطرف العلوي','Lower limb · الطرف السفلي'],
  quiz:['Which region contains the hip?'],answers:['pelvic region']
 },
 'Body Cavities':{
  ar:'تجاويف الجسم',intro:'التجاويف الرئيسية ومحتوياتها.',
  topics:['Cranial · القحفية','Vertebral · الفقرية','Thoracic · الصدرية','Pleural · الجنبية','Mediastinum · المنصف','Abdominal · البطنية','Pelvic · الحوضية'],
  quiz:['Where is the heart located?'],answers:['mediastinum']
 },
 'Tissues':{
  ar:'الأنسجة',intro:'الأنواع الأربعة الرئيسية للأنسجة.',
  topics:['Epithelial · الطلائي','Connective · الضام','Muscle · العضلي','Nervous · العصبي','Functions · الوظائف','Microscopic features · المجهرية'],
  quiz:['Name the four basic tissue types.'],answers:['epithelial connective muscle nervous']
 },
 'Histology':{
  ar:'علم الأنسجة',intro:'التعرف على الأنسجة المجهرية وخصائصها.',
  topics:['Microscope basics · المجهر','Tissue identification · تحديد الأنسجة','Epithelium · الطلائي','Connective tissue · الضام','Muscle tissue · العضلي','Nervous tissue · العصبي'],
  quiz:['What is histology the study of?'],answers:['tissues']
 },
 'Embryology':{
  ar:'علم الأجنة',intro:'مراحل التطور الجنيني والمفاهيم الأساسية.',
  topics:['Gametogenesis · الأمشاج','Fertilization · الإخصاب','Early development · التطور المبكر','Germ layers · الطبقات','Organogenesis · تكوين الأعضاء','Development · التطور'],
  quiz:['How many primary germ layers are formed?'],answers:['three']
 },
 'Surface Anatomy':{
  ar:'التشريح السطحي',intro:'ربط العلامات السطحية بالتراكيب التشريحية العميقة.',
  topics:['Surface landmarks · العلامات','Palpation · الجس','Thoracic landmarks · الصدر','Abdominal regions · البطن','Limb landmarks · الأطراف','Clinical correlations · ارتباطات'],
  quiz:['Surface anatomy relates landmarks to what?'],answers:['underlying anatomical structures']
 },
 'Clinical Anatomy':{
  ar:'التشريح السريري',intro:'ربط المعرفة التشريحية بالسيناريوهات السريرية التعليمية.',
  topics:['Anatomical correlations · ارتباطات','Nerve injury · الأعصاب','Vascular anatomy · الأوعية','Imaging · الصور','Procedural anatomy · الإجراءات','Clinical cases · الحالات'],
  quiz:['Why is clinical anatomy useful?'],answers:['apply anatomy clinically']
 },
 '3D Anatomy Center':{
  ar:'مركز المجسمات ثلاثية الأبعاد',intro:'مركز مخصص للمجسمات التشريحية التفاعلية.',
  topics:['Whole body · الجسم','Skeleton · الهيكل','Muscles · العضلات','Organs · الأعضاء','Layers · الطبقات','3D viewer · العارض'],
  quiz:['What formats are planned for 3D models?'],answers:['glb or gltf']
 },
 'Atlas & Image Library':{
  ar:'الأطلس ومكتبة الصور',intro:'مكتبة منظمة حسب المنطقة والجهاز والموضوع.',
  topics:['Regional atlas · المناطق','System atlas · الأجهزة','Histology · الأنسجة','Illustrations · الرسوم','Labels · التسميات','Favorites · المفضلة'],
  quiz:['How can atlas content be organized?'],answers:['by region and system']
 }
});

/* Microbiology module details */
Object.assign(moduleDetails,{
 'Bacteriology':{
  ar:'علم البكتيريا',intro:'الشكل والتصنيف والبنية والمفاهيم التعليمية للتعرف على البكتيريا.',
  topics:['Morphology · الشكل','Classification · التصنيف','Structures · البنية','Gram concept · الغرام','Identification overview · التعرف','Clinical relevance · الأهمية'],
  quiz:['What are common bacterial shapes?'],answers:['cocci bacilli spirals']
 },
 'Virology':{
  ar:'علم الفيروسات',intro:'بنية الفيروسات وتصنيفها ومفاهيم التكاثر والتفاعل مع المضيف.',
  topics:['Structure · البنية','Genome · الجينوم','Classification · التصنيف','Replication · التكاثر','Host interaction · المضيف','Clinical relevance · الأهمية'],
  quiz:['Are viruses cellular organisms?'],answers:['no']
 },
 'Mycology':{
  ar:'علم الفطريات',intro:'الخمائر والعفن والمورفولوجيا والتصنيف.',
  topics:['Yeasts · الخمائر','Molds · العفن','Morphology · الشكل','Classification · التصنيف','Microscopy · المجهر','Clinical relevance · الأهمية'],
  quiz:['What are two broad fungal forms?'],answers:['yeasts and molds']
 },
 'Parasitology':{
  ar:'علم الطفيليات',intro:'الأوالي والديدان الطفيلية والتصنيف ودورات الحياة.',
  topics:['Protozoa · الأوالي','Helminths · الديدان','Life cycles · دورات الحياة','Morphology · الشكل','Clinical relevance · الأهمية','Atlas · الأطلس'],
  quiz:['What are two broad parasite groups?'],answers:['protozoa and helminths']
 }
});

/* =========================
   MODULE MODAL
========================= */

function showModule(name){

 const d=moduleDetails[name]||{
  ar:name,
  intro:'مسار تعليمي مخصص لهذا الموضوع. سيتم إضافة المحتوى التفصيلي والمراجع والصور تدريجياً.',
  topics:['Introduction · مقدمة','Learning objectives · أهداف التعلم','Core concepts · المفاهيم','Visual resources · الموارد البصرية','Clinical relevance · الأهمية السريرية','Review & quiz · مراجعة'],
  quiz:['What is the main topic of this module?'],
  answers:[name.toLowerCase()]
 };

 const favoriteState=favorites.includes(name);

 modalContent.innerHTML=`
 <div class="eyebrow">MEDICAL LEARNING MODULE · INTERACTIVE</div>
 <h2>${safeText(name)}</h2>
 <h3>${safeText(d.ar)}</h3>
 <p>${safeText(d.intro)}</p>

 <button class="primary" id="favoriteModule">
  ${favoriteState?'★ إزالة من المفضلة':'☆ إضافة إلى المفضلة'}
 </button>

 <div class="module-detail-grid">
 ${d.topics.map((t,i)=>`
  <div class="detail-topic"><span>${String(i+1).padStart(2,'0')}</span>${safeText(t)}</div>
 `).join('')}
 </div>

 <section class="mini-quiz">
  <h3>Quick Review · مراجعة سريعة</h3>
  ${d.quiz.map((q,i)=>`
   <div class="quiz-q">
    <b>${safeText(q)}</b>
    <input class="quiz-answer" data-answer="${i}" placeholder="اكتب إجابتك / Your answer">
   </div>
  `).join('')}
  <button class="primary" id="checkQuiz">تحقق من الإجابات / Check Answers</button>
  <div id="quizFeedback"></div>
 </section>

 <button class="primary" id="modalOk">إغلاق</button>`;

 openModal();

 document.getElementById('modalOk').onclick=closeModal;

 document.getElementById('favoriteModule').onclick=()=>{
  toggleFavorite(name);
  showModule(name);
 };

 document.getElementById('checkQuiz').onclick=()=>{
  let correct=0;

  document.querySelectorAll('.quiz-answer').forEach((input,i)=>{
   const user=(input.value||'').trim().toLowerCase();
   const answer=(d.answers[i]||'').toLowerCase();
   const accepted=answer.split('|').map(x=>x.trim()).filter(Boolean);
   const isCorrect=accepted.some(a=>user.includes(a));

   input.style.borderColor=isCorrect?'#34c38f':'#ff6b7a';
   if(isCorrect)correct++;
  });

  document.getElementById('quizFeedback').innerHTML=`
   <div class="quiz-feedback">
    ${correct}/${d.quiz.length} إجابة صحيحة.
    ${correct===d.quiz.length?'ممتاز!':'راجع الموضوع وحاول مرة أخرى.'}
   </div>`;
 };
}

/* =========================
   SEARCH
========================= */

function buildSearchItems(){
 const items=[];

 departments.forEach(d=>items.push({title:d.ar,subtitle:d.en,type:'department',id:d.id}));

 anatomyModules.forEach(m=>items.push({title:m[1],subtitle:m[0],type:'module',id:m[0]}));

 systemList.forEach(x=>{
  const [en,ar]=x.split('|');
  items.push({title:ar,subtitle:en,type:'module',id:en});
 });

 microModules.forEach(m=>items.push({title:m[1],subtitle:m[0],type:'module',id:m[0]}));

 ['library','cases','exams'].forEach(id=>{
  items.push({title:id==='library'?'المكتبة الطبية':id==='cases'?'الحالات السريرية':'الاختبارات',
  subtitle:id==='library'?'Medical Library':id==='cases'?'Clinical Cases':'Quizzes & Exams',
  type:'department',id});
 });

 return items;
}

const searchItems=buildSearchItems();

function removeSearchResults(){
 if(searchResultsBox){
  searchResultsBox.remove();
  searchResultsBox=null;
 }
}

function showSearchResults(query){
 removeSearchResults();

 const q=query.trim().toLowerCase();
 if(!q)return;

 const results=searchItems.filter(item=>
  item.title.toLowerCase().includes(q)||
  item.subtitle.toLowerCase().includes(q)
 ).slice(0,12);

 if(!results.length)return;

 searchResultsBox=document.createElement('div');
 searchResultsBox.className='search-results';
 searchResultsBox.style.cssText=
 'position:absolute;z-index:9999;top:100%;left:0;right:0;' +
 'background:var(--panel,#fff);border:1px solid rgba(100,150,200,.25);' +
 'border-radius:12px;box-shadow:0 12px 35px rgba(0,0,0,.15);' +
 'max-height:350px;overflow:auto;';

 results.forEach(item=>{
  const row=document.createElement('button');
  row.type='button';
  row.style.cssText='display:block;width:100%;text-align:right;padding:12px 16px;border:0;background:transparent;cursor:pointer;';
  row.innerHTML=`<strong>${safeText(item.title)}</strong><small style="display:block;opacity:.65">${safeText(item.subtitle)}</small>`;

  row.addEventListener('click',()=>{
   searchInput.value='';
   removeSearchResults();
   item.type==='department'?renderView(item.id):showModule(item.id);
  });

  searchResultsBox.appendChild(row);
 });

 const parent=searchInput.parentElement;
 if(parent){
  if(getComputedStyle(parent).position==='static')parent.style.position='relative';
  parent.appendChild(searchResultsBox);
 }
}

/* =========================
   BACK BUTTON
========================= */

document.getElementById('backBtn')?.addEventListener('click',()=>{
 if(currentView!=='home'){
  renderView('home');
 }else{
  closeModal();
 }
});

/* =========================
   GLOBAL EVENTS
========================= */

document.addEventListener('click',e=>{

 const viewButton=e.target.closest('[data-view]');

 if(viewButton){
  renderView(viewButton.dataset.view);
  removeSearchResults();
  return;
 }

 const moduleButton=e.target.closest('[data-module]');

 if(moduleButton){
  showModule(moduleButton.dataset.module);
  return;
 }

 if(!e.target.closest('#searchInput')&&!e.target.closest('.search-results')){
  removeSearchResults();
 }
});

document.getElementById('closeModal')?.addEventListener('click',closeModal);

modal?.addEventListener('click',e=>{
 if(e.target===modal)closeModal();
});

document.getElementById('menuBtn')?.addEventListener('click',()=>{
 document.getElementById('sidebar')?.classList.toggle('mobile-open');
});

document.getElementById('bookmarkBtn')?.addEventListener('click',()=>{
 showModule('المفضلة · Favorites');
});

document.getElementById('settingsBtn')?.addEventListener('click',()=>{
 showModule('الإعدادات · Settings');
});

document.getElementById('notificationBtn')?.addEventListener('click',()=>{
 showModule('الإشعارات · Notifications');
});

if(searchInput){
 searchInput.addEventListener('input',()=>showSearchResults(searchInput.value));

 searchInput.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
   searchInput.value='';
   removeSearchResults();
  }
  if(e.key==='Enter'){
   searchResultsBox?.querySelector('button')?.click();
  }
 });
}

document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
  e.preventDefault();
  searchInput?.focus();
 }

 if(e.key==='Escape'){
  closeModal();
  removeSearchResults();
 }
});

/* =========================
   INITIALIZATION
========================= */

renderHome();
