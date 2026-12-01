// =========================================================================
// MOTORE ESERCIZI (40 ESERCIZI UNICI: 10 PER CIASCUNA MODALITÀ)
// =========================================================================
var EX_SETS = {
    paint: [
        {
            name: 'Scalino singolo',
            voxels: [
                [0, 0, 0], [1, 0, 0], [2, 0, 0],
                [0, 0, 1], [1, 0, 1], [2, 0, 1],
                [0, 1, 0], [1, 1, 0], [2, 1, 0]
            ]
        },
        {
            name: 'Torre centrale',
            voxels: [
                [0, 0, 0], [1, 0, 0], [2, 0, 0],
                [0, 0, 1], [1, 0, 1], [2, 0, 1],
                [0, 0, 2], [1, 0, 2], [2, 0, 2],
                [1, 1, 1], [1, 2, 1]
            ]
        },
        {
            name: 'Podio simmetrico',
            voxels: [
                [0, 0, 0], [1, 0, 0], [2, 0, 0],
                [0, 0, 1], [1, 0, 1], [2, 0, 1],
                [1, 1, 0], [1, 1, 1], [1, 2, 0]
            ]
        },
        {
            name: 'Angolo a L',
            voxels: [
                [0, 0, 0], [0, 0, 1], [0, 0, 2],
                [1, 0, 2], [2, 0, 2],
                [0, 1, 0], [0, 1, 1], [0, 1, 2]
            ]
        },
        {
            name: 'Portale passante',
            voxels: [
                [0, 0, 1], [2, 0, 1],
                [0, 1, 1], [2, 1, 1],
                [0, 2, 1], [1, 2, 1], [2, 2, 1]
            ]
        },
        {
            name: 'Doppia torre',
            voxels: [
                [0, 0, 0], [1, 0, 0], [2, 0, 0],
                [0, 1, 0], [2, 1, 0],
                [0, 2, 0], [2, 2, 0],
                [0, 0, 1], [2, 0, 1]
            ]
        },
        {
            name: 'Rampa a 3 gradini',
            voxels: [
                [0, 0, 0], [1, 0, 0], [2, 0, 0],
                [0, 0, 1], [1, 0, 1], [2, 0, 1],
                [0, 0, 2], [1, 0, 2], [2, 0, 2],
                [0, 1, 0], [1, 1, 0], [0, 1, 1], [1, 1, 1],
                [0, 2, 0], [0, 2, 1]
            ]
        },
        {
            name: 'Croce rialzata',
            voxels: [
                [1, 0, 0], [0, 0, 1], [1, 0, 1], [2, 0, 1], [1, 0, 2],
                [1, 1, 0], [0, 1, 1], [1, 1, 1], [2, 1, 1], [1, 1, 2],
                [1, 2, 1]
            ]
        },
        {
            name: 'Scala ad angolo',
            voxels: [
                [0, 0, 0], [1, 0, 0], [2, 0, 0],
                [0, 0, 1], [1, 0, 1],
                [0, 0, 2],
                [0, 1, 0], [1, 1, 0], [0, 1, 1],
                [0, 2, 0]
            ]
        },
        {
            name: 'Cattedrale a 3 livelli',
            voxels: [
                [0, 0, 0], [1, 0, 0], [2, 0, 0],
                [0, 0, 1], [1, 0, 1], [2, 0, 1],
                [0, 0, 2], [1, 0, 2], [2, 0, 2],
                [0, 1, 0], [1, 1, 0], [0, 1, 1], [2, 1, 2],
                [0, 2, 0], [1, 2, 0]
            ]
        }
    ],

    build3d: [
        {
            name: 'Base rettangolare',
            voxels: [
                [0, 0, 0], [1, 0, 0], [2, 0, 0],
                [0, 0, 1], [1, 0, 1], [2, 0, 1]
            ]
        },
        {
            name: 'Pilastro a L verticale',
            voxels: [
                [0, 0, 0], [1, 0, 0], [2, 0, 0],
                [0, 1, 0], [0, 2, 0]
            ]
        },
        {
            name: 'Ponte basso',
            voxels: [
                [0, 0, 0], [2, 0, 0],
                [0, 1, 0], [1, 1, 0], [2, 1, 0],
                [0, 0, 1], [2, 0, 1],
                [0, 1, 1], [1, 1, 1], [2, 1, 1]
            ]
        },
        {
            name: 'Nicchia aperta',
            voxels: [
                [0, 0, 0], [1, 0, 0], [2, 0, 0],
                [0, 0, 1], [2, 0, 1],
                [0, 0, 2], [2, 0, 2],
                [0, 1, 0], [1, 1, 0], [2, 1, 0]
            ]
        },
        {
            name: 'Gradinata diagonale',
            voxels: [
                [0, 0, 0], [1, 0, 1], [2, 0, 2],
                [1, 1, 1], [2, 1, 2],
                [2, 2, 2]
            ]
        },
        {
            name: 'Poltrona 3D',
            voxels: [
                [0, 0, 0], [1, 0, 0], [2, 0, 0],
                [0, 0, 1], [1, 0, 1], [2, 0, 1],
                [0, 1, 0], [1, 1, 0], [2, 1, 0],
                [0, 1, 1], [2, 1, 1],
                [0, 2, 0], [1, 2, 0], [2, 2, 0]
            ]
        },
        {
            name: 'Blocco a T rovesciata',
            voxels: [
                [0, 0, 1], [1, 0, 1], [2, 0, 1],
                [1, 0, 0], [1, 0, 2],
                [1, 1, 0], [1, 1, 1], [1, 1, 2],
                [1, 2, 1]
            ]
        },
        {
            name: 'Sperone angolare',
            voxels: [
                [2, 0, 0], [2, 0, 1], [2, 0, 2],
                [1, 0, 2], [0, 0, 2],
                [2, 1, 0], [2, 1, 1], [2, 1, 2],
                [2, 2, 0]
            ]
        },
        {
            name: 'Piramide a gradoni',
            voxels: [
                [0, 0, 0], [1, 0, 0], [2, 0, 0],
                [0, 0, 1], [1, 0, 1], [2, 0, 1],
                [0, 0, 2], [1, 0, 2], [2, 0, 2],
                [1, 1, 0], [0, 1, 1], [1, 1, 1], [2, 1, 1], [1, 1, 2],
                [1, 2, 1]
            ]
        },
        {
            name: 'Monolite sfalsato',
            voxels: [
                [0, 0, 0], [1, 0, 0], [1, 0, 1], [2, 0, 1], [2, 0, 2],
                [1, 1, 0], [1, 1, 1], [2, 1, 1],
                [2, 2, 1]
            ]
        }
    ],

    draw2d: [
        {
            name: 'Cubo unitario',
            voxels: [
                [1, 0, 1]
            ]
        },
        {
            name: 'Doppio blocco affiancato',
            voxels: [
                [0, 0, 1], [1, 0, 1],
                [0, 1, 1]
            ]
        },
        {
            name: 'Parete frontale alta',
            voxels: [
                [0, 0, 2], [1, 0, 2], [2, 0, 2],
                [0, 1, 2], [1, 1, 2], [2, 1, 2],
                [1, 2, 2]
            ]
        },
        {
            name: 'Blocco a L ruotato',
            voxels: [
                [2, 0, 0], [2, 0, 1], [2, 0, 2],
                [1, 0, 0], [0, 0, 0],
                [2, 1, 2], [2, 2, 2]
            ]
        },
        {
            name: 'Doppio gradino trasversale',
            voxels: [
                [0, 0, 0], [0, 0, 1], [0, 0, 2],
                [1, 0, 0], [1, 0, 1], [1, 0, 2],
                [2, 0, 0], [2, 0, 1], [2, 0, 2],
                [1, 1, 0], [1, 1, 1], [1, 1, 2],
                [2, 1, 0], [2, 1, 1], [2, 1, 2],
                [2, 2, 0], [2, 2, 1], [2, 2, 2]
            ]
        },
        {
            name: 'Torrione angolare',
            voxels: [
                [0, 0, 0], [1, 0, 0], [0, 0, 1], [1, 0, 1],
                [0, 1, 0], [1, 1, 0], [0, 1, 1],
                [0, 2, 0]
            ]
        },
        {
            name: 'Struttura a C',
            voxels: [
                [0, 0, 0], [1, 0, 0], [2, 0, 0],
                [0, 0, 1], [0, 0, 2],
                [1, 0, 2], [2, 0, 2],
                [0, 1, 0], [0, 1, 1], [0, 1, 2]
            ]
        },
        {
            name: 'Due torri sfalsate',
            voxels: [
                [0, 0, 0], [0, 1, 0], [0, 2, 0],
                [1, 0, 1], [2, 0, 2], [2, 1, 2]
            ]
        },
        {
            name: 'Gradinata completa',
            voxels: [
                [0, 0, 0], [1, 0, 0], [2, 0, 0],
                [0, 0, 1], [1, 0, 1], [2, 0, 1],
                [0, 0, 2], [1, 0, 2], [2, 0, 2],
                [0, 1, 1], [1, 1, 1], [2, 1, 1],
                [0, 1, 2], [1, 1, 2], [2, 1, 2],
                [0, 2, 2], [1, 2, 2], [2, 2, 2]
            ]
        },
        {
            name: 'Labirinto 3D a 3 livelli',
            voxels: [
                [0, 0, 0], [1, 0, 0], [2, 0, 0],
                [2, 0, 1], [2, 0, 2], [1, 0, 2], [0, 0, 2],
                [0, 1, 0], [1, 1, 0], [2, 1, 0], [2, 1, 1],
                [0, 2, 0], [1, 2, 0]
            ]
        }
    ],

    quiz: [
        {
            name: 'Sedia stilizzata',
            voxels: [
                [0, 0, 0], [2, 0, 0],
                [0, 0, 2], [2, 0, 2],
                [0, 1, 0], [1, 1, 0], [2, 1, 0],
                [0, 1, 1], [1, 1, 1], [2, 1, 1],
                [0, 1, 2], [1, 1, 2], [2, 1, 2],
                [0, 2, 0], [1, 2, 0], [2, 2, 0]
            ]
        },
        {
            name: 'Panca con braccioli',
            voxels: [
                [0, 0, 0], [1, 0, 0], [2, 0, 0],
                [0, 0, 1], [1, 0, 1], [2, 0, 1],
                [0, 1, 0], [2, 1, 0],
                [0, 1, 1], [2, 1, 1]
            ]
        },
        {
            name: 'Scaletta doppia',
            voxels: [
                [0, 0, 1], [1, 0, 1], [2, 0, 1],
                [1, 1, 1], [2, 1, 1],
                [2, 2, 1]
            ]
        },
        {
            name: 'Tunnel passante',
            voxels: [
                [0, 0, 0], [0, 0, 1], [0, 0, 2],
                [2, 0, 0], [2, 0, 1], [2, 0, 2],
                [0, 1, 0], [0, 1, 1], [0, 1, 2],
                [2, 1, 0], [2, 1, 1], [2, 1, 2],
                [0, 2, 0], [1, 2, 0], [2, 2, 0],
                [0, 2, 1], [1, 2, 1], [2, 2, 1],
                [0, 2, 2], [1, 2, 2], [2, 2, 2]
            ]
        },
        {
            name: 'Angolo alto e basso',
            voxels: [
                [0, 0, 2], [1, 0, 2], [2, 0, 2],
                [2, 0, 1], [2, 0, 0],
                [0, 1, 2], [1, 1, 2],
                [0, 2, 2]
            ]
        },
        {
            name: 'Torre con terrazza',
            voxels: [
                [0, 0, 0], [1, 0, 0], [0, 0, 1], [1, 0, 1], [2, 0, 1], [2, 0, 2],
                [0, 1, 0], [1, 1, 0], [0, 1, 1], [1, 1, 1],
                [0, 2, 0], [0, 2, 1]
            ]
        },
        {
            name: 'Croce 3D completa',
            voxels: [
                [1, 0, 0], [0, 0, 1], [1, 0, 1], [2, 0, 1], [1, 0, 2],
                [1, 1, 1], [1, 2, 1]
            ]
        },
        {
            name: 'Podio asimmetrico',
            voxels: [
                [0, 0, 0], [1, 0, 0], [2, 0, 0],
                [0, 0, 1], [1, 0, 1], [2, 0, 1],
                [0, 1, 0], [1, 1, 0], [1, 1, 1],
                [1, 2, 0]
            ]
        },
        {
            name: 'Muro a Z',
            voxels: [
                [0, 0, 0], [1, 0, 0],
                [1, 0, 1], [1, 0, 2], [2, 0, 2],
                [0, 1, 0], [1, 1, 0], [1, 1, 1],
                [1, 2, 0]
            ]
        },
        {
            name: 'Fortezza a 3 livelli',
            voxels: [
                [0, 0, 0], [1, 0, 0], [2, 0, 0],
                [0, 0, 1], [2, 0, 1],
                [0, 0, 2], [1, 0, 2], [2, 0, 2],
                [0, 1, 0], [2, 1, 0], [0, 1, 2], [2, 1, 2],
                [0, 2, 0], [2, 2, 2]
            ]
        }
    ]
};

