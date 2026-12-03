let helpInitialized = false;
let helpScene, helpCamera, helpPerspCam, helpOrthoCam, helpRenderer, helpControls;
let helpPoPivot, helpPlPivot, helpPartsGroup, helpArrowsGroup;
let helpPartMeshes = { top: [], drawer: [], legs: [] };
let activeHelpPart = null;

const HELP_PARTS_INFO = {
    top: {
        name: 'Piano del tavolo',
        desc: 'Piano del tavolo: visto di fronte (PV) e di lato (PL) è una striscia sottile in alto. Visto dall’alto (PO) è il rettangolo grande che copre tutto il resto.',
        color: 0x3b82f6,
        svgFill: '#60a5fa'
    },
    drawer: {
        name: 'Cassetto (lato destro)',
        desc: 'Cassetto: è montato sotto il piano sul lato destro. Nel PV si vede davanti a destra con il pomello; nel PO è nascosto sotto il piano (tratteggiato).',
        color: 0xf59e0b,
        svgFill: '#fbbf24'
    },
    legs: {
        name: 'Le 4 gambe del tavolo',
        desc: 'Gambe: nel PV e nel PL ne vedi 2 davanti e 2 allineate dietro. Nel PO (dall’alto) sono coperte dal piano, quindi appaiono come 4 quadratini tratteggiati agli angoli.',
        color: 0x10b981,
        svgFill: '#34d399'
    }
};

function initHelpEngine() {
    if (helpInitialized) return;
    helpInitialized = true;

    const container = document.getElementById('help-canvas-wrapper');
    if (!container) return;

    helpScene = new THREE.Scene();
    const w = container.clientWidth || 640;
    const h = container.clientHeight || 420;
    const aspect = w / h;

    helpPerspCam = new THREE.PerspectiveCamera(40, aspect, 0.1, 100);
    helpPerspCam.position.set(-5.0, 4.0, 6.4);

    const frustum = 6.0;
    helpOrthoCam = new THREE.OrthographicCamera(
        -frustum * aspect / 2, frustum * aspect / 2,
        frustum / 2, -frustum / 2, 0.1, 100
    );
    helpCamera = helpPerspCam;

    helpRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    helpRenderer.setSize(w, h);
    helpRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(helpRenderer.domElement);

    helpControls = new THREE.OrbitControls(helpCamera, helpRenderer.domElement);
    helpControls.enableDamping = true;
    helpControls.dampingFactor = 0.08;
    helpControls.target.set(0, -0.2, 0);

    helpScene.add(new THREE.AmbientLight(0xffffff, 0.78));
    const d1 = new THREE.DirectionalLight(0xffffff, 0.65);
    d1.position.set(5, 9, 7);
    helpScene.add(d1);

    buildHelpTriedro();
    buildHelpTableAndArrows();

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const dom = helpRenderer.domElement;

    const checkPick = (clientX, clientY, isClick = false) => {
        const rect = dom.getBoundingClientRect();
        mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(mouse, helpCamera);

        if (isClick) {
            const arrowHits = raycaster.intersectObjects(helpArrowsGroup.children, true);
            if (arrowHits.length > 0) {
                let obj = arrowHits[0].object;
                while (obj && !obj.userData.camView) obj = obj.parent;
                if (obj && obj.userData.camView) {
                    setHelpCamera(obj.userData.camView);
                    return;
                }
            }
        }

        const partHits = raycaster.intersectObjects(helpPartsGroup.children, false);
        if (partHits.length > 0) {
            highlightHelpPart(partHits[0].object.userData.partKey);
        } else if (!isClick) {
            highlightHelpPart(null);
        }
    };

    dom.addEventListener('pointermove', (e) => checkPick(e.clientX, e.clientY, false));
    dom.addEventListener('pointerup', (e) => checkPick(e.clientX, e.clientY, true));
    window.addEventListener('resize', onHelpResize);
}

