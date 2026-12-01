// =========================================================================
// 11. MOTORE ESERCIZI INTERATTIVI (50 ESERCIZI UNICI: 10 PER MODALITÀ)
// =========================================================================
const EXERCISE_SETS_BY_MODE = {
    paint: [
        { name: 'Scalino singolo', voxels: [[0,0,0], [1,0,0], [2,0,0], [0,0,1], [1,0,1], [2,0,1], [0,1,0], [1,1,0], [2,1,0]] },
        { name: 'Torre centrale', voxels: [[0,0,0], [1,0,0], [2,0,0], [0,0,1], [1,0,1], [2,0,1], [0,0,2], [1,0,2], [2,0,2], [1,1,1], [1,2,1]] },
        { name: 'Podio simmetrico', voxels: [[0,0,0], [1,0,0], [2,0,0], [0,0,1], [1,0,1], [2,0,1], [1,1,0], [1,1,1], [1,2,0]] },
        { name: 'Angolo a L', voxels: [[0,0,0], [0,0,1], [0,0,2], [1,0,2], [2,0,2], [0,1,0], [0,1,1], [0,1,2]] },
        { name: 'Portale passante', voxels: [[0,0,1], [2,0,1], [0,1,1], [2,1,1], [0,2,1], [1,2,1], [2,2,1]] },
        { name: 'Doppia torre', voxels: [[0,0,0], [1,0,0], [2,0,0], [0,1,0], [2,1,0], [0,2,0], [2,2,0], [0,0,1], [2,0,1]] },
        { name: 'Rampa a 3 gradini', voxels: [[0,0,0], [1,0,0], [2,0,0], [0,0,1], [1,0,1], [2,0,1], [0,0,2], [1,0,2], [2,0,2], [0,1,0], [1,1,0], [0,1,1], [1,1,1], [0,2,0], [0,2,1]] },
        { name: 'Croce rialzata', voxels: [[1,0,0], [0,0,1], [1,0,1], [2,0,1], [1,0,2], [1,1,0], [0,1,1], [1,1,1], [2,1,1], [1,1,2], [1,2,1]] },
        { name: 'Scala ad angolo', voxels: [[0,0,0], [1,0,0], [2,0,0], [0,0,1], [1,0,1], [0,0,2], [0,1,0], [1,1,0], [0,1,1], [0,2,0]] },
        { name: 'Cattedrale a 3 livelli', voxels: [[0,0,0], [1,0,0], [2,0,0], [0,0,1], [1,0,1], [2,0,1], [0,0,2], [1,0,2], [2,0,2], [0,1,0], [1,1,0], [0,1,1], [2,1,2], [0,2,0], [1,2,0]] }
    ],
    build3d: [
        { name: 'Base rettangolare', voxels: [[0,0,0], [1,0,0], [2,0,0], [0,0,1], [1,0,1], [2,0,1]] },
        { name: 'Pilastro a L verticale', voxels: [[0,0,0], [1,0,0], [2,0,0], [0,1,0], [0,2,0]] },
        { name: 'Ponte basso', voxels: [[0,0,0], [2,0,0], [0,1,0], [1,1,0], [2,1,0], [0,0,1], [2,0,1], [0,1,1], [1,1,1], [2,1,1]] },
        { name: 'Nicchia aperta', voxels: [[0,0,0], [1,0,0], [2,0,0], [0,0,1], [2,0,1], [0,0,2], [2,0,2], [0,1,0], [1,1,0], [2,1,0]] },
        { name: 'Gradinata diagonale', voxels: [[0,0,0], [1,0,1], [2,0,2], [1,1,1], [2,1,2], [2,2,2]] },
        { name: 'Poltrona 3D', voxels: [[0,0,0], [1,0,0], [2,0,0], [0,0,1], [1,0,1], [2,0,1], [0,1,0], [1,1,0], [2,1,0], [0,1,1], [2,1,1], [0,2,0], [1,2,0], [2,2,0]] },
        { name: 'Blocco a T rovesciata', voxels: [[0,0,1], [1,0,1], [2,0,1], [1,0,0], [1,0,2], [1,1,0], [1,1,1], [1,1,2], [1,2,1]] },
        { name: 'Sperone angolare', voxels: [[2,0,0], [2,0,1], [2,0,2], [1,0,2], [0,0,2], [2,1,0], [2,1,1], [2,1,2], [2,2,0]] },
        { name: 'Piramide a gradoni', voxels: [[0,0,0], [1,0,0], [2,0,0], [0,0,1], [1,0,1], [2,0,1], [0,0,2], [1,0,2], [2,0,2], [1,1,0], [0,1,1], [1,1,1], [2,1,1], [1,1,2], [1,2,1]] },
        { name: 'Monolite sfalsato', voxels: [[0,0,0], [1,0,0], [1,0,1], [2,0,1], [2,0,2], [1,1,0], [1,1,1], [2,1,1], [2,2,1]] }
    ],
    draw2d: [
        { name: 'Cubo unitario', voxels: [[1,0,1]] },
        { name: 'Doppio blocco affiancato', voxels: [[0,0,1], [1,0,1], [0,1,1]] },
        { name: 'Parete frontale alta', voxels: [[0,0,2], [1,0,2], [2,0,2], [0,1,2], [1,1,2], [2,1,2], [1,2,2]] },
        { name: 'Blocco a L ruotato', voxels: [[2,0,0], [2,0,1], [2,0,2], [1,0,0], [0,0,0], [2,1,2], [2,2,2]] },
        { name: 'Doppio gradino trasversale', voxels: [[0,0,0], [0,0,1], [0,0,2], [1,0,0], [1,0,1], [1,0,2], [2,0,0], [2,0,1], [2,0,2], [1,1,0], [1,1,1], [1,1,2], [2,1,0], [2,1,1], [2,1,2], [2,2,0], [2,2,1], [2,2,2]] },
        { name: 'Torrione angolare', voxels: [[0,0,0], [1,0,0], [0,0,1], [1,0,1], [0,1,0], [1,1,0], [0,1,1], [0,2,0]] },
        { name: 'Struttura a C', voxels: [[0,0,0], [1,0,0], [2,0,0], [0,0,1], [0,0,2], [1,0,2], [2,0,2], [0,1,0], [0,1,1], [0,1,2]] },
        { name: 'Due torri sfalsate', voxels: [[0,0,0], [0,1,0], [0,2,0], [1,0,1], [2,0,2], [2,1,2]] },
        { name: 'Gradinata completa', voxels: [[0,0,0], [1,0,0], [2,0,0], [0,0,1], [1,0,1], [2,0,1], [0,0,2], [1,0,2], [2,0,2], [0,1,1], [1,1,1], [2,1,1], [0,1,2], [1,1,2], [2,1,2], [0,2,2], [1,2,2], [2,2,2]] },
        { name: 'Labirinto 3D a 3 livelli', voxels: [[0,0,0], [1,0,0], [2,0,0], [2,0,1], [2,0,2], [1,0,2], [0,0,2], [0,1,0], [1,1,0], [2,1,0], [2,1,1], [0,2,0], [1,2,0]] }
    ],
    quiz: [
        { name: 'Sedia stilizzata', voxels: [[0,0,0], [2,0,0], [0,0,2], [2,0,2], [0,1,0], [1,1,0], [2,1,0], [0,1,1], [1,1,1], [2,1,1], [0,1,2], [1,1,2], [2,1,2], [0,2,0], [1,2,0], [2,2,0]] },
        { name: 'Panca con braccioli', voxels: [[0,0,0], [1,0,0], [2,0,0], [0,0,1], [1,0,1], [2,0,1], [0,1,0], [2,1,0], [0,1,1], [2,1,1]] },
        { name: 'Scaletta doppia', voxels: [[0,0,1], [1,0,1], [2,0,1], [1,1,1], [2,1,1], [2,2,1]] },
        { name: 'Tunnel passante', voxels: [[0,0,0], [0,0,1], [0,0,2], [2,0,0], [2,0,1], [2,0,2], [0,1,0], [0,1,1], [0,1,2], [2,1,0], [2,1,1], [2,1,2], [0,2,0], [1,2,0], [2,2,0], [0,2,1], [1,2,1], [2,2,1], [0,2,2], [1,2,2], [2,2,2]] },
        { name: 'Angolo alto e basso', voxels: [[0,0,2], [1,0,2], [2,0,2], [2,0,1], [2,0,0], [0,1,2], [1,1,2], [0,2,2]] },
        { name: 'Torre con terrazza', voxels: [[0,0,0], [1,0,0], [0,0,1], [1,0,1], [2,0,1], [2,0,2], [0,1,0], [1,1,0], [0,1,1], [1,1,1], [0,2,0], [0,2,1]] },
        { name: 'Croce 3D completa', voxels: [[1,0,0], [0,0,1], [1,0,1], [2,0,1], [1,0,2], [1,1,1], [1,2,1]] },
        { name: 'Podio asimmetrico', voxels: [[0,0,0], [1,0,0], [2,0,0], [0,0,1], [1,0,1], [2,0,1], [0,1,0], [1,1,0], [1,1,1], [1,2,0]] },
        { name: 'Muro a Z', voxels: [[0,0,0], [1,0,0], [1,0,1], [1,0,2], [2,0,2], [0,1,0], [1,1,0], [1,1,1], [1,2,0]] },
        { name: 'Fortezza a 3 livelli', voxels: [[0,0,0], [1,0,0], [2,0,0], [0,0,1], [2,0,1], [0,0,2], [1,0,2], [2,0,2], [0,1,0], [2,1,0], [0,1,2], [2,1,2], [0,2,0], [2,2,2]] }
    ],
    shadow: [
        { name: 'Cubo singolo', voxels: [[0,0,2]] },
        { name: 'Barra frontale', voxels: [[0,0,2], [1,0,2], [2,0,2]] },
        { name: 'Gradino laterale', voxels: [[0,0,2], [1,0,2], [2,0,2], [0,1,2]] },
        { name: 'Angolo a tre bracci', voxels: [[0,0,0], [0,1,0], [0,2,0], [0,0,1], [0,1,1], [0,0,2], [1,0,2], [2,0,2]] },
        { name: 'Arco centrale', voxels: [[0,0,1], [0,1,1], [0,2,1], [1,2,1], [2,0,1], [2,1,1], [2,2,1]] },
        { name: 'Piramide angolare', voxels: [[0,0,0], [1,0,0], [2,0,0], [0,0,1], [1,0,1], [2,0,1], [0,0,2], [1,0,2], [2,0,2], [0,1,0], [1,1,0], [0,1,1], [0,2,0]] },
        { name: 'Diagonale ascendente', voxels: [[0,0,0], [1,1,1], [2,2,2]] },
        { name: 'Cornice doppia', voxels: [[0,0,0], [0,1,0], [0,2,0], [1,2,0], [2,2,0], [2,0,0], [2,1,0], [2,0,1], [2,0,2], [2,1,2], [2,2,2]] },
        { name: 'Croce sospesa', voxels: [[1,0,1], [0,1,1], [2,1,1], [1,1,0], [1,1,2], [1,2,1]] },
        { name: 'Scultura sfalsata', voxels: [[0,0,2], [1,0,2], [0,1,1], [1,1,0], [2,1,0], [2,2,0], [0,2,1]] }
    ]
};