var exInitialized = false;
var exScene, exCamera, exRenderer, exControls;
var exVoxelGroup, exBaseGroup, exHitMeshes = [], exFaceTargets = [];
var exRaycaster = new THREE.Raycaster();
var exMouse = new THREE.Vector2();

var exMode = 'paint';
var exIndex = 0;
var exScore = 0;
var exSolvedSet = new Set();
var exPenaltySet = new Set();

var exUserVoxels = new Set();
var exUserGridPV = Array(9).fill(false);
var exUserGridPO = Array(9).fill(false);
var exUserGridPL = Array(9).fill(false);

var exActiveBrush = 'pv';
var exPaintedFaces = new Map();
var exQuizOptions = [];
var exQuizCorrectIdx = 0;
var exQuizSelectedIdx = null;

function getCurrentExerciseList() {
    return EX_SETS[exMode] || EX_SETS.paint;
}

function getCurrentExercise() {
    const list = getCurrentExerciseList();
    return list[exIndex % list.length];
}

function initExerciseEngine() {
    if (exInitialized) return;
    const container = document.getElementById('ex-canvas-wrapper');
    if (!container) return;

    exScene = new THREE.Scene();

    const w = container.clientWidth || 640;
    const h = container.clientHeight || 400;
    exCamera = new THREE.PerspectiveCamera(36, w / h, 0.1, 100);
    exCamera.position.set(-5.8, 5.2, 6.4);

    exRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    exRenderer.setSize(w, h);
    exRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(exRenderer.domElement);

    exControls = new THREE.OrbitControls(exCamera, exRenderer.domElement);
    exControls.enableDamping = true;
    exControls.dampingFactor = 0.08;
    exControls.target.set(0, 1.1, 0);
    exControls.minDistance = 4.5;
    exControls.maxDistance = 16;

    exScene.add(new THREE.AmbientLight(0xffffff, 0.78));
    const d1 = new THREE.DirectionalLight(0xffffff, 0.58);
    d1.position.set(6, 10, 8);
    exScene.add(d1);
    const d2 = new THREE.DirectionalLight(0xe0f2fe, 0.35);
    d2.position.set(-6, 5, -5);
    exScene.add(d2);

    exBaseGroup = new THREE.Group();
    exScene.add(exBaseGroup);

    exVoxelGroup = new THREE.Group();
    exScene.add(exVoxelGroup);

    buildExerciseBasePlatform();
    setupExercisePointerEvents(exRenderer.domElement);

    exInitialized = true;
    setExerciseMode(exMode || 'paint');
}