function buildHelpTriedro() {
    const S = 3.8, H = S / 2;
    const makeTex = (label, bg, fg, right = false) => {
        const c = document.createElement('canvas');
        c.width = 512; c.height = 512;
        const ctx = c.getContext('2d');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, 512, 512);
        ctx.fillStyle = fg; ctx.font = '700 64px "IBM Plex Sans", sans-serif';
        ctx.textAlign = right ? 'right' : 'left';
        ctx.fillText(label, right ? 485 : 28, 72);
        return new THREE.CanvasTexture(c);
    };

    const pv = new THREE.Mesh(new THREE.PlaneGeometry(S, S), new THREE.MeshBasicMaterial({ map: makeTex('PV', '#fef2f2', '#dc2626'), side: THREE.DoubleSide }));
    pv.position.set(0, 0, -H);
    helpScene.add(pv);

    helpPoPivot = new THREE.Group();
    helpPoPivot.position.set(0, -H, -H);
    helpScene.add(helpPoPivot);
    const po = new THREE.Mesh(new THREE.PlaneGeometry(S, S), new THREE.MeshBasicMaterial({ map: makeTex('PO', '#eff6ff', '#2563eb'), side: THREE.DoubleSide }));
    po.rotation.x = -Math.PI / 2;
    po.position.set(0, 0, H);
    helpPoPivot.add(po);

    helpPlPivot = new THREE.Group();
    helpPlPivot.position.set(H, 0, -H);
    helpScene.add(helpPlPivot);
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(S, S), new THREE.MeshBasicMaterial({ map: makeTex('PL', '#ecfdf5', '#059669', true), side: THREE.DoubleSide }));
    pl.rotation.y = -Math.PI / 2;
    pl.position.set(0, 0, H);
    helpPlPivot.add(pl);
}

function buildHelpTableAndArrows() {
    helpPartsGroup = new THREE.Group();
    helpScene.add(helpPartsGroup);

    const addPiece = (partKey, geo, x, y, z, baseColor = 0xcbd5e1) => {
        const mat = new THREE.MeshLambertMaterial({ color: baseColor });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, y, z);
        mesh.userData.partKey = partKey;
        mesh.userData.baseColor = baseColor;
        mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0x0f172a })));
        helpPartsGroup.add(mesh);
        helpPartMeshes[partKey].push(mesh);
    };

    // 1. Piano del tavolo
    addPiece('top', new THREE.BoxGeometry(1.70, 0.14, 1.20), 0, 0.10, 0, 0xdbeafe);

    // 2. Cassetto spostato a destra + pomello
    addPiece('drawer', new THREE.BoxGeometry(0.68, 0.32, 0.96), 0.34, -0.13, 0, 0xfef3c7);
    const knobGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.08, 16);
    knobGeo.rotateX(Math.PI / 2);
    addPiece('drawer', knobGeo, 0.34, -0.13, 0.52, 0x94a3b8);

    // 3. Le 4 gambe del tavolo
    [
        [-0.72, -0.46, 0.46],
        [0.72, -0.46, 0.46],
        [-0.72, -0.46, -0.46],
        [0.72, -0.46, -0.46]
    ].forEach(([lx, ly, lz]) => {
        addPiece('legs', new THREE.BoxGeometry(0.14, 0.98, 0.14), lx, ly, lz, 0xcbd5e1);
    });

    // 3 Frecce "Da dove guardo?"
    helpArrowsGroup = new THREE.Group();
    helpScene.add(helpArrowsGroup);

    const addArrow = (camView, dir, origin, colorHex) => {
        const arrow = new THREE.ArrowHelper(new THREE.Vector3(...dir), new THREE.Vector3(...origin), 0.75, colorHex, 0.24, 0.16);
        arrow.traverse(c => { c.userData.camView = camView; });
        helpArrowsGroup.add(arrow);
    };

    addArrow('pv', [0, 0, -1], [0, -0.15, 1.75], 0xdc2626); // Da davanti (PV)
    addArrow('po', [0, -1, 0], [0, 1.55, 0], 0x2563eb);    // Dall'alto (PO)
    addArrow('pl', [1, 0, 0], [-1.75, -0.15, 0], 0x059669); // Da sinistra (PL)
}