function getActivePuzzleList() {
    return EXERCISE_SETS_BY_MODE[exMode] || EXERCISE_SETS_BY_MODE.paint;
}

let exInitialized = false;
let exScene, exCamera, exPerspCamera, exOrthoCamera, exRenderer, exControls;
let exVoxelsGroup, exBaseGroup, exGuidesGroup, exBeamsGroup;
let exRaycaster, exMouse;

let exMode = 'paint';
let exIndex = 0;
let exScore = 0;
let exBestScoreMap = new Map();
let minVoxelsCache = new Map();

let userVoxels = [];
let userDrawnPL = Array.from({ length: 3 }, () => [false, false, false]);
let selectedQuizOption = null;
let currentQuizChoices = [];

let activePaintBrush = 'pv';
let paintedFacesMap = new Map();

let activeShadowTorch = 'pv';
let userShadowGrids = {
    pv: Array.from({ length: 3 }, () => [false, false, false]),
    po: Array.from({ length: 3 }, () => [false, false, false]),
    pl: Array.from({ length: 3 }, () => [false, false, false])
};
let exShadowTilesGroup;

function initExerciseEngine() {
    if (exInitialized) {
        loadExercise(exIndex);
        return;
    }
    exInitialized = true;

    const container = document.getElementById('ex-canvas-wrapper');
    exScene = new THREE.Scene();

    const w = container.clientWidth || 600;
    const h = container.clientHeight || 400;
    const aspect = w / h;

    exPerspCamera = new THREE.PerspectiveCamera(38, aspect, 0.1, 100);
    exPerspCamera.position.set(-4.8, 4.4, 5.2);

    const frustum = 5.4;
    exOrthoCamera = new THREE.OrthographicCamera(
        -frustum * aspect / 2,
        frustum * aspect / 2,
        frustum / 2,
        -frustum / 2,
        0.1,
        100
    );
    exOrthoCamera.position.copy(exPerspCamera.position);
    exCamera = exPerspCamera;

    exRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    exRenderer.setSize(w, h);
    exRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(exRenderer.domElement);

    exControls = new THREE.OrbitControls(exCamera, exRenderer.domElement);
    exControls.enableDamping = true;
    exControls.dampingFactor = 0.08;
    exControls.target.set(0, 1.0, 0);
    exControls.minDistance = 3.5;
    exControls.maxDistance = 16;

    exScene.add(new THREE.AmbientLight(0xffffff, 0.78));
    const exDir1 = new THREE.DirectionalLight(0xffffff, 0.65);
    exDir1.position.set(5, 10, 7);
    exScene.add(exDir1);

    const exDir2 = new THREE.DirectionalLight(0xe0f2fe, 0.3);
    exDir2.position.set(-5, 4, -5);
    exScene.add(exDir2);

    exBaseGroup = new THREE.Group();
    exScene.add(exBaseGroup);

    exGuidesGroup = new THREE.Group();
    exScene.add(exGuidesGroup);

    exVoxelsGroup = new THREE.Group();
    exScene.add(exVoxelsGroup);

    exBeamsGroup = new THREE.Group();
    exScene.add(exBeamsGroup);

    exShadowTilesGroup = new THREE.Group();
    exScene.add(exShadowTilesGroup);

    const poWall = new THREE.Mesh(
        new THREE.PlaneGeometry(3, 3),
        new THREE.MeshBasicMaterial({
            map: createExerciseWallTexture('PO', '#bfdbfe', '#2563eb', false),
            transparent: true,
            opacity: 0.45,
            side: THREE.DoubleSide,
            depthWrite: false
        })
    );
    poWall.rotation.x = -Math.PI / 2;
    poWall.position.set(0, 0, 0);
    exGuidesGroup.add(poWall);

    const poGridMat = new THREE.LineBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.55 });
    for (let i = 0; i <= 3; i++) {
        const pos = -1.5 + i;
        exGuidesGroup.add(new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([
                new THREE.Vector3(-1.5, 0.002, pos),
                new THREE.Vector3(1.5, 0.002, pos)
            ]),
            poGridMat
        ));
        exGuidesGroup.add(new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([
                new THREE.Vector3(pos, 0.002, -1.5),
                new THREE.Vector3(pos, 0.002, 1.5)
            ]),
            poGridMat
        ));
    }

    const tileGeo = new THREE.PlaneGeometry(0.96, 0.96);
    for (let x = 0; x < 3; x++) {
        for (let z = 0; z < 3; z++) {
            const tileMat = new THREE.MeshBasicMaterial({
                color: 0x60a5fa,
                transparent: true,
                opacity: 0.14,
                side: THREE.DoubleSide,
                depthWrite: false
            });
            const tile = new THREE.Mesh(tileGeo, tileMat);
            tile.rotation.x = -Math.PI / 2;
            tile.position.set(x - 1, 0.004, z - 1);
            tile.userData.baseCoord = [x, z];
            exBaseGroup.add(tile);
        }
    }

    buildExerciseGuides();

    exRaycaster = new THREE.Raycaster();
    exMouse = new THREE.Vector2();

    const domEl = exRenderer.domElement;
    let pointerDownPos = { x: 0, y: 0 };
    let longPressTimer = null;
    let longPressTriggered = false;

    const cancelLongPress = () => {
        if (longPressTimer) {
            clearTimeout(longPressTimer);
            longPressTimer = null;
        }
    };

    const getVoxelHitFromEvent = (clientX, clientY) => {
        const rect = domEl.getBoundingClientRect();
        exMouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        exMouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;
        exRaycaster.setFromCamera(exMouse, exCamera);
        const voxelHits = exRaycaster.intersectObjects(exVoxelsGroup.children, false);
        return voxelHits.length > 0 ? voxelHits[0] : null;
    };

    domEl.addEventListener('pointerdown', (e) => {
        pointerDownPos = { x: e.clientX, y: e.clientY };
        longPressTriggered = false;
        cancelLongPress();

        if (exMode === 'build3d' && e.button === 0) {
            longPressTimer = setTimeout(() => {
                const hit = getVoxelHitFromEvent(e.clientX, e.clientY);
                if (hit) {
                    const [vx, vy, vz] = hit.object.userData.voxelCoord;
                    removeUserVoxel(vx, vy, vz);
                    longPressTriggered = true;
                }
            }, 420);
        }
    });

    domEl.addEventListener('pointermove', (e) => {
        if (Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y) > 8) {
            cancelLongPress();
        }
    });

    domEl.addEventListener('pointercancel', cancelLongPress);

    domEl.addEventListener('pointerup', (e) => {
        cancelLongPress();
        if (longPressTriggered) {
            longPressTriggered = false;
            return;
        }
        const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
        if (dist > 6) return;

        const rect = domEl.getBoundingClientRect();
        exMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        exMouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        exRaycaster.setFromCamera(exMouse, exCamera);

        if (exMode === 'paint' && e.button === 0) {
            const voxelHits = exRaycaster.intersectObjects(exVoxelsGroup.children, false);
            if (voxelHits.length > 0) {
                const hit = voxelHits[0];
                const [vx, vy, vz] = hit.object.userData.voxelCoord;
                const faceIdx = hit.face.materialIndex;
                handlePaintFaceClick(vx, vy, vz, faceIdx);
            }
            return;
        }

        if (exMode === 'shadow' && e.button === 0) {
            const wallHits = exRaycaster.intersectObjects(exShadowTilesGroup.children, false);
            const matchingHit = wallHits.find(h => h.object.userData.wallView === activeShadowTorch);
            if (matchingHit) {
                const { wallView, row, col } = matchingHit.object.userData;
                toggleShadowCell(wallView, row, col);
            }
            return;
        }

        if (exMode !== 'build3d') return;

        if (e.button === 2) {
            const voxelHits = exRaycaster.intersectObjects(exVoxelsGroup.children, false);
            if (voxelHits.length > 0) {
                const [vx, vy, vz] = voxelHits[0].object.userData.voxelCoord;
                removeUserVoxel(vx, vy, vz);
            }
            return;
        }

        if (e.button !== 0) return;

        const voxelHits = exRaycaster.intersectObjects(exVoxelsGroup.children, false);
        if (voxelHits.length > 0) {
            const hit = voxelHits[0];
            const [vx, vy, vz] = hit.object.userData.voxelCoord;
            const n = hit.face.normal;
            const nx = vx + Math.round(n.x);
            const ny = vy + Math.round(n.y);
            const nz = vz + Math.round(n.z);
            addUserVoxel(nx, ny, nz);
            return;
        }

        const baseHits = exRaycaster.intersectObjects(exBaseGroup.children, false);
        const tileHit = baseHits.find(h => h.object.userData && h.object.userData.baseCoord);
        if (tileHit) {
            const [bx, bz] = tileHit.object.userData.baseCoord;
            addUserVoxel(bx, 0, bz);
        }
    });

    domEl.addEventListener('contextmenu', (e) => e.preventDefault());

    loadExercise(0);
}