function onExerciseResize() {
    if (!exInitialized) return;
    const container = document.getElementById('ex-canvas-wrapper');
    if (!container || !exRenderer) return;
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (w === 0 || h === 0) return;
    exCamera.aspect = w / h;
    exCamera.updateProjectionMatrix();
    exRenderer.setSize(w, h);
}

window.addEventListener('resize', onExerciseResize);

function buildExerciseBasePlatform() {
    while (exBaseGroup.children.length > 0) exBaseGroup.remove(exBaseGroup.children[0]);
    exHitMeshes = [];

    const baseGeo = new THREE.BoxGeometry(3.2, 0.16, 3.2);
    const baseMat = new THREE.MeshLambertMaterial({ color: 0xe2e8f0 });
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    baseMesh.position.set(0, -0.08, 0);
    exBaseGroup.add(baseMesh);

    const gridHelper = new THREE.GridHelper(3, 3, 0x64748b, 0x94a3b8);
    gridHelper.position.set(0, 0.005, 0);
    exBaseGroup.add(gridHelper);

    const padGeo = new THREE.PlaneGeometry(0.96, 0.96);
    padGeo.rotateX(-Math.PI / 2);
    const padMat = new THREE.MeshBasicMaterial({ visible: false });
    for (let x = 0; x < 3; x++) {
        for (let z = 0; z < 3; z++) {
            const pad = new THREE.Mesh(padGeo, padMat);
            pad.position.set(x - 1, 0.01, z - 1);
            pad.userData = { isBasePad: true, vx: x, vy: 0, vz: z };
            exBaseGroup.add(pad);
            exHitMeshes.push(pad);
        }
    }

    const addAxisSign = (text, bgColor, pos, rotY = 0) => {
        const c = document.createElement('canvas');
        c.width = 512;
        c.height = 128;
        const ctx = c.getContext('2d');
        ctx.fillStyle = bgColor;
        ctx.beginPath();
        if (ctx.roundRect) {
            ctx.roundRect(12, 12, 488, 104, 24);
        } else {
            ctx.rect(12, 12, 488, 104);
        }
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 42px "IBM Plex Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, 256, 66);

        const tex = new THREE.CanvasTexture(c);
        const sign = new THREE.Mesh(
            new THREE.PlaneGeometry(2.1, 0.52),
            new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide })
        );
        sign.position.set(...pos);
        sign.rotation.x = -Math.PI / 2;
        sign.rotation.z = rotY;
        exBaseGroup.add(sign);
    };

    addAxisSign('↑ VISTA PV (FRONTE)', '#dc2626', [0, 0.015, 2.02], 0);
    addAxisSign('VISTA PL →', '#059669', [-2.02, 0.015, 0], Math.PI / 2);
}