function highlightHelpPart(key) {
    if (activeHelpPart === key) return;
    activeHelpPart = key;

    Object.entries(helpPartMeshes).forEach(([k, meshes]) => {
        meshes.forEach(mesh => {
            mesh.material.color.setHex(k === key ? HELP_PARTS_INFO[k].color : mesh.userData.baseColor);
        });
    });

    ['top', 'drawer', 'legs'].forEach(k => {
        const active = (k === key);
        document.querySelectorAll(`.svg-part-${k}`).forEach(el => {
            if (el.getAttribute('fill') !== 'none') {
                el.setAttribute('fill', active ? HELP_PARTS_INFO[k].svgFill : '#cbd5e1');
            } else {
                el.setAttribute('stroke', active ? HELP_PARTS_INFO[k].svgFill : '#0f172a');
                el.setAttribute('stroke-width', active ? '2.6' : '1.7');
            }
        });
    });

    const descEl = document.getElementById('help-part-desc');
    const badgeEl = document.getElementById('help-hover-badge');
    if (key && HELP_PARTS_INFO[key]) {
        if (descEl) descEl.textContent = HELP_PARTS_INFO[key].desc;
        if (badgeEl) badgeEl.textContent = HELP_PARTS_INFO[key].name;
    } else {
        if (descEl) descEl.textContent = 'Passa il cursore (o tocca) su piano, cassetto o gambe del tavolo 3D per vedere dove si disegnano sulle tre viste.';
        if (badgeEl) badgeEl.textContent = 'Tocca o passa su una parte del tavolo 3D';
    }
}

function setHelpUnfold(val) {
    if (helpPoPivot) helpPoPivot.rotation.x = val * (Math.PI / 2);
    if (helpPlPivot) helpPlPivot.rotation.y = val * (Math.PI / 2);
    if (helpArrowsGroup) helpArrowsGroup.visible = val < 0.5;
}

function setHelpCamera(mode) {
    ['3d', 'pv', 'po', 'pl', 'sheet'].forEach(k => {
        const b = document.getElementById(`help-cam-${k}`);
        if (b) b.className = `cam-btn cam-${k}${k === mode ? ' is-active' : ''}`;
    });

    if (mode === '3d') {
        setHelpUnfold(0);
        helpCamera = helpPerspCam;
        helpControls.object = helpCamera;
        helpCamera.position.set(-5.0, 4.0, 6.4);
        helpControls.target.set(0, -0.2, 0);
    } else if (mode === 'pv') {
        setHelpUnfold(0);
        helpCamera = helpOrthoCam;
        helpControls.object = helpCamera;
        helpOrthoCam.zoom = 1.6; helpOrthoCam.updateProjectionMatrix();
        helpCamera.position.set(0, 0, 9);
        helpControls.target.set(0, 0, 0);
    } else if (mode === 'po') {
        setHelpUnfold(0);
        helpCamera = helpOrthoCam;
        helpControls.object = helpCamera;
        helpOrthoCam.zoom = 1.6; helpOrthoCam.updateProjectionMatrix();
        helpCamera.position.set(0, 9, 0.01);
        helpControls.target.set(0, 0, 0);
    } else if (mode === 'pl') {
        setHelpUnfold(0);
        helpCamera = helpOrthoCam;
        helpControls.object = helpCamera;
        helpOrthoCam.zoom = 1.6; helpOrthoCam.updateProjectionMatrix();
        helpCamera.position.set(-9, 0, 0);
        helpControls.target.set(0, 0, 0);
    } else if (mode === 'sheet') {
        setHelpUnfold(1);
        helpCamera = helpOrthoCam;
        helpControls.object = helpCamera;
        helpOrthoCam.zoom = 0.95; helpOrthoCam.updateProjectionMatrix();
        helpCamera.position.set(1.9, -1.9, 10);
        helpControls.target.set(1.9, -1.9, -1.9);
    }
    helpControls.update();
}

function onHelpResize() {
    const container = document.getElementById('help-canvas-wrapper');
    if (!container || !helpRenderer) return;
    const w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    const aspect = w / h;
    helpPerspCam.aspect = aspect;
    helpPerspCam.updateProjectionMatrix();
    const frustum = 6.0;
    helpOrthoCam.left = -frustum * aspect / 2;
    helpOrthoCam.right = frustum * aspect / 2;
    helpOrthoCam.top = frustum / 2;
    helpOrthoCam.bottom = -frustum / 2;
    helpOrthoCam.updateProjectionMatrix();
    helpRenderer.setSize(w, h);
}