function createExerciseWallTexture(label, bgHex, accentHex, alignRight = false) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 512, 512);

    ctx.fillStyle = accentHex;
    ctx.font = '700 78px "JetBrains Mono", monospace';
    ctx.textBaseline = 'top';
    if (alignRight) {
        ctx.textAlign = 'right';
        ctx.fillText(label, 488, 18);
    } else {
        ctx.textAlign = 'left';
        ctx.fillText(label, 24, 18);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    return tex;
}

function buildExerciseGuides() {
    const backWall = new THREE.Mesh(
        new THREE.PlaneGeometry(3, 3),
        new THREE.MeshBasicMaterial({
            map: createExerciseWallTexture('PV', '#fecaca', '#dc2626', false),
            transparent: true,
            opacity: 0.45,
            side: THREE.DoubleSide
        })
    );
    backWall.position.set(0, 1.5, -1.52);
    exGuidesGroup.add(backWall);

    const rightWall = new THREE.Mesh(
        new THREE.PlaneGeometry(3, 3),
        new THREE.MeshBasicMaterial({
            map: createExerciseWallTexture('PL', '#a7f3d0', '#059669', true),
            transparent: true,
            opacity: 0.45,
            side: THREE.DoubleSide
        })
    );
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(1.52, 1.5, 0);
    exGuidesGroup.add(rightWall);

    const gridMat = new THREE.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.45 });
    for (let i = 0; i <= 3; i++) {
        const pos = -1.5 + i;
        exGuidesGroup.add(new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([
                new THREE.Vector3(-1.5, i, -1.51),
                new THREE.Vector3(1.5, i, -1.51)
            ]),
            gridMat
        ));

        exGuidesGroup.add(new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([
                new THREE.Vector3(pos, 0, -1.51),
                new THREE.Vector3(pos, 3, -1.51)
            ]),
            gridMat
        ));

        exGuidesGroup.add(new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([
                new THREE.Vector3(1.51, i, -1.5),
                new THREE.Vector3(1.51, i, 1.5)
            ]),
            gridMat
        ));

        exGuidesGroup.add(new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([
                new THREE.Vector3(1.51, 0, pos),
                new THREE.Vector3(1.51, 3, pos)
            ]),
            gridMat
        ));
    }
}