function setExerciseMode(mode) {
    exMode = mode || 'paint';
    ['paint', 'build3d', 'draw2d', 'quiz'].forEach(m => {
        const btn = document.getElementById(`btn-ex-mode-${m}`);
        if (btn) btn.className = (m === exMode) ? 'sel-tab is-active' : 'sel-tab';
    });

    const paintPanel = document.getElementById('ex-paint-panel');
    const buildTools = document.getElementById('ex-build-tools');
    const viewsPanel = document.getElementById('ex-views-panel');
    const quizPanel = document.getElementById('ex-quiz-panel');
    const plBadge = document.getElementById('ex-pl-badge');

    if (paintPanel) {
        paintPanel.classList.add('hidden');
        paintPanel.classList.remove('flex');
    }
    if (buildTools) {
        buildTools.classList.add('hidden');
        buildTools.classList.remove('flex');
    }
    if (viewsPanel) viewsPanel.classList.remove('hidden');
    if (quizPanel) {
        quizPanel.classList.add('hidden');
        quizPanel.classList.remove('flex');
    }

    if (exMode === 'paint') {
        if (paintPanel) {
            paintPanel.classList.remove('hidden');
            paintPanel.classList.add('flex');
        }
        if (plBadge) plBadge.textContent = 'PL';
    } else if (exMode === 'build3d') {
        if (buildTools) {
            buildTools.classList.remove('hidden');
            buildTools.classList.add('flex');
        }
        if (plBadge) plBadge.textContent = 'PL';
    } else if (exMode === 'draw2d') {
        if (plBadge) plBadge.textContent = 'PL';
    } else if (exMode === 'quiz') {
        if (viewsPanel) viewsPanel.classList.add('hidden');
        if (quizPanel) {
            quizPanel.classList.remove('hidden');
            quizPanel.classList.add('flex');
        }
    }

    exIndex = 0;
    loadExercise(0);
    onExerciseResize();
}