function resetExercisePerspective() {
    if (!exInitialized || !exRenderer) return;
    exCamera = exPerspCamera;
    exControls.object = exCamera;
    exCamera.position.set(-4.8, 4.4, 5.2);
    exControls.target.set(0, 1.0, 0);
    exControls.update();
}

function resetExerciseAxonometric() {
    if (!exInitialized || !exRenderer) return;
    const container = document.getElementById('ex-canvas-wrapper');
    const aspect = (container.clientWidth || 600) / (container.clientHeight || 400);
    const frustum = 5.4;
    exOrthoCamera.left = -frustum * aspect / 2;
    exOrthoCamera.right = frustum * aspect / 2;
    exOrthoCamera.top = frustum / 2;
    exOrthoCamera.bottom = -frustum / 2;
    exOrthoCamera.zoom = 1.05;
    exOrthoCamera.updateProjectionMatrix();

    exCamera = exOrthoCamera;
    exControls.object = exCamera;
    exCamera.position.set(-5.5, 5.2, 5.5);
    exControls.target.set(0, 1.0, 0);
    exControls.update();
}

function onExerciseResize() {
    const container = document.getElementById('ex-canvas-wrapper');
    if (!container || !exRenderer) return;
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (w === 0 || h === 0) return;
    const aspect = w / h;

    exPerspCamera.aspect = aspect;
    exPerspCamera.updateProjectionMatrix();

    const frustum = 5.4;
    exOrthoCamera.left = -frustum * aspect / 2;
    exOrthoCamera.right = frustum * aspect / 2;
    exOrthoCamera.top = frustum / 2;
    exOrthoCamera.bottom = -frustum / 2;
    exOrthoCamera.updateProjectionMatrix();

    exRenderer.setSize(w, h);
}

function computeOrthogonalGrids(voxelList) {
    const pv = Array.from({ length: 3 }, () => [false, false, false]);
    const po = Array.from({ length: 3 }, () => [false, false, false]);
    const pl = Array.from({ length: 3 }, () => [false, false, false]);

    voxelList.forEach(([x, y, z]) => {
        if (x >= 0 && x < 3 && y >= 0 && y < 3 && z >= 0 && z < 3) {
            pv[2 - y][x] = true;
            po[z][x] = true;
            pl[2 - y][z] = true;
        }
    });

    return { pv, po, pl };
}

function gridsEqual(g1, g2) {
    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
            if (g1[r][c] !== g2[r][c]) return false;
        }
    }
    return true;
}

function getMinVoxelsForGrids(grids) {
    const key = JSON.stringify(grids);
    if (minVoxelsCache.has(key)) return minVoxelsCache.get(key);

    const candidates = [];
    for (let x = 0; x < 3; x++) {
        for (let y = 0; y < 3; y++) {
            for (let z = 0; z < 3; z++) {
                if (grids.pv[2 - y][x] && grids.po[z][x] && grids.pl[2 - y][z]) {
                    candidates.push([x, y, z]);
                }
            }
        }
    }

    const countTrue = (g) => g.flat().filter(Boolean).length;
    const lowerBound = Math.max(countTrue(grids.pv), countTrue(grids.po), countTrue(grids.pl));

    let best = candidates.length;

    function backtrack(idx, chosen, pvMask, poMask, plMask) {
        if (chosen >= best) return;
        if (idx === candidates.length) {
            if (pvMask === targetPvMask && poMask === targetPoMask && plMask === targetPlMask) {
                best = chosen;
            }
            return;
        }
        const rem = candidates.length - idx;
        if (chosen + rem < lowerBound) return;

        const [x, y, z] = candidates[idx];
        const bPv = 1 << ((2 - y) * 3 + x);
        const bPo = 1 << (z * 3 + x);
        const bPl = 1 << ((2 - y) * 3 + z);

        backtrack(idx + 1, chosen + 1, pvMask | bPv, poMask | bPo, plMask | bPl);
        backtrack(idx + 1, chosen, pvMask, poMask, plMask);
    }

    let targetPvMask = 0, targetPoMask = 0, targetPlMask = 0;
    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
            if (grids.pv[r][c]) targetPvMask |= (1 << (r * 3 + c));
            if (grids.po[r][c]) targetPoMask |= (1 << (r * 3 + c));
            if (grids.pl[r][c]) targetPlMask |= (1 << (r * 3 + c));
        }
    }

    backtrack(0, 0, 0, 0, 0);
    minVoxelsCache.set(key, best);
    return best;
}

function renderVoxelList3D(list, colorHex = 0xcbd5e1) {
    while (exVoxelsGroup.children.length > 0) {
        exVoxelsGroup.remove(exVoxelsGroup.children[0]);
    }

    const boxGeo = new THREE.BoxGeometry(0.96, 0.96, 0.96);
    const isShadowMode = exMode === 'shadow';
    const faceMaterials = new THREE.MeshLambertMaterial({
        color: colorHex,
        transparent: isShadowMode,
        opacity: isShadowMode ? 0.42 : 1.0,
        depthWrite: !isShadowMode
    });

    list.forEach(([x, y, z]) => {
        const mesh = new THREE.Mesh(boxGeo, faceMaterials);
        mesh.position.set(x - 1, y + 0.5, z - 1);
        mesh.userData.voxelCoord = [x, y, z];

        const edges = new THREE.EdgesGeometry(boxGeo);
        mesh.add(new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0x0f172a })));
        exVoxelsGroup.add(mesh);
    });
}

function addUserVoxel(x, y, z) {
    if (x < 0 || x > 2 || y < 0 || y > 2 || z < 0 || z > 2) return;
    const exists = userVoxels.some(([vx, vy, vz]) => vx === x && vy === y && vz === z);
    if (!exists) {
        userVoxels.push([x, y, z]);
        renderVoxelList3D(userVoxels, 0xcbd5e1);
    }
}

function removeUserVoxel(x, y, z) {
    userVoxels = userVoxels.filter(([vx, vy, vz]) => !(vx === x && vy === y && vz === z));
    renderVoxelList3D(userVoxels, 0xcbd5e1);
}

function clearUserVoxels() {
    userVoxels = [];
    renderVoxelList3D(userVoxels, 0xcbd5e1);
}

function setExerciseMode(mode) {
    exMode = mode;
    ['paint', 'build3d', 'draw2d', 'quiz', 'shadow'].forEach(m => {
        const btn = document.getElementById(`btn-ex-mode-${m}`);
        if (!btn) return;
        btn.className = (m === mode) ? 'sel-tab is-active' : 'sel-tab';
    });

    exIndex = 0;
    loadExercise(0);
}

function clearShadowBeams() {
    if (exBeamsGroup) {
        while (exBeamsGroup.children.length > 0) {
            exBeamsGroup.remove(exBeamsGroup.children[0]);
        }
    }
    if (exShadowTilesGroup) {
        while (exShadowTilesGroup.children.length > 0) {
            exShadowTilesGroup.remove(exShadowTilesGroup.children[0]);
        }
    }
}

function renderEditablePLGrid() {
    const el = document.getElementById('ex-grid-pl');
    el.innerHTML = '';
    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `w-6 h-6 sm:w-8 sm:h-8 aspect-square shrink-0 rounded-[4px] border transition cursor-pointer ${
                userDrawnPL[r][c]
                    ? 'bg-emerald-600 border-emerald-800 shadow-inner'
                    : 'bg-white border-emerald-300 hover:bg-emerald-50'
            }`;
            btn.onclick = () => {
                userDrawnPL[r][c] = !userDrawnPL[r][c];
                renderEditablePLGrid();
            };
            el.appendChild(btn);
        }
    }
}

function buildQuizOptions(correctIdx) {
    selectedQuizOption = null;
    const pool = getActivePuzzleList();
    const correctPuzzle = pool[correctIdx];
    const correctGrids = computeOrthogonalGrids(correctPuzzle.voxels);

    const otherIndices = pool.map((_, i) => i).filter(i => i !== correctIdx);
    const d1 = computeOrthogonalGrids(pool[otherIndices[0]].voxels);
    const d2 = computeOrthogonalGrids(pool[otherIndices[1]].voxels);
    const d3 = { pv: correctGrids.pl, po: correctGrids.po, pl: correctGrids.pv };

    const rawChoices = [
        { isCorrect: true, grids: correctGrids },
        { isCorrect: false, grids: d1 },
        { isCorrect: false, grids: d2 },
        { isCorrect: false, grids: d3 }
    ];

    currentQuizChoices = rawChoices
        .map((item, idx) => ({ item, sort: (idx * 7 + correctIdx * 3) % 11 }))
        .sort((a, b) => a.sort - b.sort)
        .map(x => x.item);

    const container = document.getElementById('ex-quiz-options');
    container.innerHTML = '';

    currentQuizChoices.forEach((choice, idx) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.id = `quiz-opt-${idx}`;
        card.className = 'p-2.5 rounded-sm border-2 border-slate-300 bg-[#f6f5f0] hover:border-slate-500 transition flex flex-col items-center gap-1.5 text-left';
        card.onclick = () => {
            selectedQuizOption = idx;
            currentQuizChoices.forEach((_, j) => {
                const cEl = document.getElementById(`quiz-opt-${j}`);
                cEl.className = j === idx
                    ? 'p-2.5 rounded-sm border-2 border-[#1a1a1a] bg-white transition flex flex-col items-center gap-1.5 text-left'
                    : 'p-2.5 rounded-sm border-2 border-slate-300 bg-[#f6f5f0] hover:border-slate-500 transition flex flex-col items-center gap-1.5 text-left';
            });
        };

        const title = document.createElement('div');
        title.className = 'w-full font-mono-tech text-xs font-bold text-slate-700';
        title.textContent = `Opzione ${String.fromCharCode(65 + idx)}`;
        card.appendChild(title);

        const orthoBox = document.createElement('div');
        orthoBox.className = 'grid grid-cols-2 bg-white p-1.5 rounded-sm border border-slate-300';

        const makeMiniGrid = (grid, color) => {
            const gEl = document.createElement('div');
            gEl.className = 'grid grid-cols-3 gap-[2px] bg-slate-200 p-[2px] rounded-[3px] border border-slate-300';
            for (let r = 0; r < 3; r++) {
                for (let c = 0; c < 3; c++) {
                    const dot = document.createElement('div');
                    dot.className = `w-2.5 h-2.5 sm:w-3 sm:h-3 aspect-square rounded-[1.5px] ${grid[r][c] ? color : 'bg-white'}`;
                    gEl.appendChild(dot);
                }
            }
            return gEl;
        };

        const qPv = document.createElement('div');
        qPv.className = 'flex flex-col items-start gap-[2px] pr-1 pb-1 border-r border-b border-slate-400 justify-self-end self-end';
        const lblPv = document.createElement('span');
        lblPv.className = 'font-mono-tech text-[8px] font-bold text-red-700 leading-none';
        lblPv.textContent = 'PV';
        qPv.appendChild(lblPv);
        qPv.appendChild(makeMiniGrid(choice.grids.pv, 'bg-red-600'));
        orthoBox.appendChild(qPv);

        const qPl = document.createElement('div');
        qPl.className = 'flex flex-col items-end gap-[2px] pl-1 pb-1 border-b border-slate-400 justify-self-start self-end';
        const lblPl = document.createElement('span');
        lblPl.className = 'font-mono-tech text-[8px] font-bold text-emerald-700 leading-none';
        lblPl.textContent = 'PL';
        qPl.appendChild(lblPl);
        qPl.appendChild(makeMiniGrid(choice.grids.pl, 'bg-emerald-600'));
        orthoBox.appendChild(qPl);

        const qPo = document.createElement('div');
        qPo.className = 'flex flex-col items-start gap-[2px] pr-1 pt-1 border-r border-slate-400 justify-self-end self-start';
        qPo.appendChild(makeMiniGrid(choice.grids.po, 'bg-blue-600'));
        const lblPo = document.createElement('span');
        lblPo.className = 'font-mono-tech text-[8px] font-bold text-blue-700 leading-none';
        lblPo.textContent = 'PO';
        qPo.appendChild(lblPo);
        orthoBox.appendChild(qPo);

        const qArc = document.createElement('div');
        qArc.className = 'justify-self-start self-start flex items-start justify-start';
        qArc.innerHTML = `<svg viewBox="0 0 36 36" class="w-[36px] h-[36px] sm:w-[42px] sm:h-[42px]" fill="none">
            <path d="M 0 5 A 5 5 0 0 0 5 0" stroke="#10b981" stroke-width="0.9" stroke-dasharray="1.8 1.2"/>
            <path d="M 0 17 A 17 17 0 0 0 17 0" stroke="#10b981" stroke-width="0.9" stroke-dasharray="1.8 1.2"/>
            <path d="M 0 29 A 29 29 0 0 0 29 0" stroke="#10b981" stroke-width="0.9" stroke-dasharray="1.8 1.2"/>
        </svg>`;
        orthoBox.appendChild(qArc);

        card.appendChild(orthoBox);
        container.appendChild(card);
    });
}