function selectPaintBrush(brush) {
    exActiveBrush = brush;
    ['pv', 'po', 'pl'].forEach(b => {
        const btn = document.getElementById(`btn-brush-${b}`);
        if (btn) btn.className = `brush-btn brush-${b} font-mono-tech${b === brush ? ' is-active' : ''}`;
    });
}

function resetExercisePerspective() {
    if (!exCamera || !exControls) return;
    exCamera.position.set(-5.8, 5.2, 6.4);
    exControls.target.set(0, 1.1, 0);
    exControls.update();
}

function resetExerciseAxonometric() {
    if (!exCamera || !exControls) return;
    exCamera.position.set(-6.5, 5.3, 6.5);
    exControls.target.set(0, 1.1, 0);
    exControls.update();
}

function loadExercise(idx) {
    if (!exInitialized) initExerciseEngine();
    const list = getCurrentExerciseList();
    exIndex = (idx + list.length) % list.length;
    const ex = getCurrentExercise();

    const titleEl = document.getElementById('ex-header-title');
    const badgeEl = document.getElementById('ex-level-badge');
    if (titleEl) titleEl.textContent = `Es. ${exIndex + 1} · ${ex.name}`;
    if (badgeEl) badgeEl.textContent = `${exIndex + 1}/${list.length}`;

    const fb = document.getElementById('ex-feedback');
    if (fb) {
        fb.className = 'text-[11px] sm:text-xs font-bold text-slate-600 truncate';
        fb.textContent = '';
    }

    exUserVoxels.clear();
    exUserGridPV = Array(9).fill(false);
    exUserGridPO = Array(9).fill(false);
    exUserGridPL = Array(9).fill(false);
    exPaintedFaces.clear();
    exQuizSelectedIdx = null;

    if (exMode === 'paint') {
        renderExerciseVoxels(ex.voxels, false);
        const proj = computeProjections(ex.voxels);
        renderViewGrid('ex-grid-pv', proj.pv, false, 'pv');
        renderViewGrid('ex-grid-po', proj.po, false, 'po');
        renderViewGrid('ex-grid-pl', proj.pl, false, 'pl');
    } else if (exMode === 'build3d') {
        renderExerciseVoxels([], true);
        const proj = computeProjections(ex.voxels);
        renderViewGrid('ex-grid-pv', proj.pv, false, 'pv');
        renderViewGrid('ex-grid-po', proj.po, false, 'po');
        renderViewGrid('ex-grid-pl', proj.pl, false, 'pl');
    } else if (exMode === 'draw2d') {
        renderExerciseVoxels(ex.voxels, false);
        renderViewGrid('ex-grid-pv', exUserGridPV, true, 'pv');
        renderViewGrid('ex-grid-po', exUserGridPO, true, 'po');
        renderViewGrid('ex-grid-pl', exUserGridPL, true, 'pl');
    } else if (exMode === 'quiz') {
        renderExerciseVoxels(ex.voxels, false);
        buildQuizChoices(ex);
    }
}

function prevExercise() {
    loadExercise(exIndex - 1);
}

function nextExercise() {
    loadExercise(exIndex + 1);
}

function computeProjections(voxels) {
    const pv = Array(9).fill(false);
    const po = Array(9).fill(false);
    const pl = Array(9).fill(false);

    voxels.forEach(([x, y, z]) => {
        const pvRow = 2 - y;
        const pvCol = x;
        pv[pvRow * 3 + pvCol] = true;

        const poRow = z;
        const poCol = x;
        po[poRow * 3 + poCol] = true;

        const plRow = 2 - y;
        const plCol = 2 - z;
        pl[plRow * 3 + plCol] = true;
    });

    return { pv, po, pl };
}

function renderViewGrid(containerId, cells, interactive, viewType) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';

    const activeColors = {
        pv: 'bg-red-500 border-red-700 shadow-inner',
        po: 'bg-blue-500 border-blue-700 shadow-inner',
        pl: 'bg-emerald-500 border-emerald-700 shadow-inner'
    };

    cells.forEach((active, idx) => {
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = `w-7 h-7 sm:w-9 sm:h-9 rounded-sm border transition ${
            active
                ? activeColors[viewType]
                : 'bg-white border-slate-300'
        } ${interactive ? 'cursor-pointer hover:border-slate-500' : 'cursor-default'}`;

        if (interactive) {
            cell.onclick = () => {
                if (viewType === 'pv') exUserGridPV[idx] = !exUserGridPV[idx];
                if (viewType === 'po') exUserGridPO[idx] = !exUserGridPO[idx];
                if (viewType === 'pl') exUserGridPL[idx] = !exUserGridPL[idx];
                const arr = viewType === 'pv' ? exUserGridPV : viewType === 'po' ? exUserGridPO : exUserGridPL;
                renderViewGrid(containerId, arr, true, viewType);
            };
        }

        container.appendChild(cell);
    });
}