function selectPaintBrush(brush) {
    activePaintBrush = brush;
    ['pv', 'po', 'pl'].forEach(b => {
        const btn = document.getElementById(`btn-brush-${b}`);
        if (!btn) return;
        btn.className = `brush-btn brush-${b} font-mono-tech${b === brush ? ' is-active' : ''}`;
    });
}

function buildPaintableSolid3D(voxelList) {
    while (exVoxelsGroup.children.length > 0) {
        exVoxelsGroup.remove(exVoxelsGroup.children[0]);
    }

    const boxGeo = new THREE.BoxGeometry(0.98, 0.98, 0.98);
    const brushHex = {
        none: 0xcbd5e1,
        pv: 0xef4444,
        po: 0x2563eb,
        pl: 0x10b981
    };

    voxelList.forEach(([x, y, z]) => {
        const mats = [];
        for (let f = 0; f < 6; f++) {
            const key = `${x},${y},${z},${f}`;
            const assigned = paintedFacesMap.get(key) || 'none';
            mats.push(new THREE.MeshLambertMaterial({ color: brushHex[assigned] }));
        }

        const mesh = new THREE.Mesh(boxGeo, mats);
        mesh.position.set(x - 1, y + 0.5, z - 1);
        mesh.userData.voxelCoord = [x, y, z];

        const edges = new THREE.EdgesGeometry(boxGeo);
        mesh.add(new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0x0f172a })));
        exVoxelsGroup.add(mesh);
    });
}

function handlePaintFaceClick(x, y, z, faceIdx) {
    const key = `${x},${y},${z},${faceIdx}`;
    const current = paintedFacesMap.get(key);
    if (current === activePaintBrush) {
        paintedFacesMap.delete(key);
    } else {
        paintedFacesMap.set(key, activePaintBrush);
    }
    buildPaintableSolid3D(getActivePuzzleList()[exIndex].voxels);
}

function isFaceExposed(voxelList, x, y, z, faceIdx) {
    const offsets = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
    ];
    const [dx, dy, dz] = offsets[faceIdx];
    const nx = x + dx;
    const ny = y + dy;
    const nz = z + dz;
    return !voxelList.some(([vx, vy, vz]) => vx === nx && vy === ny && vz === nz);
}

function getRequiredFaceView(faceIdx) {
    if (faceIdx === 4) return 'pv';
    if (faceIdx === 2) return 'po';
    if (faceIdx === 1) return 'pl';
    return 'none';
}

function renderInteractiveShadowGrid(elementId, grid, activeColorClass, emptyBorderClass, viewKey) {
    const el = document.getElementById(elementId);
    el.innerHTML = '';
    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `w-6 h-6 sm:w-8 sm:h-8 aspect-square shrink-0 rounded-[4px] border transition cursor-pointer ${
                grid[r][c]
                    ? `${activeColorClass} shadow-inner`
                    : `bg-white ${emptyBorderClass} hover:bg-slate-100`
            }`;
            btn.onclick = () => toggleShadowCell(viewKey, r, c);
            el.appendChild(btn);
        }
    }
}

function renderAllShadowGrids() {
    renderInteractiveShadowGrid('ex-grid-pv', userShadowGrids.pv, 'bg-red-600 border-red-800', 'border-red-300', 'pv');
    renderInteractiveShadowGrid('ex-grid-po', userShadowGrids.po, 'bg-blue-600 border-blue-800', 'border-blue-300', 'po');
    renderInteractiveShadowGrid('ex-grid-pl', userShadowGrids.pl, 'bg-emerald-600 border-emerald-800', 'border-emerald-300', 'pl');
    renderShadowTiles3D();
}

function toggleShadowCell(view, r, c) {
    userShadowGrids[view][r][c] = !userShadowGrids[view][r][c];
    renderAllShadowGrids();
}

function renderShadowTiles3D() {
    if (!exShadowTilesGroup) return;
    while (exShadowTilesGroup.children.length > 0) {
        exShadowTilesGroup.remove(exShadowTilesGroup.children[0]);
    }
    if (exMode !== 'shadow') return;

    const tileGeo = new THREE.PlaneGeometry(0.92, 0.92);
    const activeColors = { pv: 0xdc2626, po: 0x2563eb, pl: 0x059669 };
    const idleColors = { pv: 0xfecaca, po: 0xbfdbfe, pl: 0xa7f3d0 };

    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
            const isActive = userShadowGrids.pv[r][c];
            const isFocused = activeShadowTorch === 'pv';
            const mesh = new THREE.Mesh(
                tileGeo,
                new THREE.MeshBasicMaterial({
                    color: isActive ? activeColors.pv : idleColors.pv,
                    transparent: true,
                    opacity: isActive ? 0.85 : (isFocused ? 0.35 : 0.08),
                    side: THREE.DoubleSide,
                    depthWrite: false
                })
            );
            mesh.position.set(c - 1, (2 - r) + 0.5, -1.505);
            mesh.userData = { wallView: 'pv', row: r, col: c };
            exShadowTilesGroup.add(mesh);
        }
    }

    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
            const isActive = userShadowGrids.po[r][c];
            const isFocused = activeShadowTorch === 'po';
            const mesh = new THREE.Mesh(
                tileGeo,
                new THREE.MeshBasicMaterial({
                    color: isActive ? activeColors.po : idleColors.po,
                    transparent: true,
                    opacity: isActive ? 0.85 : (isFocused ? 0.35 : 0.08),
                    side: THREE.DoubleSide,
                    depthWrite: false
                })
            );
            mesh.rotation.x = -Math.PI / 2;
            mesh.position.set(c - 1, 0.012, r - 1);
            mesh.userData = { wallView: 'po', row: r, col: c };
            exShadowTilesGroup.add(mesh);
        }
    }

    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
            const isActive = userShadowGrids.pl[r][c];
            const isFocused = activeShadowTorch === 'pl';
            const mesh = new THREE.Mesh(
                tileGeo,
                new THREE.MeshBasicMaterial({
                    color: isActive ? activeColors.pl : idleColors.pl,
                    transparent: true,
                    opacity: isActive ? 0.85 : (isFocused ? 0.35 : 0.08),
                    side: THREE.DoubleSide,
                    depthWrite: false
                })
            );
            mesh.rotation.y = -Math.PI / 2;
            mesh.position.set(1.505, (2 - r) + 0.5, c - 1);
            mesh.userData = { wallView: 'pl', row: r, col: c };
            exShadowTilesGroup.add(mesh);
        }
    }
}

function castShadowBeam(view) {
    activeShadowTorch = view;

    ['pv', 'po', 'pl'].forEach(v => {
        const btn = document.getElementById(`btn-torch-${v}`);
        if (!btn) return;
        btn.className = `brush-btn brush-${v} font-mono-tech${v === view ? ' is-active' : ''}`;
    });

    while (exBeamsGroup.children.length > 0) {
        exBeamsGroup.remove(exBeamsGroup.children[0]);
    }

    const puzzle = getActivePuzzleList()[exIndex];
    const rayColor = view === 'pv' ? 0xef4444 : (view === 'po' ? 0x2563eb : 0x10b981);
    const rayMat = new THREE.LineDashedMaterial({
        color: rayColor,
        dashSize: 0.16,
        gapSize: 0.10,
        transparent: true,
        opacity: 0.85
    });

    puzzle.voxels.forEach(([x, y, z]) => {
        const wx = x - 1;
        const wy = y + 0.5;
        const wz = z - 1;
        let pStart, pEnd;

        if (view === 'pv') {
            pStart = new THREE.Vector3(wx, wy, 2.3);
            pEnd = new THREE.Vector3(wx, wy, -1.5);
        } else if (view === 'po') {
            pStart = new THREE.Vector3(wx, 3.8, wz);
            pEnd = new THREE.Vector3(wx, 0.02, wz);
        } else {
            pStart = new THREE.Vector3(-2.3, wy, wz);
            pEnd = new THREE.Vector3(1.5, wy, wz);
        }

        const lineGeo = new THREE.BufferGeometry().setFromPoints([pStart, pEnd]);
        const line = new THREE.Line(lineGeo, rayMat);
        line.computeLineDistances();
        exBeamsGroup.add(line);

        const dot = new THREE.Mesh(
            new THREE.SphereGeometry(0.06, 10, 10),
            new THREE.MeshBasicMaterial({ color: 0xfacc15 })
        );
        dot.position.copy(pStart);
        exBeamsGroup.add(dot);
    });

    renderShadowTiles3D();
}

function loadExercise(idx) {
    const pool = getActivePuzzleList();
    exIndex = (idx + pool.length) % pool.length;
    const puzzle = pool[exIndex];
    const grids = computeOrthogonalGrids(puzzle.voxels);

    document.getElementById('ex-header-title').textContent = `Es. ${exIndex + 1} · ${puzzle.name}`;
    document.getElementById('ex-level-badge').textContent = `${exIndex + 1}/${pool.length}`;

    const fb = document.getElementById('ex-feedback');
    fb.textContent = '';

    const buildTools = document.getElementById('ex-build-tools');
    const viewsPanel = document.getElementById('ex-views-panel');
    const quizPanel = document.getElementById('ex-quiz-panel');
    const paintPanel = document.getElementById('ex-paint-panel');
    const shadowPanel = document.getElementById('ex-shadow-panel');
    const plBadge = document.getElementById('ex-pl-badge');

    clearShadowBeams();

    buildTools.classList.add('hidden');
    buildTools.classList.remove('flex');
    paintPanel.classList.add('hidden');
    paintPanel.classList.remove('flex');
    shadowPanel.classList.add('hidden');
    shadowPanel.classList.remove('flex');
    quizPanel.classList.add('hidden');
    quizPanel.classList.remove('flex');
    viewsPanel.classList.remove('hidden');
    plBadge.textContent = 'PL';

    if (exMode === 'paint') {
        paintPanel.classList.remove('hidden');
        paintPanel.classList.add('flex');
        paintedFacesMap.clear();
        selectPaintBrush('pv');

        buildPaintableSolid3D(puzzle.voxels);
        renderStaticGrid('ex-grid-pv', grids.pv, 'bg-red-600 border-red-800', 'border-red-300');
        renderStaticGrid('ex-grid-po', grids.po, 'bg-blue-600 border-blue-800', 'border-blue-300');
        renderStaticGrid('ex-grid-pl', grids.pl, 'bg-emerald-600 border-emerald-800', 'border-emerald-300');
    } else if (exMode === 'build3d') {
        buildTools.classList.remove('hidden');
        buildTools.classList.add('flex');

        userVoxels = [];
        renderVoxelList3D([], 0xcbd5e1);
        renderStaticGrid('ex-grid-pv', grids.pv, 'bg-red-600 border-red-800', 'border-red-300');
        renderStaticGrid('ex-grid-po', grids.po, 'bg-blue-600 border-blue-800', 'border-blue-300');
        renderStaticGrid('ex-grid-pl', grids.pl, 'bg-emerald-600 border-emerald-800', 'border-emerald-300');
    } else if (exMode === 'draw2d') {
        plBadge.textContent = 'PL';

        renderVoxelList3D(puzzle.voxels, 0xcbd5e1);
        renderStaticGrid('ex-grid-pv', grids.pv, 'bg-red-600 border-red-800', 'border-red-300');
        renderStaticGrid('ex-grid-po', grids.po, 'bg-blue-600 border-blue-800', 'border-blue-300');

        userDrawnPL = Array.from({ length: 3 }, () => [false, false, false]);
        renderEditablePLGrid();
    } else if (exMode === 'quiz') {
        viewsPanel.classList.add('hidden');
        quizPanel.classList.remove('hidden');
        quizPanel.classList.add('flex');

        renderVoxelList3D(puzzle.voxels, 0xcbd5e1);
        buildQuizOptions(exIndex);
    } else if (exMode === 'shadow') {
        shadowPanel.classList.remove('hidden');
        shadowPanel.classList.add('flex');

        userShadowGrids = {
            pv: Array.from({ length: 3 }, () => [false, false, false]),
            po: Array.from({ length: 3 }, () => [false, false, false]),
            pl: Array.from({ length: 3 }, () => [false, false, false])
        };

        renderVoxelList3D(puzzle.voxels, 0xcbd5e1);
        renderAllShadowGrids();
        castShadowBeam('pv');
    }
}

function renderStaticGrid(elementId, grid, activeColorClass, emptyBorderClass) {
    const el = document.getElementById(elementId);
    el.innerHTML = '';
    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
            const cell = document.createElement('div');
            cell.className = `w-6 h-6 sm:w-8 sm:h-8 aspect-square shrink-0 rounded-[4px] border ${
                grid[r][c]
                    ? `${activeColorClass} shadow-inner`
                    : `bg-white ${emptyBorderClass}`
            }`;
            el.appendChild(cell);
        }
    }
}

function awardExercisePoints(points) {
    const key = `${exMode}-${exIndex}`;
    const prevBest = exBestScoreMap.get(key) || 0;
    if (points <= prevBest) return;

    const delta = points - prevBest;
    exBestScoreMap.set(key, points);
    exScore += delta;

    const scoreEl = document.getElementById('ex-score');
    const scoreBox = document.getElementById('ex-score-box');
    const popupEl = document.getElementById('ex-score-popup');

    scoreEl.textContent = exScore;

    if (scoreBox) {
        scoreBox.classList.remove('score-glow-active');
        void scoreBox.offsetWidth;
        scoreBox.classList.add('score-glow-active');
    }

    if (popupEl) {
        popupEl.textContent = `+${delta}`;
        popupEl.classList.remove('hidden', 'score-plus-popup');
        void popupEl.offsetWidth;
        popupEl.classList.add('score-plus-popup');
    }
}