function renderExerciseVoxels(voxelList, interactive) {
    if (!exVoxelGroup) return;
    while (exVoxelGroup.children.length > 0) exVoxelGroup.remove(exVoxelGroup.children[0]);
    exFaceTargets = [];

    exHitMeshes = exHitMeshes.filter(m => m.userData && m.userData.isBasePad);

    const occupied = new Set(voxelList.map(([x, y, z]) => `${x},${y},${z}`));

    const cubeGeo = new THREE.BoxGeometry(0.98, 0.98, 0.98);
    const edgesGeo = new THREE.EdgesGeometry(cubeGeo);
    const edgeMat = new THREE.LineBasicMaterial({ color: 0x1e293b });

    const faceDefs = [
        { dir: [1, 0, 0], pos: [0.495, 0, 0], rot: [0, Math.PI / 2, 0], key: 'px' },
        { dir: [-1, 0, 0], pos: [-0.495, 0, 0], rot: [0, -Math.PI / 2, 0], key: 'nx' },
        { dir: [0, 1, 0], pos: [0, 0.495, 0], rot: [-Math.PI / 2, 0, 0], key: 'py' },
        { dir: [0, -1, 0], pos: [0, -0.495, 0], rot: [Math.PI / 2, 0, 0], key: 'ny' },
        { dir: [0, 0, 1], pos: [0, 0, 0.495], rot: [0, 0, 0], key: 'pz' },
        { dir: [0, 0, -1], pos: [0, 0, -0.495], rot: [0, Math.PI, 0], key: 'nz' }
    ];

    const brushHex = {
        pv: 0xef4444,
        po: 0x3b82f6,
        pl: 0x10b981
    };

    voxelList.forEach(([x, y, z]) => {
        const mat = new THREE.MeshLambertMaterial({
            color: interactive ? 0x38bdf8 : 0xe2e8f0
        });
        const mesh = new THREE.Mesh(cubeGeo, mat);
        mesh.position.set(x - 1, y + 0.5, z - 1);
        mesh.userData = { isVoxel: true, vx: x, vy: y, vz: z };

        const edges = new THREE.LineSegments(edgesGeo, edgeMat);
        mesh.add(edges);

        if (exMode === 'paint') {
            faceDefs.forEach(fd => {
                const nx = x + fd.dir[0];
                const ny = y + fd.dir[1];
                const nz = z + fd.dir[2];
                if (occupied.has(`${nx},${ny},${nz}`)) return;

                const faceId = `${x},${y},${z}:${fd.key}`;
                const painted = exPaintedFaces.get(faceId);
                const fMat = new THREE.MeshBasicMaterial({
                    color: painted ? brushHex[painted] : 0xffffff,
                    transparent: true,
                    opacity: painted ? 0.92 : 0.01,
                    side: THREE.FrontSide
                });
                const fMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.92), fMat);
                fMesh.position.set(...fd.pos);
                fMesh.rotation.set(...fd.rot);
                fMesh.userData = { isPaintFace: true, faceId, dirKey: fd.key };
                mesh.add(fMesh);
                exFaceTargets.push(fMesh);
            });
        }

        exVoxelGroup.add(mesh);
        if (interactive) exHitMeshes.push(mesh);
    });
}

function setupExercisePointerEvents(domElement) {
    let downPos = { x: 0, y: 0 };

    domElement.addEventListener('pointerdown', (e) => {
        downPos = { x: e.clientX, y: e.clientY };
    });

    domElement.addEventListener('pointerup', (e) => {
        if (exMode !== 'build3d' && exMode !== 'paint') return;
        const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
        if (dist > 6) return;

        const rect = domElement.getBoundingClientRect();
        exMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        exMouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        exRaycaster.setFromCamera(exMouse, exCamera);

        if (exMode === 'paint') {
            const hits = exRaycaster.intersectObjects(exFaceTargets, false);
            if (hits.length === 0) return;
            const face = hits[0].object;
            const { faceId } = face.userData;
            const curr = exPaintedFaces.get(faceId);
            if (curr === exActiveBrush) {
                exPaintedFaces.delete(faceId);
            } else {
                exPaintedFaces.set(faceId, exActiveBrush);
            }
            const ex = getCurrentExercise();
            renderExerciseVoxels(ex.voxels, false);
            return;
        }

        const hits = exRaycaster.intersectObjects(exHitMeshes, false);
        if (hits.length === 0) return;

        const hit = hits[0];
        const data = hit.object.userData;

        if (e.button === 2 || e.shiftKey) {
            if (data.isVoxel) {
                exUserVoxels.delete(`${data.vx},${data.vy},${data.vz}`);
                syncUserVoxelsToScene();
            }
            return;
        }

        if (data.isBasePad) {
            exUserVoxels.add(`${data.vx},0,${data.vz}`);
            syncUserVoxelsToScene();
        } else if (data.isVoxel && hit.face) {
            const n = hit.face.normal;
            const nx = data.vx + Math.round(n.x);
            const ny = data.vy + Math.round(n.y);
            const nz = data.vz + Math.round(n.z);
            if (nx >= 0 && nx < 3 && ny >= 0 && ny < 3 && nz >= 0 && nz < 3) {
                exUserVoxels.add(`${nx},${ny},${nz}`);
                syncUserVoxelsToScene();
            }
        }
    });

    domElement.addEventListener('contextmenu', (e) => {
        if (exMode === 'build3d') e.preventDefault();
    });
}

function syncUserVoxelsToScene() {
    const arr = Array.from(exUserVoxels).map(str => str.split(',').map(Number));
    renderExerciseVoxels(arr, true);
}

function clearUserVoxels() {
    exUserVoxels.clear();
    syncUserVoxelsToScene();
}

function buildQuizChoices(correctEx) {
    const correctProj = computeProjections(correctEx.voxels);
    const distractors = [];
    const seen = new Set([JSON.stringify(correctProj)]);

    const allPool = [
        ...EX_SETS.quiz,
        ...EX_SETS.paint,
        ...EX_SETS.build3d,
        ...EX_SETS.draw2d
    ];

    for (let i = 0; i < allPool.length && distractors.length < 3; i++) {
        const candidate = allPool[(exIndex * 3 + i + 1) % allPool.length];
        const proj = computeProjections(candidate.voxels);
        const sig = JSON.stringify(proj);
        if (!seen.has(sig)) {
            seen.add(sig);
            distractors.push(proj);
        }
    }

    const options = [correctProj, ...distractors];
    exQuizCorrectIdx = exIndex % 4;
    if (exQuizCorrectIdx !== 0) {
        const tmp = options[0];
        options[0] = options[exQuizCorrectIdx];
        options[exQuizCorrectIdx] = tmp;
    }
    exQuizOptions = options;
    renderQuizCards();
}

function renderQuizCards() {
    const container = document.getElementById('ex-quiz-options');
    if (!container) return;
    container.innerHTML = '';

    const letters = ['A', 'B', 'C', 'D'];
    exQuizOptions.forEach((proj, idx) => {
        const selected = exQuizSelectedIdx === idx;
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `p-1.5 sm:p-2 rounded-sm border-2 text-left transition flex flex-col gap-1 cursor-pointer ${
            selected
                ? 'border-slate-900 bg-slate-100 shadow-sm'
                : 'border-slate-200 bg-white hover:border-slate-400'
        }`;

        card.innerHTML = `
            <div class="flex items-center justify-between">
                <span class="font-mono-tech text-[11px] font-bold px-1.5 py-0.2 rounded-sm ${selected ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'}">Opz. ${letters[idx]}</span>
            </div>
            <div class="grid grid-cols-2 bg-slate-50 p-1 rounded-sm border border-slate-200 self-center">
                <div class="flex flex-col items-start gap-0.5 pr-1 pb-1 border-r border-b border-slate-400 justify-self-end self-end">
                    <span class="text-[8px] font-bold text-red-700 leading-none">PV</span>
                    ${miniGridHTML(proj.pv, 'bg-red-500')}
                </div>
                <div class="flex flex-col items-end gap-0.5 pl-1 pb-1 border-b border-slate-400 justify-self-start self-end">
                    <span class="text-[8px] font-bold text-emerald-700 leading-none">PL</span>
                    ${miniGridHTML(proj.pl, 'bg-emerald-500')}
                </div>
                <div class="flex flex-col items-start gap-0.5 pr-1 pt-1 border-r border-slate-400 justify-self-end self-start">
                    ${miniGridHTML(proj.po, 'bg-blue-500')}
                    <span class="text-[8px] font-bold text-blue-700 leading-none">PO</span>
                </div>
                <div class="justify-self-start self-start">
                    <svg viewBox="0 0 42 42" class="w-[42px] h-[42px]" fill="none">
                        <path d="M 0 5 A 5 5 0 0 0 5 0" stroke="#10b981" stroke-width="1.1" stroke-dasharray="2 1.5"/>
                        <path d="M 0 16 A 16 16 0 0 0 16 0" stroke="#10b981" stroke-width="1.1" stroke-dasharray="2 1.5"/>
                        <path d="M 0 27 A 27 27 0 0 0 27 0" stroke="#10b981" stroke-width="1.1" stroke-dasharray="2 1.5"/>
                        <path d="M 0 38 A 38 38 0 0 0 38 0" stroke="#10b981" stroke-width="1.1" stroke-dasharray="2 1.5"/>
                    </svg>
                </div>
            </div>
        `;

        card.onclick = () => {
            exQuizSelectedIdx = idx;
            renderQuizCards();
        };
        container.appendChild(card);
    });
}

function miniGridHTML(cells, colorClass) {
    return `<div class="grid grid-cols-3 gap-0.5 bg-slate-200 p-0.5 rounded-sm">
        ${cells.map(on => `<span class="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-[1px] ${on ? colorClass : 'bg-white'}"></span>`).join('')}
    </div>`;
}

function getExpectedPaintMap(voxels) {
    const expected = new Map();
    const occupied = new Set(voxels.map(([x, y, z]) => `${x},${y},${z}`));

    voxels.forEach(([x, y, z]) => {
        if (!occupied.has(`${x},${y},${z + 1}`)) expected.set(`${x},${y},${z}:pz`, 'pv');
        if (!occupied.has(`${x},${y + 1},${z}`)) expected.set(`${x},${y},${z}:py`, 'po');
        if (!occupied.has(`${x - 1},${y},${z}`)) expected.set(`${x},${y},${z}:nx`, 'pl');
    });
    return expected;
}