function checkExerciseAnswer() {
    const fb = document.getElementById('ex-feedback');
    const targetPuzzle = getActivePuzzleList()[exIndex];
    const targetGrids = computeOrthogonalGrids(targetPuzzle.voxels);

    if (exMode === 'paint') {
        let wrong = 0;
        let missing = 0;

        targetPuzzle.voxels.forEach(([x, y, z]) => {
            for (let f = 0; f < 6; f++) {
                if (!isFaceExposed(targetPuzzle.voxels, x, y, z, f)) continue;
                const expected = getRequiredFaceView(f);
                const actual = paintedFacesMap.get(`${x},${y},${z},${f}`) || 'none';

                if (expected === 'none' && actual !== 'none') {
                    wrong++;
                } else if (expected !== 'none' && actual === 'none') {
                    missing++;
                } else if (expected !== 'none' && actual !== expected) {
                    wrong++;
                }
            }
        });

        if (wrong === 0 && missing === 0) {
            awardExercisePoints(10);
            fb.textContent = 'Esatto! (+10 pt)';
            fb.className = 'text-xs sm:text-sm font-bold text-emerald-700';
        } else {
            fb.textContent = `${missing > 0 ? `${missing} mancanti` : ''}${missing > 0 && wrong > 0 ? ', ' : ''}${wrong > 0 ? `${wrong} errate` : ''}`;
            fb.className = 'text-xs sm:text-sm font-bold text-red-700';
        }
    } else if (exMode === 'build3d') {
        if (userVoxels.length === 0) {
            fb.textContent = 'Inserisci i cubi';
            fb.className = 'text-xs sm:text-sm font-bold text-red-700';
            return;
        }
        const userGrids = computeOrthogonalGrids(userVoxels);
        const okPV = gridsEqual(userGrids.pv, targetGrids.pv);
        const okPO = gridsEqual(userGrids.po, targetGrids.po);
        const okPL = gridsEqual(userGrids.pl, targetGrids.pl);

        if (okPV && okPO && okPL) {
            const minNeeded = getMinVoxelsForGrids(targetGrids);
            const userCount = userVoxels.length;
            const isOptimal = userCount <= minNeeded;
            const pointsEarned = isOptimal ? 10 : 5;

            awardExercisePoints(pointsEarned);

            if (isOptimal) {
                fb.textContent = `Esatto! (+${pointsEarned} pt)`;
                fb.className = 'text-xs sm:text-sm font-bold text-emerald-700';
            } else {
                fb.textContent = `Ok (+${pointsEarned} pt, min ${minNeeded} cubi)`;
                fb.className = 'text-xs sm:text-sm font-bold text-amber-700';
            }
        } else {
            const errs = [];
            if (!okPV) errs.push('PV');
            if (!okPO) errs.push('PO');
            if (!okPL) errs.push('PL');
            fb.textContent = `Errato: ${errs.join(', ')}`;
            fb.className = 'text-xs sm:text-sm font-bold text-red-700';
        }
    } else if (exMode === 'draw2d') {
        if (gridsEqual(userDrawnPL, targetGrids.pl)) {
            awardExercisePoints(10);
            fb.textContent = 'Esatto! (+10 pt)';
            fb.className = 'text-xs sm:text-sm font-bold text-emerald-700';
        } else {
            fb.textContent = 'PL errato';
            fb.className = 'text-xs sm:text-sm font-bold text-red-700';
        }
    } else if (exMode === 'quiz') {
        if (selectedQuizOption === null) {
            fb.textContent = 'Scegli un’opzione';
            fb.className = 'text-xs sm:text-sm font-bold text-red-700';
            return;
        }
        if (currentQuizChoices[selectedQuizOption].isCorrect) {
            awardExercisePoints(10);
            fb.textContent = 'Esatto! (+10 pt)';
            fb.className = 'text-xs sm:text-sm font-bold text-emerald-700';
        } else {
            fb.textContent = 'Errato';
            fb.className = 'text-xs sm:text-sm font-bold text-red-700';
        }
    } else if (exMode === 'shadow') {
        const okPV = gridsEqual(userShadowGrids.pv, targetGrids.pv);
        const okPO = gridsEqual(userShadowGrids.po, targetGrids.po);
        const okPL = gridsEqual(userShadowGrids.pl, targetGrids.pl);

        if (okPV && okPO && okPL) {
            awardExercisePoints(10);
            fb.textContent = 'Esatto! (+10 pt)';
            fb.className = 'text-xs sm:text-sm font-bold text-emerald-700';
        } else {
            const errs = [];
            if (!okPV) errs.push('PV');
            if (!okPO) errs.push('PO');
            if (!okPL) errs.push('PL');
            fb.textContent = `Errato: ${errs.join(', ')}`;
            fb.className = 'text-xs sm:text-sm font-bold text-red-700';
        }
    }
}

function showExerciseSolution() {
    const fb = document.getElementById('ex-feedback');
    const targetPuzzle = getActivePuzzleList()[exIndex];
    const targetGrids = computeOrthogonalGrids(targetPuzzle.voxels);

    if (exMode === 'paint') {
        paintedFacesMap.clear();
        targetPuzzle.voxels.forEach(([x, y, z]) => {
            for (let f = 0; f < 6; f++) {
                if (!isFaceExposed(targetPuzzle.voxels, x, y, z, f)) continue;
                const req = getRequiredFaceView(f);
                if (req !== 'none') {
                    paintedFacesMap.set(`${x},${y},${z},${f}`, req);
                }
            }
        });
        buildPaintableSolid3D(targetPuzzle.voxels);
        fb.textContent = 'Soluzione mostrata';
        fb.className = 'text-xs sm:text-sm font-bold text-amber-800';
    } else if (exMode === 'build3d') {
        userVoxels = targetPuzzle.voxels.map(v => [...v]);
        renderVoxelList3D(userVoxels, 0xcbd5e1);
        fb.textContent = 'Soluzione mostrata';
        fb.className = 'text-xs sm:text-sm font-bold text-amber-800';
    } else if (exMode === 'draw2d') {
        userDrawnPL = targetGrids.pl.map(row => [...row]);
        renderEditablePLGrid();
        fb.textContent = 'Soluzione mostrata';
        fb.className = 'text-xs sm:text-sm font-bold text-amber-800';
    } else if (exMode === 'quiz') {
        const rightIdx = currentQuizChoices.findIndex(c => c.isCorrect);
        selectedQuizOption = rightIdx;
        currentQuizChoices.forEach((_, j) => {
            const cEl = document.getElementById(`quiz-opt-${j}`);
            cEl.className = j === rightIdx
                ? 'p-2.5 rounded-sm border-2 border-emerald-600 bg-emerald-50 transition flex flex-col items-center gap-1.5 text-left'
                : 'p-2.5 rounded-sm border-2 border-slate-300 bg-[#f6f5f0] opacity-60 transition flex flex-col items-center gap-1.5 text-left';
        });
        fb.textContent = `Soluzione: ${String.fromCharCode(65 + rightIdx)}`;
        fb.className = 'text-xs sm:text-sm font-bold text-amber-800';
    } else if (exMode === 'shadow') {
        userShadowGrids = {
            pv: targetGrids.pv.map(r => [...r]),
            po: targetGrids.po.map(r => [...r]),
            pl: targetGrids.pl.map(r => [...r])
        };
        renderAllShadowGrids();
        fb.textContent = 'Soluzione mostrata';
        fb.className = 'text-xs sm:text-sm font-bold text-amber-800';
    }
}

function nextExercise() {
    loadExercise(exIndex + 1);
}

function prevExercise() {
    loadExercise(exIndex - 1);
}