function triggerScoreFeedback(delta) {
    const box = document.getElementById('ex-score-box');
    const popup = document.getElementById('ex-score-popup');
    const scoreEl = document.getElementById('ex-score');
    if (scoreEl) scoreEl.textContent = exScore;
    if (!box || !popup) return;

    popup.classList.remove('hidden', 'score-pop-anim', 'bg-emerald-600', 'bg-red-600');
    box.classList.remove('score-box-up', 'score-box-down');
    void popup.offsetWidth;

    if (delta > 0) {
        popup.textContent = `+${delta}`;
        popup.classList.add('bg-emerald-600', 'score-pop-anim');
        box.classList.add('score-box-up');
    } else {
        popup.textContent = `${delta}`;
        popup.classList.add('bg-red-600', 'score-pop-anim');
        box.classList.add('score-box-down');
    }

    clearTimeout(window._scoreAnimTimer);
    window._scoreAnimTimer = setTimeout(() => {
        popup.classList.add('hidden');
        box.classList.remove('score-box-up', 'score-box-down');
    }, 950);
}

function checkExerciseAnswer() {
    const ex = getCurrentExercise();
    const fb = document.getElementById('ex-feedback');
    let ok = false;

    if (exMode === 'paint') {
        const expected = getExpectedPaintMap(ex.voxels);
        ok = (expected.size === exPaintedFaces.size);
        if (ok) {
            for (const [k, v] of expected.entries()) {
                if (exPaintedFaces.get(k) !== v) {
                    ok = false;
                    break;
                }
            }
        }
    } else if (exMode === 'build3d') {
        const userArr = Array.from(exUserVoxels).map(s => s.split(',').map(Number));
        const targetProj = computeProjections(ex.voxels);
        const userProj = computeProjections(userArr);
        ok = userArr.length > 0 &&
            JSON.stringify(targetProj.pv) === JSON.stringify(userProj.pv) &&
            JSON.stringify(targetProj.po) === JSON.stringify(userProj.po) &&
            JSON.stringify(targetProj.pl) === JSON.stringify(userProj.pl);
    } else if (exMode === 'draw2d') {
        const targetProj = computeProjections(ex.voxels);
        ok = JSON.stringify(targetProj.pv) === JSON.stringify(exUserGridPV) &&
            JSON.stringify(targetProj.po) === JSON.stringify(exUserGridPO) &&
            JSON.stringify(targetProj.pl) === JSON.stringify(exUserGridPL);
    } else if (exMode === 'quiz') {
        ok = exQuizSelectedIdx !== null && exQuizSelectedIdx === exQuizCorrectIdx;
    }

    const solveId = `${exMode}-${exIndex}`;
    if (ok) {
        if (fb) fb.className = 'text-xs font-bold text-emerald-700';
        if (!exSolvedSet.has(solveId)) {
            exSolvedSet.add(solveId);
            exScore += 10;
            triggerScoreFeedback(10);
            if (fb) fb.textContent = 'Corretto! +10 punti.';
        } else {
            if (fb) fb.textContent = 'Corretto!';
        }
    } else {
        if (fb) fb.className = 'text-xs font-bold text-red-700';
        if (!exPenaltySet.has(solveId) && !exSolvedSet.has(solveId)) {
            exPenaltySet.add(solveId);
            exScore = Math.max(0, exScore - 3);
            triggerScoreFeedback(-3);
            if (fb) fb.textContent = 'Errato (-3 pt). Riprova o guarda la soluzione.';
        } else {
            if (fb) fb.textContent = 'Non ancora esatto: controlla bene le 3 viste.';
        }
    }
}

function showExerciseSolution() {
    const ex = getCurrentExercise();
    const fb = document.getElementById('ex-feedback');
    if (fb) {
        fb.className = 'text-xs font-bold text-amber-800';
        fb.textContent = 'Soluzione mostrata: osservala e passa al prossimo esercizio.';
    }

    if (exMode === 'paint') {
        exPaintedFaces = getExpectedPaintMap(ex.voxels);
        renderExerciseVoxels(ex.voxels, false);
    } else if (exMode === 'build3d') {
        exUserVoxels = new Set(ex.voxels.map(([x, y, z]) => `${x},${y},${z}`));
        syncUserVoxelsToScene();
    } else if (exMode === 'draw2d') {
        const proj = computeProjections(ex.voxels);
        exUserGridPV = [...proj.pv];
        exUserGridPO = [...proj.po];
        exUserGridPL = [...proj.pl];
        renderViewGrid('ex-grid-pv', exUserGridPV, true, 'pv');
        renderViewGrid('ex-grid-po', exUserGridPO, true, 'po');
        renderViewGrid('ex-grid-pl', exUserGridPL, true, 'pl');
    } else if (exMode === 'quiz') {
        exQuizSelectedIdx = exQuizCorrectIdx;
        renderQuizCards();
    }
}
