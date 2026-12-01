let isMobilePreview = false;

function toggleMobilePreview() {
    isMobilePreview = !isMobilePreview;
    document.body.classList.toggle('mobile-preview-mode', isMobilePreview);

    const homeBtn = document.getElementById('btn-mobile-preview-home');
    const headerBtn = document.getElementById('btn-mobile-preview-header');

    if (isMobilePreview) {
        if (homeBtn) homeBtn.textContent = 'Vista Desktop';
        if (headerBtn) headerBtn.textContent = 'Desktop';
    } else {
        if (homeBtn) homeBtn.textContent = 'Vista Telefono';
        if (headerBtn) headerBtn.textContent = 'Telefono';
    }

    setTimeout(() => {
        onWindowResize();
        onExerciseResize();
    }, 50);
}

// =========================================================================
// 1. CONTENUTI DIDATTICI
// =========================================================================
const OBJECT_DATA = {
    house: {
        emoji: '🏠',
        title: 'La Casetta',
        intro: 'Una semplice casa con tetto a due falde, porta, finestre e un comignolo spostato su un lato.',
        pv: 'Vedi la facciata davanti: la porta al centro-sinistra, una finestra a destra e il comignolo sul tetto a destra.',
        po: 'Guardi come un drone dall’alto: vedi il rettangolo del tetto diviso in due falde e il quadrato del comignolo.',
        pl: 'Guardi dal lato sinistro: vedi la parete laterale con la finestra centrale e il triangolo del tetto.',
        work: 'In edilizia queste 3 viste si chiamano Pianta (PO) e Prospetti (PV e PL). Servono ai muratori per costruire la casa.'
    },
    chair: {
        emoji: '🪑',
        title: 'La Sedia',
        intro: 'Una sedia con 4 gambe, il sedile quadrato e lo schienale alto sul lato posteriore.',
        pv: 'Vedi le 2 gambe davanti, lo spessore del sedile e lo schienale dietro che sale verso l’alto.',
        po: 'Guardando da sopra vedi il quadrato del sedile e la striscia dello schienale sul bordo dietro. Le gambe sono nascoste sotto!',
        pl: 'Guardando di fianco vedi la forma a "L" della sedia: le gambe davanti, le gambe dietro e lo schienale.',
        work: 'Un falegname usa queste 3 viste per tagliare i pezzi di legno della lunghezza giusta prima di montarli.'
    },
    car: {
        emoji: '🚗',
        title: 'L’Automobile',
        intro: 'Un’auto stilizzata con cofano davanti, abitacolo con parabrezza inclinato e 4 ruote.',
        pv: 'Vedi il muso dell’auto davanti a te: paraurti, i 2 fari gialli, il parabrezza e le ruote a destra e sinistra.',
        po: 'Guardi dall’alto: vedi il cofano, il tetto dell’auto e il lunotto posteriore.',
        pl: 'Guardando di fianco: è la vista più riconoscibile! Vedi le 2 ruote tonde, il cofano basso davanti e l’abitacolo.',
        work: 'I progettisti e i carrozzieri usano le 3 viste per controllare le proporzioni e le misure dell’auto.'
    },
    handle: {
        emoji: '🚪',
        title: 'La Maniglia',
        intro: 'Una maniglia per porte composta da una rosetta tonda fissata al muro, un perno e una leva.',
        pv: 'Vedi il cerchio della rosetta fissata alla porta e tutta la lunghezza della leva orizzontale verso destra.',
        po: 'Vedi lo spessore della rosetta contro il muro, il perno che esce in avanti e la leva che piega a 90° verso destra.',
        pl: 'Guardando da sinistra vedi la rosetta di taglio, il perno e in primo piano la sezione della leva orizzontale.',
        work: 'Un fabbro o un serramentista legge questo disegno per sapere quanto sporge la maniglia dalla porta e dove fare i fori.'
    },
    bolt: {
        emoji: '🔩',
        title: 'Il Bullone Esagonale',
        intro: 'Un bullone in acciaio composto da una testa esagonale a 6 facce e da un gambo cilindrico filettato.',
        pv: 'Vedi la testa esagonale in alto con 3 facce visibili e il gambo verticale con le righe del filetto.',
        po: 'Guardando da sopra vedi l’esagono regolare della testa; il cerchio del gambo è sotto, quindi si disegna tratteggiato!',
        pl: 'Guardando di fianco l’esagono ruota di 90°: vedi 2 facce uguali della testa (leggermente più stretta) e il gambo.',
        work: 'In officina meccanica il disegno serve per scegliere la chiave inglese giusta (misura tra le facce parallele) e la lunghezza della vite.'
    },
    bracket: {
        emoji: '⚙️',
        title: 'Pezzo Meccanico (Staffa a L)',
        intro: 'Una staffa metallica ad angolo con una nervatura triangolare di rinforzo al centro.',
        pv: 'Vedi la parete verticale dietro, la base orizzontale in basso e la nervatura centrale.',
        po: 'Vedi la base rettangolare dall’alto, lo spessore della parete verticale in alto e la nervatura come una striscia centrale.',
        pl: 'È la vista più chiara: mostra subito il profilo a "L" e la nervatura triangolare di rinforzo al centro.',
        work: 'Un tornitore o un fresatore usa le 3 viste per capire le dimensioni della staffa e dove saldare la nervatura di rinforzo.'
    },
    cube: {
        emoji: '🧊',
        title: 'Il Cubo',
        intro: 'Un solido con 6 facce quadrate tutte uguali, 8 vertici e 12 spigoli della stessa lunghezza.',
        pv: 'Vedi un quadrato perfetto: corrisponde alla faccia frontale del cubo.',
        po: 'Guardando dall’alto vedi un altro quadrato identico, perfettamente allineato sotto al PV.',
        pl: 'Anche di fianco vedi lo stesso quadrato: nel cubo tutte e 3 le viste sono 3 quadrati uguali!',
        work: 'È la figura di partenza del disegno tecnico: serve per imparare ad allineare perfettamente PV, PO e PL.'
    },
    cuboid: {
        emoji: '🧱',
        title: 'Il Parallelepipedo',
        intro: 'Una scatola rettangolare con larghezza, profondità e altezza diverse tra loro.',
        pv: 'Vedi un rettangolo largo e alto (la faccia frontale).',
        po: 'Guardando dall’alto vedi un rettangolo largo quanto nel PV, ma con la profondità del solido.',
        pl: 'Guardando di fianco vedi un rettangolo stretto e alto: ha l’altezza del PV e la profondità del PO.',
        work: 'Ha la forma di un mattone, di un trave di legno o di una scatola: mostra subito come cambiano le 3 misure.'
    },
    tetrahedron: {
        emoji: '🔺',
        title: 'Il Tetraedro Regolare',
        intro: 'Una piramide triangolare formata da 4 triangoli equilateri uguali: 3 facce laterali e 1 base triangolare.',
        pv: 'Vedi un triangolo isoscele con lo spigolo anteriore che sale fino al vertice centrale in alto.',
        po: 'Guardando dall’alto vedi il triangolo equilatero di base con i 3 spigoli che si uniscono al vertice al centro.',
        pl: 'Guardando di fianco vedi un triangolo inclinato perché il vertice in alto si trova sopra il baricentro della base.',
        work: 'Insegna a proiettare un vertice centrale (il baricentro del triangolo) sulle tre viste senza sbagliare l’allineamento.'
    },
    pyramid: {
        emoji: '🏜️',
        title: 'La Piramide a Base Quadrata',
        intro: 'Ha una base quadrata appoggiata in basso e 4 facce triangolari che si incontrano in un unico vertice (apice) in alto.',
        pv: 'Vedi un triangolo isoscele: la base è il lato del quadrato e la punta è il vertice centrale.',
        po: 'Guardando dall’alto vedi il quadrato di base con le due diagonali che si incrociano nel vertice al centro.',
        pl: 'Guardando di fianco vedi un triangolo isoscele identico a quello del PV.',
        work: 'Si usa nei tetti a padiglione e nelle coperture: mostra la differenza tra l’altezza della piramide e lo spigolo inclinato.'
    },
    cylinder: {
        emoji: '🥫',
        title: 'Il Cilindro',
        intro: 'Un solido rotondo con due basi circolari (una sopra e una sotto) e una superficie curva.',
        pv: 'Guardando di fronte un cilindro non vedi la curva: vedi un semplice rettangolo!',
        po: 'Guardando dall’alto vedi il cerchio della base superiore con i due assi di simmetria.',
        pl: 'Guardando di fianco vedi un altro rettangolo identico a quello del PV.',
        work: 'Tubi, perni, barattoli e colonne sono cilindri: è fondamentale capire che un cerchio nel PO diventa un rettangolo nel PV e nel PL.'
    },
    cone: {
        emoji: '🎉',
        title: 'Il Cono',
        intro: 'Un solido di rotazione con una base circolare piatta e una superficie curva che sale fino a una punta (vertice).',
        pv: 'Guardando di fronte vedi un triangolo isoscele con l’asse di simmetria verticale al centro.',
        po: 'Guardando dall’alto vedi il cerchio della base con i due assi e il punto centrale che indica il vertice.',
        pl: 'Guardando di fianco vedi un triangolo isoscele identico a quello del PV.',
        work: 'Imbuti, punte da trapano, cappelli e coni stradali hanno questa forma: come per il cilindro, la curva vista di fronte diventa una linea dritta.'
    },
    pentagonal_prism: {
        emoji: '⬠',
        title: 'Prisma a Base Pentagonale',
        intro: 'Un prisma verticale con due basi a forma di pentagono regolare (5 lati) e 5 facce laterali rettangolari.',
        pv: 'Vedi 3 facce rettangolari affiancate (una larga al centro e due più strette ai lati) divise da 2 spigoli verticali.',
        po: 'Guardando dall’alto vedi il pentagono regolare con 5 lati uguali.',
        pl: 'Guardando di fianco vedi 2 facce rettangolari di diversa larghezza divise da uno spigolo verticale.',
        work: 'Permette di esercitarsi con poligoni dispari (5 lati), dove la vista frontale e quella laterale sono asimmetriche.'
    },
    hexagonal_prism: {
        emoji: '⬡',
        title: 'Prisma a Base Esagonale',
        intro: 'Un prisma verticale con due basi a forma di esagono regolare (6 lati) e 6 facce laterali rettangolari.',
        pv: 'Vedi 3 facce rettangolari: una faccia centrale più larga e due facce inclinate ai lati.',
        po: 'Guardando dall’alto vedi l’esagono regolare a 6 lati.',
        pl: 'Guardando di fianco vedi 2 facce rettangolari uguali divise da uno spigolo verticale proprio al centro.',
        work: 'È la forma dei dadi, dei bulloni e delle chiavi esagonali: nel PV mostra 3 facce, nel PL mostra 2 facce uguali.'
    },
    grp_prism_pyramid: {
        emoji: '🏛️',
        title: 'Prisma + Piramide',
        intro: 'Un parallelepipedo di base sormontato sul lato sinistro da una piramide a base quadrata.',
        pv: 'Vedi il rettangolo della base in basso e, sopra a sinistra, il triangolo della piramide allineato allo spigolo.',
        po: 'Guardando dall’alto vedi il rettangolo grande della base e, a sinistra, il quadrato con le diagonali della piramide.',
        pl: 'Guardando di fianco la piramide è centrata sopra la larghezza del parallelepipedo.',
        work: 'Esercizio classico da verifica: allena a posizionare un solido appoggiato sopra un altro rispettando gli allineamenti tra PO, PV e PL.'
    },
    grp_box_cylinder: {
        emoji: '🔋',
        title: 'Parallelepipedo + Cilindro',
        intro: 'Un parallelepipedo a sinistra affiancato a terra da un cilindro verticale più alto a destra.',
        pv: 'Vedi due rettangoli affiancati: il parallelepipedo a sinistra e il cilindro più alto a destra con il suo asse.',
        po: 'Guardando dall’alto vedi il rettangolo a sinistra e il cerchio tangente a destra con i due assi.',
        pl: 'Guardando da sinistra il parallelepipedo davanti copre in parte il cilindro dietro: la parte nascosta va tratteggiata!',
        work: 'Insegna a distinguere le linee continue (in primo piano) da quelle tratteggiate (nascoste dietro un altro solido).'
    },
    grp_cube_cone: {
        emoji: '⛺',
        title: 'Cubo + Cono',
        intro: 'Un cubo appoggiato a sinistra e un cono più alto appoggiato a destra.',
        pv: 'Vedi il quadrato del cubo a sinistra e il triangolo isoscele del cono a destra con l’asse verticale.',
        po: 'Guardando dall’alto vedi il quadrato a sinistra e il cerchio con il punto centrale del vertice a destra.',
        pl: 'Guardando da sinistra il cubo in primo piano nasconde la base del cono dietro di sé, lasciando spuntare la punta in alto.',
        work: 'Permette di esercitarsi sulla sovrapposizione tra spigoli dritti e superfici curve.'
    },
    grp_two_prisms: {
        emoji: '📐',
        title: 'Prismi Sovrapposti a L',
        intro: 'Un parallelepipedo basso in primo piano incrociato con un prisma alto posto dietro a destra.',
        pv: 'Vedi il prisma basso davanti che nasconde lo spigolo inferiore del prisma alto dietro (linea tratteggiata).',
        po: 'Guardando dall’alto vedi la composizione a "L" formata dai due rettangoli dei prismi.',
        pl: 'Guardando da sinistra vedi il profilo a gradino con il prisma alto dietro e quello basso davanti.',
        work: 'È la base per capire le compenetrazioni e gli spigoli nascosti nei pezzi meccanici ed edilizi.'
    }
};

// =========================================================================
// PASSAGGI "COME SI DISEGNA" (PER I SOLIDI)
// =========================================================================
const DRAW_STEPS_DATA = {
    cube: [
        { title: 'Squadratura e assi', desc: 'Dividi il foglio in 4 quadranti con la Linea di Terra (LT) orizzontale e l’asse verticale al centro.' },
        { title: 'Disegna la base sul PO', desc: 'Nel quadrante PO in basso a sinistra disegna il quadrato di base con tratto leggero (matita 2H).' },
        { title: 'Proietta nel PV', desc: 'Con la squadra porta i lati verticali del quadrato dal PO verso il PV e fissa l’altezza uguale al lato.' },
        { title: 'Ribalta verso il PL', desc: 'Traccia le linee orizzontali dal PO fino all’asse verticale e ribaltale con il compasso (puntando al centro).' },
        { title: 'Costruisci il PL', desc: 'Fai salire le linee dal compasso nel PL e incrociale con l’altezza del PV: ottieni il terzo quadrato.' },
        { title: 'Ripasso finale (HB)', desc: 'Ricalca i tre quadrati con matita HB: nel cubo tutte e tre le viste sono quadrati identici.' }
    ],
    cuboid: [
        { title: 'Squadratura e assi', desc: 'Dividi il foglio con la Linea di Terra (LT) orizzontale e l’asse verticale.' },
        { title: 'Disegna il PO (pianta)', desc: 'Nel PO disegna il rettangolo di base con la larghezza e la profondità del parallelepipedo.' },
        { title: 'Proietta nel PV', desc: 'Porta su nel PV i due lati verticali del PO e misura l’altezza del solido: ottieni il rettangolo frontale.' },
        { title: 'Ribalta la profondità', desc: 'Porta le linee orizzontali dal PO all’asse centrale e ribaltale con il compasso verso destra.' },
        { title: 'Costruisci il PL', desc: 'Incrocia nel PL la profondità ribaltata dal PO con l’altezza proiettata orizzontalmente dal PV.' },
        { title: 'Ripasso finale (HB)', desc: 'Ricalca con tratto marcato i tre rettangoli: PV (larghezza × altezza), PO (larghezza × profondità), PL (profondità × altezza).' }
    ],
    tetrahedron: [
        { title: 'Squadratura e assi', desc: 'Prepara la Linea di Terra (LT) e l’asse verticale per dividere i piani PV, PO e PL.' },
        { title: 'Triangolo equilatero nel PO', desc: 'Nel PO costruisci il triangolo equilatero di base con il compasso e trova il centro (baricentro) unendo i vertici ai lati opposti.' },
        { title: 'Proietta i vertici nel PV', desc: 'Porta i vertici della base sulla base del PV e fai salire il centro fino all’altezza del tetraedro.' },
        { title: 'Ribalta le misure con il compasso', desc: 'Proietta orizzontalmente i 3 vertici della base e il centro dal PO all’asse, poi ribaltali con il compasso.' },
        { title: 'Costruisci il profilo nel PL', desc: 'Incrocia nel PL la posizione dei vertici di base e del vertice superiore: il triangolo appare asimmetrico.' },
        { title: 'Ripasso finale (HB)', desc: 'Ricalca nel PO i 3 spigoli interni verso il centro, nel PV lo spigolo centrale e nel PL i contorni definitivi.' }
    ],
    pyramid: [
        { title: 'Squadratura e assi', desc: 'Dividi il foglio con la Linea di Terra (LT) e l’asse verticale.' },
        { title: 'Quadrato e diagonali nel PO', desc: 'Nel PO disegna il quadrato di base e traccia le due diagonali: il loro incrocio è il vertice della piramide.' },
        { title: 'Proietta la piramide nel PV', desc: 'Porta i lati del quadrato nel PV e fai salire il centro fino all’altezza della piramide, poi unisci al vertice.' },
        { title: 'Ribalta verso il PL', desc: 'Proietta i lati del quadrato e il centro fino all’asse verticale e ribalta le tre misure con il compasso.' },
        { title: 'Costruisci il triangolo nel PL', desc: 'Porta su nel PL i lati e l’altezza dal PV: collega la base al vertice superiore.' },
        { title: 'Ripasso finale (HB)', desc: 'Ricalca con matita HB il quadrato e le due diagonali nel PO e i due triangoli isosceli nel PV e nel PL.' }
    ],
    cylinder: [
        { title: 'Squadratura e assi', desc: 'Dividi il foglio con la Linea di Terra (LT) e l’asse verticale.' },
        { title: 'Cerchio e assi nel PO', desc: 'Nel PO traccia i due assi perpendicolari (tratto-punto) e disegna con il compasso il cerchio di base.' },
        { title: 'Proietta nel PV', desc: 'Proietta i bordi esterni del cerchio e l’asse centrale verso il PV, poi chiudi il rettangolo all’altezza stabilita.' },
        { title: 'Ribalta il cerchio', desc: 'Porta dal PO verso l’asse i due bordi esterni e l’asse orizzontale, poi ribaltali con il compasso.' },
        { title: 'Costruisci il PL', desc: 'Fai salire le linee nel PL e incrociale con l’altezza del PV: ottieni un secondo rettangolo identico.' },
        { title: 'Ripasso finale (HB)', desc: 'Ricalca il cerchio nel PO, i due rettangoli nel PV e nel PL e disegna gli assi di simmetria tratto-punto.' }
    ],
    cone: [
        { title: 'Squadratura e assi', desc: 'Dividi il foglio con la Linea di Terra (LT) e l’asse verticale.' },
        { title: 'Base circolare nel PO', desc: 'Nel PO disegna i due assi perpendicolari e traccia il cerchio di base con il compasso.' },
        { title: 'Triangolo nel PV', desc: 'Proietta nel PV i bordi del cerchio sulla base e fai salire l’asse centrale fino al vertice: ottieni un triangolo isoscele.' },
        { title: 'Ribalta le misure', desc: 'Porta orizzontalmente i bordi del cerchio e l’asse fino alla linea verticale e ribalta con il compasso.' },
        { title: 'Triangolo nel PL', desc: 'Incrocia nel PL la larghezza ribaltata con l’altezza del vertice dal PV per tracciare il triangolo laterale.' },
        { title: 'Ripasso finale (HB)', desc: 'Ricalca il cerchio (evidenziando il punto centrale), i due triangoli isosceli e gli assi di simmetria tratto-punto.' }
    ],
    pentagonal_prism: [
        { title: 'Squadratura e assi', desc: 'Dividi il foglio con la Linea di Terra (LT) e l’asse verticale.' },
        { title: 'Pentagono regolare nel PO', desc: 'Nel PO costruisci con il compasso il pentagono regolare a 5 lati uguali.' },
        { title: 'Proietta i 5 vertici nel PV', desc: 'Fai salire tutti e 5 i vertici del pentagono verso il PV e chiudi in alto all’altezza del prisma.' },
        { title: 'Ribalta i vertici', desc: 'Proietta orizzontalmente tutti i vertici dal PO all’asse centrale e ribaltali con il compasso.' },
        { title: 'Costruisci le facce nel PL', desc: 'Fai salire nel PL le linee ribaltate fino all’altezza del PV per individuare gli spigoli laterali.' },
        { title: 'Ripasso finale (HB)', desc: 'Ricalca il pentagono nel PO, le 3 facce visibili nel PV e le 2 facce rettangolari nel PL.' }
    ],
    hexagonal_prism: [
        { title: 'Squadratura e assi', desc: 'Dividi il foglio con la Linea di Terra (LT) e l’asse verticale.' },
        { title: 'Esagono regolare nel PO', desc: 'Nel PO traccia la circonferenza e dividila in 6 parti uguali con lo stesso raggio per ottenere l’esagono.' },
        { title: 'Proietta i vertici nel PV', desc: 'Porta nel PV i 4 allineamenti verticali dei vertici e traccia l’altezza del prisma.' },
        { title: 'Ribalta verso il PL', desc: 'Proietta orizzontalmente i lati paralleli e i vertici dell’esagono fino all’asse, poi ribalta con il compasso.' },
        { title: 'Costruisci il PL', desc: 'Fai salire nel PL i due estremi e l’asse centrale fino all’altezza del PV.' },
        { title: 'Ripasso finale (HB)', desc: 'Ricalca l’esagono nel PO, le 3 facce rettangolari nel PV e le 2 facce uguali nel PL.' }
    ]
};

const OBJECT_KEYS = ['house', 'chair', 'car', 'handle', 'bolt', 'bracket'];
const SOLID_KEYS = ['cube', 'cuboid', 'tetrahedron', 'pyramid', 'cylinder', 'cone', 'pentagonal_prism', 'hexagonal_prism'];
const GROUP_KEYS = ['grp_prism_pyramid', 'grp_box_cylinder', 'grp_cube_cone', 'grp_two_prisms'];
let currentSection = 'objects';
let lastObjectKey = 'house';
let lastSolidKey = 'cube';
let lastGroupKey = 'grp_prism_pyramid';

// Stato guida "Come si disegna" (0 = disattivata, 1..6 = passo corrente)
let howToDrawActive = false;
let howToDrawStep = 6;

function showHomeScreen() {
    closeHowToDraw(true);
    document.getElementById('home-screen').classList.remove('hidden');
    document.getElementById('app-header').classList.add('hidden');
    document.getElementById('main-explorer').classList.add('hidden');
    document.getElementById('main-explorer').classList.remove('grid');
    document.getElementById('main-exercises').classList.add('hidden');
    document.getElementById('main-exercises').classList.remove('flex');
}

function openAppSection(section) {
    document.getElementById('home-screen').classList.add('hidden');
    document.getElementById('app-header').classList.remove('hidden');
    switchSection(section);
}

function switchSection(section) {
    currentSection = section;
    if (section !== 'solids') {
        closeHowToDraw(true);
    }

    const tabObj = document.getElementById('tab-section-objects');
    const tabSol = document.getElementById('tab-section-solids');
    const tabGrp = document.getElementById('tab-section-groups');
    const tabEx = document.getElementById('tab-section-exercises');

    const selObj = document.getElementById('selector-objects');
    const selSol = document.getElementById('selector-solids');
    const selGrp = document.getElementById('selector-groups');
    const selEx = document.getElementById('selector-exercises');

    const mainExplorer = document.getElementById('main-explorer');
    const mainExercises = document.getElementById('main-exercises');

    const inactiveTabClass = 'nav-tab';
    const activeTabClass = 'nav-tab is-active';

    tabObj.className = inactiveTabClass;
    tabSol.className = inactiveTabClass;
    if (tabGrp) tabGrp.className = inactiveTabClass;
    tabEx.className = inactiveTabClass;

    [selObj, selSol, selGrp, selEx].forEach(el => {
        if (!el) return;
        el.classList.add('hidden');
        el.classList.remove('flex');
    });

    if (section === 'exercises') {
        tabEx.className = activeTabClass;
        selEx.classList.remove('hidden');
        selEx.classList.add('flex');

        mainExplorer.classList.add('hidden');
        mainExplorer.classList.remove('grid');
        mainExercises.classList.remove('hidden');
        mainExercises.classList.add('flex');

        initExerciseEngine();
        onExerciseResize();
        return;
    }

    mainExercises.classList.add('hidden');
    mainExercises.classList.remove('flex');
    mainExplorer.classList.remove('hidden');
    mainExplorer.classList.add('grid');

    if (section === 'objects') {
        tabObj.className = activeTabClass;
        selObj.classList.remove('hidden');
        selObj.classList.add('flex');
        selectObject(lastObjectKey);
    } else if (section === 'groups') {
        if (tabGrp) tabGrp.className = activeTabClass;
        if (selGrp) {
            selGrp.classList.remove('hidden');
            selGrp.classList.add('flex');
        }
        selectObject(lastGroupKey);
    } else {
        tabSol.className = activeTabClass;
        selSol.classList.remove('hidden');
        selSol.classList.add('flex');
        selectObject(lastSolidKey);
    }
    onWindowResize();
}

// =========================================================================
// LOGICA GUIDA "COME SI DISEGNA"
// =========================================================================
function toggleHowToDraw() {
    if (!SOLID_KEYS.includes(currentObjectKey)) return;
    if (howToDrawActive) {
        closeHowToDraw();
    } else {
        openHowToDraw();
    }
}

function openHowToDraw() {
    if (!SOLID_KEYS.includes(currentObjectKey)) return;
    howToDrawActive = true;
    howToDrawStep = 1;

    const btn = document.getElementById('btn-how-to-draw');
    if (btn) {
        btn.className = 'ml-1 px-2.5 py-1 bg-amber-900 text-white border border-amber-900 font-semibold text-xs transition cursor-pointer';
    }
    const bar = document.getElementById('how-to-draw-bar');
    if (bar) {
        bar.classList.remove('hidden');
        bar.classList.add('flex');
    }

    // Porta subito la vista sul Foglio 2D aperto
    setCameraView('sheet');
    updateHowToDrawUI();
}

function closeHowToDraw(silent = false) {
    howToDrawActive = false;
    howToDrawStep = 6;

    const btn = document.getElementById('btn-how-to-draw');
    if (btn) {
        btn.className = 'ml-1 px-2.5 py-1 bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-600 font-semibold text-xs transition cursor-pointer';
    }
    const bar = document.getElementById('how-to-draw-bar');
    if (bar) {
        bar.classList.add('hidden');
        bar.classList.remove('flex');
    }

    if (!silent && SOLID_KEYS.includes(currentObjectKey)) {
        updatePlaneTextures(currentObjectKey);
        buildProjectionRays(currentObjectKey);
        applyUnfold(unfoldProgress);
    }
}

function prevDrawStep() {
    if (!howToDrawActive || howToDrawStep <= 1) return;
    howToDrawStep--;
    updateHowToDrawUI();
}

function nextDrawStep() {
    if (!howToDrawActive || howToDrawStep >= 6) return;
    howToDrawStep++;
    updateHowToDrawUI();
}

function updateHowToDrawUI() {
    const steps = DRAW_STEPS_DATA[currentObjectKey];
    if (!steps) return;

    const info = steps[howToDrawStep - 1];
    document.getElementById('htd-step-badge').textContent = `Passo ${howToDrawStep}/6`;
    document.getElementById('htd-step-title').textContent = info.title;
    document.getElementById('htd-step-desc').textContent = info.desc;

    const prevBtn = document.getElementById('btn-htd-prev');
    const nextBtn = document.getElementById('btn-htd-next');
    if (prevBtn) prevBtn.disabled = (howToDrawStep <= 1);
    if (nextBtn) nextBtn.disabled = (howToDrawStep >= 6);

    updatePlaneTextures(currentObjectKey);
    buildProjectionRays(currentObjectKey);
    applyUnfold(unfoldProgress);
}

// =========================================================================
// 2. MOTORE 3D PRINCIPALE
// =========================================================================
const PLANE_SIZE = 4.2;
const HALF = PLANE_SIZE / 2;

let scene, camera, perspCamera, orthoCamera, renderer, controls;
let pvGroup, poPivotGroup, plPivotGroup;
let pvPlaneMesh, poPlaneMesh, plPlaneMesh;
let objectGroup, rays3DGroup, sheetArcsGroup;

let currentObjectKey = 'house';
let activeCameraMode = '3d';
let unfoldProgress = 0;
let targetUnfold = null;
let showRays = true;
let showObject = true;

function initScene() {
    const container = document.getElementById('canvas-3d-wrapper');
    if (!container) return;

    scene = new THREE.Scene();

    const w = container.clientWidth || 720;
    const h = container.clientHeight || 450;
    const aspect = w / h;

    perspCamera = new THREE.PerspectiveCamera(40, aspect, 0.1, 100);
    perspCamera.position.set(-5.2, 4.2, 6.8);

    const frustum = 6.2;
    orthoCamera = new THREE.OrthographicCamera(
        -frustum * aspect / 2,
        frustum * aspect / 2,
        frustum / 2,
        -frustum / 2,
        0.1,
        100
    );
    orthoCamera.position.copy(perspCamera.position);
    camera = perspCamera;

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.target.set(0.0, -0.1, 0.0);
    controls.minDistance = 2.5;
    controls.maxDistance = 24;

    scene.add(new THREE.AmbientLight(0xffffff, 0.72));
    const dirLight1 = new THREE.DirectionalLight(0xffffff, 0.65);
    dirLight1.position.set(6, 10, 8);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xe0f2fe, 0.35);
    dirLight2.position.set(-6, 4, -5);
    scene.add(dirLight2);

    buildTriedro();

    objectGroup = new THREE.Group();
    scene.add(objectGroup);

    rays3DGroup = new THREE.Group();
    scene.add(rays3DGroup);

    sheetArcsGroup = new THREE.Group();
    sheetArcsGroup.position.z = -HALF + 0.015;
    sheetArcsGroup.visible = false;
    scene.add(sheetArcsGroup);

    window.addEventListener('resize', onWindowResize);

    selectObject(currentObjectKey);
    applyUnfold(0);
}

function switchCamera(useOrtho) {
    if (!perspCamera || !orthoCamera || !controls) return;
    const prevPos = camera.position.clone();
    const prevTarget = controls.target.clone();
    camera = useOrtho ? orthoCamera : perspCamera;
    camera.position.copy(prevPos);
    controls.object = camera;
    controls.target.copy(prevTarget);
    onWindowResize();
    controls.update();
}

function onWindowResize() {
    const container = document.getElementById('canvas-3d-wrapper');
    if (!container || !renderer) return;
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (w === 0 || h === 0) return;

    const aspect = w / h;
    perspCamera.aspect = aspect;
    perspCamera.updateProjectionMatrix();

    const frustum = 6.2;
    orthoCamera.left = -frustum * aspect / 2;
    orthoCamera.right = frustum * aspect / 2;
    orthoCamera.top = frustum / 2;
    orthoCamera.bottom = -frustum / 2;
    orthoCamera.updateProjectionMatrix();

    renderer.setSize(w, h);
}

// =========================================================================
// 3. I 3 PIANI (PV, PO, PL) E LINEA DI TERRA
// =========================================================================
function buildTriedro() {
    const planeGeo = new THREE.PlaneGeometry(PLANE_SIZE, PLANE_SIZE);

    pvGroup = new THREE.Group();
    pvGroup.position.set(0, 0, -HALF);
    scene.add(pvGroup);

    pvPlaneMesh = new THREE.Mesh(
        planeGeo,
        new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })
    );
    pvGroup.add(pvPlaneMesh);
    addPlaneBorder(pvGroup, 0xdc2626);

    poPivotGroup = new THREE.Group();
    poPivotGroup.position.set(0, -HALF, -HALF);
    scene.add(poPivotGroup);

    poPlaneMesh = new THREE.Mesh(
        planeGeo,
        new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })
    );
    poPlaneMesh.rotation.x = -Math.PI / 2;
    poPlaneMesh.position.set(0, 0, HALF);
    poPivotGroup.add(poPlaneMesh);
    addPlaneBorder(poPlaneMesh, 0x2563eb);

    plPivotGroup = new THREE.Group();
    plPivotGroup.position.set(HALF, 0, -HALF);
    scene.add(plPivotGroup);

    plPlaneMesh = new THREE.Mesh(
        planeGeo,
        new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })
    );
    plPlaneMesh.rotation.y = -Math.PI / 2;
    plPlaneMesh.position.set(0, 0, HALF);
    plPivotGroup.add(plPlaneMesh);
    addPlaneBorder(plPlaneMesh, 0x059669);

    const ltMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });

    const ltPvGeo = new THREE.CylinderGeometry(0.008, 0.008, PLANE_SIZE, 16);
    ltPvGeo.rotateZ(Math.PI / 2);
    const ltPvMesh = new THREE.Mesh(ltPvGeo, ltMat);
    ltPvMesh.position.set(0, -HALF, -HALF);
    scene.add(ltPvMesh);

    const ltPlGeo = new THREE.CylinderGeometry(0.008, 0.008, PLANE_SIZE, 16);
    ltPlGeo.rotateX(Math.PI / 2);
    const ltPlMesh = new THREE.Mesh(ltPlGeo, ltMat);
    ltPlMesh.position.set(0, -HALF, HALF);
    plPivotGroup.add(ltPlMesh);
}

function addPlaneBorder(parent, colorHex) {
    const edges = new THREE.EdgesGeometry(new THREE.PlaneGeometry(PLANE_SIZE, PLANE_SIZE));
    const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: colorHex }));
    line.position.z = 0.004;
    parent.add(line);
}

// =========================================================================
// 4. TEXTURE 2D DEI PIANI
// =========================================================================
function updatePlaneTextures(key) {
    if (pvPlaneMesh.material.map) pvPlaneMesh.material.map.dispose();
    if (poPlaneMesh.material.map) poPlaneMesh.material.map.dispose();
    if (plPlaneMesh.material.map) plPlaneMesh.material.map.dispose();

    pvPlaneMesh.material.map = createViewTexture('PV', key);
    poPlaneMesh.material.map = createViewTexture('PO', key);
    plPlaneMesh.material.map = createViewTexture('PL', key);

    pvPlaneMesh.material.needsUpdate = true;
    poPlaneMesh.material.needsUpdate = true;
    plPlaneMesh.material.needsUpdate = true;
}

function createViewTexture(view, key) {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');

    const themes = {
        PV: { bg: '#fef2f2', grid: '#fecaca', accent: '#dc2626', title: 'PV', sub: 'VISTA DI FRONTE' },
        PO: { bg: '#eff6ff', grid: '#bfdbfe', accent: '#2563eb', title: 'PO', sub: "VISTA DALL'ALTO" },
        PL: { bg: '#ecfdf5', grid: '#a7f3d0', accent: '#059669', title: 'PL', sub: 'VISTA DI FIANCO' }
    };
    const th = themes[view];

    ctx.fillStyle = th.bg;
    ctx.fillRect(0, 0, 1024, 1024);

    ctx.strokeStyle = th.grid;
    ctx.lineWidth = 2;
    const step = 64;
    for (let i = step; i < 1024; i += step) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, 1024);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(1024, i);
        ctx.stroke();
    }

    ctx.save();
    ctx.fillStyle = th.accent;
    if (view === 'PL') {
        ctx.textAlign = 'right';
        ctx.textBaseline = 'top';
        ctx.font = '700 84px "IBM Plex Sans", sans-serif';
        ctx.fillText(th.title, 982, 34);
        ctx.font = '700 24px "IBM Plex Sans", sans-serif';
        ctx.fillText(th.sub, 978, 122);
    } else {
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.font = '700 84px "IBM Plex Sans", sans-serif';
        const labelY = view === 'PO' ? 865 : 34;
        ctx.fillText(th.title, 42, labelY);

        ctx.font = '700 24px "IBM Plex Sans", sans-serif';
        ctx.fillText(th.sub, 46, labelY + 88);
    }
    ctx.restore();

    if (view === 'PV') {
        ctx.save();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 992, 1024, 32);
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 20px "IBM Plex Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LINEA DI TERRA (LT)', 512, 1008);
        ctx.restore();
    } else if (view === 'PL') {
        ctx.save();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 1006, 1024, 18);
        ctx.restore();
    }

    drawObject2D(ctx, view, key);

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    return tex;
}

// =========================================================================
// 5. DISEGNO 2D DELLE PROIEZIONI (CON SUPPORTO PASSO PASSO)
// =========================================================================
function drawObject2D(ctx, view, key) {
    const s = 1024 / PLANE_SIZE;
    const cx = 512;
    const cy = 512;

    const isStepGuide = howToDrawActive && SOLID_KEYS.includes(key);
    const step = isStepGuide ? howToDrawStep : 6;

    // Passo 1: solo assi e Linea di Terra
    if (isStepGuide && step === 1) return;

    // Decide se disegnare questa vista nello step corrente
    if (isStepGuide) {
        if (view === 'PO' && step < 2) return;
        if (view === 'PV' && step < 3) return;
        if (view === 'PL' && step < 5) return;
    }

    const isFinalPass = !isStepGuide || step >= 6;

    ctx.save();

    // Per i solidi e i gruppi: riempimento grigio-azzurro (#dfe5ec) solo al ripasso finale (HB)
    if (SOLID_KEYS.includes(key) || GROUP_KEYS.includes(key)) {
        const desc = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(ctx), 'fillStyle');
        Object.defineProperty(ctx, 'fillStyle', {
            configurable: true,
            get() { return desc.get.call(ctx); },
            set() { desc.set.call(ctx, isFinalPass ? '#dfe5ec' : 'rgba(223, 229, 236, 0.25)'); }
        });
    }

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const strokeSolid = (w = 5) => {
        ctx.setLineDash([]);
        if (isFinalPass) {
            ctx.strokeStyle = '#0f172a';
            ctx.lineWidth = w;
        } else {
            // Tratto sottile di costruzione (matita 2H)
            ctx.strokeStyle = '#64748b';
            ctx.lineWidth = 2.4;
        }
    };
    const strokeHidden = () => {
        ctx.setLineDash([12, 10]);
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 3.5;
    };

    if (key === 'house') {
        if (view === 'PV') {
            ctx.fillStyle = '#fde68a';
            ctx.fillRect(cx - 0.95 * s, cy - 0.25 * s, 1.90 * s, 1.10 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 0.95 * s, cy - 0.25 * s, 1.90 * s, 1.10 * s);

            ctx.fillStyle = '#cbd5e1';
            ctx.fillRect(cx + 0.47 * s, cy - 1.15 * s, 0.36 * s, 0.72 * s);
            strokeSolid(4);
            ctx.strokeRect(cx + 0.47 * s, cy - 1.15 * s, 0.36 * s, 0.72 * s);

            ctx.fillStyle = '#4ade80';
            ctx.fillRect(cx - 1.10 * s, cy - 0.95 * s, 2.20 * s, 0.70 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 1.10 * s, cy - 0.95 * s, 2.20 * s, 0.70 * s);

            ctx.fillStyle = '#92400e';
            ctx.fillRect(cx - 0.52 * s, cy + 0.20 * s, 0.44 * s, 0.65 * s);
            strokeSolid(4);
            ctx.strokeRect(cx - 0.52 * s, cy + 0.20 * s, 0.44 * s, 0.65 * s);

            ctx.fillStyle = '#bae6fd';
            ctx.fillRect(cx + 0.25 * s, cy - 0.05 * s, 0.40 * s, 0.36 * s);
            strokeSolid(4);
            ctx.strokeRect(cx + 0.25 * s, cy - 0.05 * s, 0.40 * s, 0.36 * s);
        } else if (view === 'PO') {
            ctx.fillStyle = '#4ade80';
            ctx.fillRect(cx - 1.10 * s, cy - 0.85 * s, 2.20 * s, 1.70 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 1.10 * s, cy - 0.85 * s, 2.20 * s, 1.70 * s);

            ctx.beginPath();
            ctx.moveTo(cx - 1.10 * s, cy);
            ctx.lineTo(cx + 1.10 * s, cy);
            ctx.stroke();

            ctx.fillStyle = '#cbd5e1';
            ctx.fillRect(cx + 0.47 * s, cy - 0.63 * s, 0.36 * s, 0.36 * s);
            strokeSolid(4);
            ctx.strokeRect(cx + 0.47 * s, cy - 0.63 * s, 0.36 * s, 0.36 * s);
        } else if (view === 'PL') {
            ctx.fillStyle = '#fde68a';
            ctx.fillRect(cx - 0.70 * s, cy - 0.25 * s, 1.40 * s, 1.10 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 0.70 * s, cy - 0.25 * s, 1.40 * s, 1.10 * s);

            ctx.fillStyle = '#cbd5e1';
            ctx.fillRect(cx - 0.63 * s, cy - 1.15 * s, 0.36 * s, 0.72 * s);
            strokeSolid(4);
            ctx.strokeRect(cx - 0.63 * s, cy - 1.15 * s, 0.36 * s, 0.72 * s);

            ctx.fillStyle = '#4ade80';
            ctx.beginPath();
            ctx.moveTo(cx - 0.85 * s, cy - 0.25 * s);
            ctx.lineTo(cx + 0.85 * s, cy - 0.25 * s);
            ctx.lineTo(cx, cy - 0.95 * s);
            ctx.closePath();
            ctx.fill();
            strokeSolid(5);
            ctx.stroke();

            ctx.fillStyle = '#bae6fd';
            ctx.fillRect(cx - 0.20 * s, cy - 0.05 * s, 0.40 * s, 0.36 * s);
            strokeSolid(4);
            ctx.strokeRect(cx - 0.20 * s, cy - 0.05 * s, 0.40 * s, 0.36 * s);
        }
    } else if (key === 'chair') {
        if (view === 'PV') {
            ctx.fillStyle = '#d97706';
            ctx.fillRect(cx - 0.60 * s, cy - 1.05 * s, 0.16 * s, 2.10 * s);
            ctx.fillRect(cx + 0.44 * s, cy - 1.05 * s, 0.16 * s, 2.10 * s);
            strokeSolid(4);
            ctx.strokeRect(cx - 0.60 * s, cy - 1.05 * s, 0.16 * s, 2.10 * s);
            ctx.strokeRect(cx + 0.44 * s, cy - 1.05 * s, 0.16 * s, 2.10 * s);

            ctx.fillStyle = '#f59e0b';
            ctx.fillRect(cx - 0.44 * s, cy - 1.045 * s, 0.88 * s, 0.65 * s);
            ctx.strokeRect(cx - 0.44 * s, cy - 1.045 * s, 0.88 * s, 0.65 * s);

            ctx.fillStyle = '#fbbf24';
            ctx.fillRect(cx - 0.65 * s, cy, 1.30 * s, 0.15 * s);
            ctx.strokeRect(cx - 0.65 * s, cy, 1.30 * s, 0.15 * s);

            ctx.fillStyle = '#b45309';
            ctx.fillRect(cx - 0.60 * s, cy + 0.15 * s, 0.16 * s, 0.90 * s);
            ctx.fillRect(cx + 0.44 * s, cy + 0.15 * s, 0.16 * s, 0.90 * s);
            ctx.strokeRect(cx - 0.60 * s, cy + 0.15 * s, 0.16 * s, 0.90 * s);
            ctx.strokeRect(cx + 0.44 * s, cy + 0.15 * s, 0.16 * s, 0.90 * s);
        } else if (view === 'PO') {
            ctx.fillStyle = '#fbbf24';
            ctx.fillRect(cx - 0.65 * s, cy - 0.65 * s, 1.30 * s, 1.30 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 0.65 * s, cy - 0.65 * s, 1.30 * s, 1.30 * s);

            ctx.fillStyle = '#d97706';
            ctx.fillRect(cx - 0.60 * s, cy - 0.65 * s, 1.20 * s, 0.17 * s);
            ctx.strokeRect(cx - 0.60 * s, cy - 0.65 * s, 1.20 * s, 0.17 * s);

            strokeHidden();
            ctx.strokeRect(cx - 0.60 * s, cy + 0.44 * s, 0.16 * s, 0.16 * s);
            ctx.strokeRect(cx + 0.44 * s, cy + 0.44 * s, 0.16 * s, 0.16 * s);
            ctx.strokeRect(cx - 0.60 * s, cy - 0.65 * s, 0.16 * s, 0.17 * s);
            ctx.strokeRect(cx + 0.44 * s, cy - 0.65 * s, 0.16 * s, 0.17 * s);
        } else if (view === 'PL') {
            ctx.fillStyle = '#d97706';
            ctx.fillRect(cx - 0.65 * s, cy - 1.05 * s, 0.17 * s, 2.10 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 0.65 * s, cy - 1.05 * s, 0.17 * s, 2.10 * s);

            ctx.fillStyle = '#fbbf24';
            ctx.fillRect(cx - 0.65 * s, cy, 1.30 * s, 0.15 * s);
            ctx.strokeRect(cx - 0.65 * s, cy, 1.30 * s, 0.15 * s);

            ctx.fillStyle = '#b45309';
            ctx.fillRect(cx + 0.44 * s, cy + 0.15 * s, 0.16 * s, 0.90 * s);
            ctx.strokeRect(cx + 0.44 * s, cy + 0.15 * s, 0.16 * s, 0.90 * s);
        }
    } else if (key === 'car') {
        if (view === 'PV') {
            ctx.fillStyle = '#1e293b';
            ctx.fillRect(cx - 0.72 * s, cy + 0.25 * s, 0.20 * s, 0.50 * s);
            ctx.fillRect(cx + 0.52 * s, cy + 0.25 * s, 0.20 * s, 0.50 * s);
            strokeSolid(4);
            ctx.strokeRect(cx - 0.72 * s, cy + 0.25 * s, 0.20 * s, 0.50 * s);
            ctx.strokeRect(cx + 0.52 * s, cy + 0.25 * s, 0.20 * s, 0.50 * s);

            ctx.fillStyle = '#93c5fd';
            ctx.fillRect(cx - 0.52 * s, cy - 0.45 * s, 1.04 * s, 0.50 * s);
            ctx.strokeRect(cx - 0.52 * s, cy - 0.45 * s, 1.04 * s, 0.50 * s);

            ctx.fillStyle = '#3b82f6';
            ctx.fillRect(cx - 0.65 * s, cy + 0.05 * s, 1.30 * s, 0.45 * s);
            ctx.strokeRect(cx - 0.65 * s, cy + 0.05 * s, 1.30 * s, 0.45 * s);

            ctx.fillStyle = '#fde047';
            ctx.beginPath();
            ctx.arc(cx - 0.42 * s, cy + 0.25 * s, 0.11 * s, 0, Math.PI * 2);
            ctx.arc(cx + 0.42 * s, cy + 0.25 * s, 0.11 * s, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        } else if (view === 'PO') {
            ctx.fillStyle = '#1e293b';
            [
                [-0.72, 0.31], [0.52, 0.31],
                [-0.72, -0.81], [0.52, -0.81]
            ].forEach(([rx, rz]) => {
                ctx.fillRect(cx + rx * s, cy + rz * s, 0.20 * s, 0.50 * s);
            });

            ctx.fillStyle = '#3b82f6';
            ctx.fillRect(cx - 0.65 * s, cy - 1.05 * s, 1.30 * s, 2.10 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 0.65 * s, cy - 1.05 * s, 1.30 * s, 2.10 * s);

            ctx.fillStyle = '#93c5fd';
            ctx.fillRect(cx - 0.52 * s, cy - 0.90 * s, 1.04 * s, 1.45 * s);
            ctx.strokeRect(cx - 0.52 * s, cy - 0.90 * s, 1.04 * s, 1.45 * s);

            ctx.beginPath();
            ctx.moveTo(cx - 0.52 * s, cy + 0.25 * s);
            ctx.lineTo(cx + 0.52 * s, cy + 0.25 * s);
            ctx.moveTo(cx - 0.52 * s, cy - 0.75 * s);
            ctx.lineTo(cx + 0.52 * s, cy - 0.75 * s);
            ctx.stroke();
        } else if (view === 'PL') {
            ctx.fillStyle = '#93c5fd';
            ctx.beginPath();
            ctx.moveTo(cx - 0.90 * s, cy + 0.05 * s);
            ctx.lineTo(cx - 0.75 * s, cy - 0.45 * s);
            ctx.lineTo(cx + 0.25 * s, cy - 0.45 * s);
            ctx.lineTo(cx + 0.55 * s, cy + 0.05 * s);
            ctx.closePath();
            ctx.fill();
            strokeSolid(5);
            ctx.stroke();

            ctx.fillStyle = '#3b82f6';
            ctx.fillRect(cx - 1.05 * s, cy + 0.05 * s, 2.10 * s, 0.45 * s);
            ctx.strokeRect(cx - 1.05 * s, cy + 0.05 * s, 2.10 * s, 0.45 * s);

            ctx.fillStyle = '#1e293b';
            [cx - 0.56 * s, cx + 0.56 * s].forEach(wx => {
                ctx.beginPath();
                ctx.arc(wx, cy + 0.50 * s, 0.25 * s, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            });
        }
    } else if (key === 'handle') {
        if (view === 'PV') {
            ctx.fillStyle = '#94a3b8';
            ctx.beginPath();
            ctx.arc(cx - 0.65 * s, cy, 0.42 * s, 0, Math.PI * 2);
            ctx.fill();
            strokeSolid(5);
            ctx.stroke();

            ctx.fillStyle = '#cbd5e1';
            ctx.beginPath();
            ctx.arc(cx - 0.65 * s, cy, 0.18 * s, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#e2e8f0';
            ctx.beginPath();
            ctx.roundRect(cx - 0.76 * s, cy - 0.11 * s, 1.72 * s, 0.22 * s, 0.08 * s);
            ctx.fill();
            strokeSolid(5);
            ctx.stroke();
        } else if (view === 'PO') {
            ctx.fillStyle = '#94a3b8';
            ctx.fillRect(cx - 1.07 * s, cy - 0.60 * s, 0.84 * s, 0.12 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 1.07 * s, cy - 0.60 * s, 0.84 * s, 0.12 * s);

            ctx.fillStyle = '#cbd5e1';
            ctx.fillRect(cx - 0.83 * s, cy - 0.48 * s, 0.36 * s, 0.06 * s);
            ctx.strokeRect(cx - 0.83 * s, cy - 0.48 * s, 0.36 * s, 0.06 * s);

            ctx.fillStyle = '#cbd5e1';
            ctx.fillRect(cx - 0.76 * s, cy - 0.42 * s, 0.22 * s, 0.40 * s);
            ctx.strokeRect(cx - 0.76 * s, cy - 0.42 * s, 0.22 * s, 0.40 * s);

            ctx.fillStyle = '#e2e8f0';
            ctx.fillRect(cx - 0.76 * s, cy - 0.02 * s, 1.72 * s, 0.16 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 0.76 * s, cy - 0.02 * s, 1.72 * s, 0.16 * s);
        } else if (view === 'PL') {
            ctx.fillStyle = '#94a3b8';
            ctx.fillRect(cx - 0.60 * s, cy - 0.42 * s, 0.12 * s, 0.84 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 0.60 * s, cy - 0.42 * s, 0.12 * s, 0.84 * s);

            ctx.fillStyle = '#cbd5e1';
            ctx.fillRect(cx - 0.48 * s, cy - 0.18 * s, 0.06 * s, 0.36 * s);
            ctx.strokeRect(cx - 0.48 * s, cy - 0.18 * s, 0.06 * s, 0.36 * s);

            ctx.fillStyle = '#cbd5e1';
            ctx.fillRect(cx - 0.42 * s, cy - 0.11 * s, 0.40 * s, 0.22 * s);
            ctx.strokeRect(cx - 0.42 * s, cy - 0.11 * s, 0.40 * s, 0.22 * s);

            ctx.fillStyle = '#e2e8f0';
            ctx.fillRect(cx - 0.02 * s, cy - 0.11 * s, 0.16 * s, 0.22 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 0.02 * s, cy - 0.11 * s, 0.16 * s, 0.22 * s);
        }
    } else if (key === 'bolt') {
        const R = 0.68;
        const a = R * Math.cos(Math.PI / 6);
        const r = 0.34;

        if (view === 'PV') {
            ctx.fillStyle = '#cbd5e1';
            ctx.fillRect(cx - r * s, cy - 0.35 * s, 2 * r * s, 1.20 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - r * s, cy - 0.35 * s, 2 * r * s, 1.20 * s);

            ctx.lineWidth = 2.5;
            for (let fy = 0.25; fy <= 0.75; fy += 0.12) {
                ctx.beginPath();
                ctx.moveTo(cx - r * s, cy + fy * s);
                ctx.lineTo(cx + r * s, cy + fy * s);
                ctx.stroke();
            }

            ctx.fillStyle = '#94a3b8';
            ctx.fillRect(cx - R * s, cy - 0.85 * s, 2 * R * s, 0.50 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - R * s, cy - 0.85 * s, 2 * R * s, 0.50 * s);

            ctx.beginPath();
            ctx.moveTo(cx - (R / 2) * s, cy - 0.85 * s);
            ctx.lineTo(cx - (R / 2) * s, cy - 0.35 * s);
            ctx.moveTo(cx + (R / 2) * s, cy - 0.85 * s);
            ctx.lineTo(cx + (R / 2) * s, cy - 0.35 * s);
            ctx.stroke();
        } else if (view === 'PO') {
            ctx.fillStyle = '#94a3b8';
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
                const ang = (i * Math.PI) / 3;
                const px = cx + R * Math.cos(ang) * s;
                const py = cy + R * Math.sin(ang) * s;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
            strokeSolid(5);
            ctx.stroke();

            strokeHidden();
            ctx.beginPath();
            ctx.arc(cx, cy, r * s, 0, Math.PI * 2);
            ctx.stroke();
        } else if (view === 'PL') {
            ctx.fillStyle = '#cbd5e1';
            ctx.fillRect(cx - r * s, cy - 0.35 * s, 2 * r * s, 1.20 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - r * s, cy - 0.35 * s, 2 * r * s, 1.20 * s);

            ctx.lineWidth = 2.5;
            for (let fy = 0.25; fy <= 0.75; fy += 0.12) {
                ctx.beginPath();
                ctx.moveTo(cx - r * s, cy + fy * s);
                ctx.lineTo(cx + r * s, cy + fy * s);
                ctx.stroke();
            }

            ctx.fillStyle = '#94a3b8';
            ctx.fillRect(cx - a * s, cy - 0.85 * s, 2 * a * s, 0.50 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - a * s, cy - 0.85 * s, 2 * a * s, 0.50 * s);

            ctx.beginPath();
            ctx.moveTo(cx, cy - 0.85 * s);
            ctx.lineTo(cx, cy - 0.35 * s);
            ctx.stroke();
        }
    } else if (key === 'bracket') {
        if (view === 'PV') {
            ctx.fillStyle = '#60a5fa';
            ctx.fillRect(cx - 0.75 * s, cy - 0.75 * s, 1.50 * s, 1.25 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 0.75 * s, cy - 0.75 * s, 1.50 * s, 1.25 * s);

            ctx.fillStyle = '#3b82f6';
            ctx.fillRect(cx - 0.75 * s, cy + 0.50 * s, 1.50 * s, 0.25 * s);
            ctx.strokeRect(cx - 0.75 * s, cy + 0.50 * s, 1.50 * s, 0.25 * s);

            ctx.fillStyle = '#93c5fd';
            ctx.fillRect(cx - 0.10 * s, cy - 0.55 * s, 0.20 * s, 1.05 * s);
            ctx.strokeRect(cx - 0.10 * s, cy - 0.55 * s, 0.20 * s, 1.05 * s);
        } else if (view === 'PO') {
            ctx.fillStyle = '#3b82f6';
            ctx.fillRect(cx - 0.75 * s, cy - 0.65 * s, 1.50 * s, 1.30 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 0.75 * s, cy - 0.65 * s, 1.50 * s, 1.30 * s);

            ctx.fillStyle = '#60a5fa';
            ctx.fillRect(cx - 0.75 * s, cy - 0.65 * s, 1.50 * s, 0.25 * s);
            ctx.strokeRect(cx - 0.75 * s, cy - 0.65 * s, 1.50 * s, 0.25 * s);

            ctx.fillStyle = '#93c5fd';
            ctx.fillRect(cx - 0.10 * s, cy - 0.40 * s, 0.20 * s, 0.85 * s);
            ctx.strokeRect(cx - 0.10 * s, cy - 0.40 * s, 0.20 * s, 0.85 * s);
        } else if (view === 'PL') {
            ctx.fillStyle = '#3b82f6';
            ctx.beginPath();
            ctx.moveTo(cx - 0.65 * s, cy - 0.75 * s);
            ctx.lineTo(cx - 0.40 * s, cy - 0.75 * s);
            ctx.lineTo(cx - 0.40 * s, cy + 0.50 * s);
            ctx.lineTo(cx + 0.65 * s, cy + 0.50 * s);
            ctx.lineTo(cx + 0.65 * s, cy + 0.75 * s);
            ctx.lineTo(cx - 0.65 * s, cy + 0.75 * s);
            ctx.closePath();
            ctx.fill();
            strokeSolid(5);
            ctx.stroke();

            ctx.fillStyle = '#93c5fd';
            ctx.beginPath();
            ctx.moveTo(cx - 0.40 * s, cy - 0.55 * s);
            ctx.lineTo(cx - 0.40 * s, cy + 0.50 * s);
            ctx.lineTo(cx + 0.45 * s, cy + 0.50 * s);
            ctx.closePath();
            ctx.fill();
            strokeSolid(4);
            ctx.stroke();
        }
    } else if (key === 'cube') {
        const h = 0.65;
        ctx.fillStyle = '#60a5fa';
        ctx.fillRect(cx - h * s, cy - h * s, 2 * h * s, 2 * h * s);
        strokeSolid(5);
        ctx.strokeRect(cx - h * s, cy - h * s, 2 * h * s, 2 * h * s);
    } else if (key === 'cuboid') {
        if (view === 'PV') {
            ctx.fillStyle = '#38bdf8';
            ctx.fillRect(cx - 0.85 * s, cy - 0.65 * s, 1.70 * s, 1.30 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 0.85 * s, cy - 0.65 * s, 1.70 * s, 1.30 * s);
        } else if (view === 'PO') {
            ctx.fillStyle = '#7dd3fc';
            ctx.fillRect(cx - 0.85 * s, cy - 0.45 * s, 1.70 * s, 0.90 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 0.85 * s, cy - 0.45 * s, 1.70 * s, 0.90 * s);
        } else if (view === 'PL') {
            ctx.fillStyle = '#0ea5e9';
            ctx.fillRect(cx - 0.45 * s, cy - 0.65 * s, 0.90 * s, 1.30 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 0.45 * s, cy - 0.65 * s, 0.90 * s, 1.30 * s);
        }
    } else if (key === 'tetrahedron') {
        const R = 0.82;
        const vx = R * Math.cos(Math.PI / 6);
        const vzBack = -R * Math.sin(Math.PI / 6);
        const vzFront = R;
        const yBot = -0.65;
        const yTop = 0.75;

        if (view === 'PV') {
            ctx.fillStyle = '#f87171';
            ctx.beginPath();
            ctx.moveTo(cx - vx * s, cy - yBot * s);
            ctx.lineTo(cx + vx * s, cy - yBot * s);
            ctx.lineTo(cx, cy - yTop * s);
            ctx.closePath();
            ctx.fill();
            strokeSolid(5);
            ctx.stroke();

            if (isFinalPass) {
                ctx.beginPath();
                ctx.moveTo(cx, cy - yBot * s);
                ctx.lineTo(cx, cy - yTop * s);
                ctx.stroke();
            }
        } else if (view === 'PO') {
            ctx.fillStyle = '#fca5a5';
            ctx.beginPath();
            ctx.moveTo(cx, cy + vzFront * s);
            ctx.lineTo(cx - vx * s, cy + vzBack * s);
            ctx.lineTo(cx + vx * s, cy + vzBack * s);
            ctx.closePath();
            ctx.fill();
            strokeSolid(5);
            ctx.stroke();

            if (isFinalPass) {
                ctx.beginPath();
                ctx.moveTo(cx, cy + vzFront * s);
                ctx.lineTo(cx, cy);
                ctx.moveTo(cx - vx * s, cy + vzBack * s);
                ctx.lineTo(cx, cy);
                ctx.moveTo(cx + vx * s, cy + vzBack * s);
                ctx.lineTo(cx, cy);
                ctx.stroke();
            }
        } else if (view === 'PL') {
            ctx.fillStyle = '#ef4444';
            ctx.beginPath();
            ctx.moveTo(cx + vzBack * s, cy - yBot * s);
            ctx.lineTo(cx + vzFront * s, cy - yBot * s);
            ctx.lineTo(cx, cy - yTop * s);
            ctx.closePath();
            ctx.fill();
            strokeSolid(5);
            ctx.stroke();
        }
    } else if (key === 'pyramid') {
        const b = 0.70;
        const yBot = -0.65;
        const yTop = 0.75;

        if (view === 'PV' || view === 'PL') {
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.moveTo(cx - b * s, cy - yBot * s);
            ctx.lineTo(cx + b * s, cy - yBot * s);
            ctx.lineTo(cx, cy - yTop * s);
            ctx.closePath();
            ctx.fill();
            strokeSolid(5);
            ctx.stroke();
        } else if (view === 'PO') {
            ctx.fillStyle = '#fde68a';
            ctx.fillRect(cx - b * s, cy - b * s, 2 * b * s, 2 * b * s);
            strokeSolid(5);
            ctx.strokeRect(cx - b * s, cy - b * s, 2 * b * s, 2 * b * s);

            if (isFinalPass) {
                ctx.beginPath();
                ctx.moveTo(cx - b * s, cy - b * s);
                ctx.lineTo(cx + b * s, cy + b * s);
                ctx.moveTo(cx + b * s, cy - b * s);
                ctx.lineTo(cx - b * s, cy + b * s);
                ctx.stroke();
            }
        }
    } else if (key === 'cylinder') {
        const R = 0.65;
        const h = 0.70;

        if (view === 'PV' || view === 'PL') {
            ctx.fillStyle = '#34d399';
            ctx.fillRect(cx - R * s, cy - h * s, 2 * R * s, 2 * h * s);
            strokeSolid(5);
            ctx.strokeRect(cx - R * s, cy - h * s, 2 * R * s, 2 * h * s);

            if (isFinalPass) {
                ctx.strokeStyle = '#065f46';
                ctx.lineWidth = 2.5;
                ctx.setLineDash([14, 6, 3, 6]);
                ctx.beginPath();
                ctx.moveTo(cx, cy - (h + 0.14) * s);
                ctx.lineTo(cx, cy + (h + 0.14) * s);
                ctx.stroke();
                ctx.setLineDash([]);
            }
        } else if (view === 'PO') {
            ctx.fillStyle = '#6ee7b7';
            ctx.beginPath();
            ctx.arc(cx, cy, R * s, 0, Math.PI * 2);
            ctx.fill();
            strokeSolid(5);
            ctx.stroke();

            if (isFinalPass) {
                ctx.strokeStyle = '#065f46';
                ctx.lineWidth = 2.5;
                ctx.setLineDash([14, 6, 3, 6]);
                ctx.beginPath();
                ctx.moveTo(cx - (R + 0.14) * s, cy);
                ctx.lineTo(cx + (R + 0.14) * s, cy);
                ctx.moveTo(cx, cy - (R + 0.14) * s);
                ctx.lineTo(cx, cy + (R + 0.14) * s);
                ctx.stroke();
                ctx.setLineDash([]);
            }
        }
    } else if (key === 'cone') {
        const R = 0.68;
        const yBot = -0.65;
        const yTop = 0.75;

        if (view === 'PV' || view === 'PL') {
            ctx.fillStyle = '#fb923c';
            ctx.beginPath();
            ctx.moveTo(cx - R * s, cy - yBot * s);
            ctx.lineTo(cx + R * s, cy - yBot * s);
            ctx.lineTo(cx, cy - yTop * s);
            ctx.closePath();
            ctx.fill();
            strokeSolid(5);
            ctx.stroke();

            if (isFinalPass) {
                ctx.strokeStyle = '#9a3412';
                ctx.lineWidth = 2.5;
                ctx.setLineDash([14, 6, 3, 6]);
                ctx.beginPath();
                ctx.moveTo(cx, cy - (yTop + 0.14) * s);
                ctx.lineTo(cx, cy - (yBot - 0.14) * s);
                ctx.stroke();
                ctx.setLineDash([]);
            }
        } else if (view === 'PO') {
            ctx.fillStyle = '#fed7aa';
            ctx.beginPath();
            ctx.arc(cx, cy, R * s, 0, Math.PI * 2);
            ctx.fill();
            strokeSolid(5);
            ctx.stroke();

            if (isFinalPass) {
                ctx.strokeStyle = '#9a3412';
                ctx.lineWidth = 2.5;
                ctx.setLineDash([14, 6, 3, 6]);
                ctx.beginPath();
                ctx.moveTo(cx - (R + 0.14) * s, cy);
                ctx.lineTo(cx + (R + 0.14) * s, cy);
                ctx.moveTo(cx, cy - (R + 0.14) * s);
                ctx.lineTo(cx, cy + (R + 0.14) * s);
                ctx.stroke();
                ctx.setLineDash([]);

                ctx.fillStyle = '#0f172a';
                ctx.beginPath();
                ctx.arc(cx, cy, 5, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    } else if (key === 'pentagonal_prism') {
        const R = 0.72;
        const h = 0.70;
        const verts = [];
        for (let i = 0; i < 5; i++) {
            const ang = Math.PI / 2 + (i * 2 * Math.PI) / 5;
            verts.push({ x: R * Math.cos(ang), z: R * Math.sin(ang) });
        }
        const xMin = Math.min(...verts.map(v => v.x));
        const xMax = Math.max(...verts.map(v => v.x));
        const zMin = Math.min(...verts.map(v => v.z));
        const zMax = Math.max(...verts.map(v => v.z));

        if (view === 'PV') {
            ctx.fillStyle = '#a78bfa';
            ctx.fillRect(cx + xMin * s, cy - h * s, (xMax - xMin) * s, 2 * h * s);
            strokeSolid(5);
            ctx.strokeRect(cx + xMin * s, cy - h * s, (xMax - xMin) * s, 2 * h * s);

            if (isFinalPass) {
                [verts[1].x, verts[0].x, verts[4].x].forEach(vx => {
                    ctx.beginPath();
                    ctx.moveTo(cx + vx * s, cy - h * s);
                    ctx.lineTo(cx + vx * s, cy + h * s);
                    ctx.stroke();
                });
            }
        } else if (view === 'PO') {
            ctx.fillStyle = '#c4b5fd';
            ctx.beginPath();
            verts.forEach((v, idx) => {
                const px = cx + v.x * s;
                const py = cy + v.z * s;
                if (idx === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            });
            ctx.closePath();
            ctx.fill();
            strokeSolid(5);
            ctx.stroke();
        } else if (view === 'PL') {
            ctx.fillStyle = '#8b5cf6';
            ctx.fillRect(cx + zMin * s, cy - h * s, (zMax - zMin) * s, 2 * h * s);
            strokeSolid(5);
            ctx.strokeRect(cx + zMin * s, cy - h * s, (zMax - zMin) * s, 2 * h * s);

            if (isFinalPass) {
                ctx.beginPath();
                ctx.moveTo(cx + verts[1].z * s, cy - h * s);
                ctx.lineTo(cx + verts[1].z * s, cy + h * s);
                ctx.stroke();
            }
        }
    } else if (key === 'hexagonal_prism') {
        const R = 0.72;
        const a = R * Math.cos(Math.PI / 6);
        const h = 0.70;

        if (view === 'PV') {
            ctx.fillStyle = '#f472b6';
            ctx.fillRect(cx - R * s, cy - h * s, 2 * R * s, 2 * h * s);
            strokeSolid(5);
            ctx.strokeRect(cx - R * s, cy - h * s, 2 * R * s, 2 * h * s);

            if (isFinalPass) {
                ctx.beginPath();
                ctx.moveTo(cx - (R / 2) * s, cy - h * s);
                ctx.lineTo(cx - (R / 2) * s, cy + h * s);
                ctx.moveTo(cx + (R / 2) * s, cy - h * s);
                ctx.lineTo(cx + (R / 2) * s, cy + h * s);
                ctx.stroke();
            }
        } else if (view === 'PO') {
            ctx.fillStyle = '#f9a8d4';
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
                const ang = (i * Math.PI) / 3;
                const px = cx + R * Math.cos(ang) * s;
                const py = cy + R * Math.sin(ang) * s;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
            strokeSolid(5);
            ctx.stroke();
        } else if (view === 'PL') {
            ctx.fillStyle = '#ec4899';
            ctx.fillRect(cx - a * s, cy - h * s, 2 * a * s, 2 * h * s);
            strokeSolid(5);
            ctx.strokeRect(cx - a * s, cy - h * s, 2 * a * s, 2 * h * s);

            if (isFinalPass) {
                ctx.beginPath();
                ctx.moveTo(cx, cy - h * s);
                ctx.lineTo(cx, cy + h * s);
                ctx.stroke();
            }
        }
    } else if (key === 'grp_prism_pyramid') {
        if (view === 'PV') {
            ctx.fillRect(cx - 0.90 * s, cy + 0.15 * s, 1.80 * s, 0.55 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 0.90 * s, cy + 0.15 * s, 1.80 * s, 0.55 * s);

            ctx.beginPath();
            ctx.moveTo(cx - 0.90 * s, cy + 0.15 * s);
            ctx.lineTo(cx + 0.10 * s, cy + 0.15 * s);
            ctx.lineTo(cx - 0.40 * s, cy - 0.85 * s);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        } else if (view === 'PO') {
            ctx.fillRect(cx - 0.90 * s, cy - 0.50 * s, 1.80 * s, 1.00 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 0.90 * s, cy - 0.50 * s, 1.80 * s, 1.00 * s);

            ctx.strokeRect(cx - 0.90 * s, cy - 0.50 * s, 1.00 * s, 1.00 * s);
            ctx.beginPath();
            ctx.moveTo(cx - 0.90 * s, cy - 0.50 * s);
            ctx.lineTo(cx + 0.10 * s, cy + 0.50 * s);
            ctx.moveTo(cx + 0.10 * s, cy - 0.50 * s);
            ctx.lineTo(cx - 0.90 * s, cy + 0.50 * s);
            ctx.stroke();
        } else if (view === 'PL') {
            ctx.fillRect(cx - 0.50 * s, cy + 0.15 * s, 1.00 * s, 0.55 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 0.50 * s, cy + 0.15 * s, 1.00 * s, 0.55 * s);

            ctx.beginPath();
            ctx.moveTo(cx - 0.50 * s, cy + 0.15 * s);
            ctx.lineTo(cx + 0.50 * s, cy + 0.15 * s);
            ctx.lineTo(cx, cy - 0.85 * s);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        }
    } else if (key === 'grp_box_cylinder') {
        if (view === 'PV') {
            ctx.fillRect(cx + 0.05 * s, cy - 0.75 * s, 0.90 * s, 1.45 * s);
            strokeSolid(5);
            ctx.strokeRect(cx + 0.05 * s, cy - 0.75 * s, 0.90 * s, 1.45 * s);

            ctx.fillRect(cx - 0.95 * s, cy - 0.15 * s, 1.00 * s, 0.85 * s);
            ctx.strokeRect(cx - 0.95 * s, cy - 0.15 * s, 1.00 * s, 0.85 * s);

            ctx.lineWidth = 2.5;
            ctx.setLineDash([14, 6, 3, 6]);
            ctx.beginPath();
            ctx.moveTo(cx + 0.50 * s, cy - 0.88 * s);
            ctx.lineTo(cx + 0.50 * s, cy + 0.82 * s);
            ctx.stroke();
            ctx.setLineDash([]);
        } else if (view === 'PO') {
            ctx.fillRect(cx - 0.95 * s, cy - 0.55 * s, 1.00 * s, 1.10 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 0.95 * s, cy - 0.55 * s, 1.00 * s, 1.10 * s);

            ctx.beginPath();
            ctx.arc(cx + 0.50 * s, cy, 0.45 * s, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.lineWidth = 2.5;
            ctx.setLineDash([14, 6, 3, 6]);
            ctx.beginPath();
            ctx.moveTo(cx - 0.05 * s, cy);
            ctx.lineTo(cx + 1.05 * s, cy);
            ctx.moveTo(cx + 0.50 * s, cy - 0.55 * s);
            ctx.lineTo(cx + 0.50 * s, cy + 0.55 * s);
            ctx.stroke();
            ctx.setLineDash([]);
        } else if (view === 'PL') {
            ctx.fillRect(cx - 0.45 * s, cy - 0.75 * s, 0.90 * s, 1.45 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 0.45 * s, cy - 0.75 * s, 0.90 * s, 1.45 * s);

            ctx.fillRect(cx - 0.55 * s, cy - 0.15 * s, 1.10 * s, 0.85 * s);
            ctx.strokeRect(cx - 0.55 * s, cy - 0.15 * s, 1.10 * s, 0.85 * s);

            strokeHidden();
            ctx.beginPath();
            ctx.moveTo(cx - 0.45 * s, cy - 0.15 * s);
            ctx.lineTo(cx - 0.45 * s, cy + 0.70 * s);
            ctx.moveTo(cx + 0.45 * s, cy - 0.15 * s);
            ctx.lineTo(cx + 0.45 * s, cy + 0.70 * s);
            ctx.stroke();
            ctx.setLineDash([]);
        }
    } else if (key === 'grp_cube_cone') {
        if (view === 'PV') {
            ctx.beginPath();
            ctx.moveTo(cx + 0.05 * s, cy + 0.70 * s);
            ctx.lineTo(cx + 0.95 * s, cy + 0.70 * s);
            ctx.lineTo(cx + 0.50 * s, cy - 0.80 * s);
            ctx.closePath();
            ctx.fill();
            strokeSolid(5);
            ctx.stroke();

            ctx.fillRect(cx - 0.95 * s, cy - 0.20 * s, 0.90 * s, 0.90 * s);
            ctx.strokeRect(cx - 0.95 * s, cy - 0.20 * s, 0.90 * s, 0.90 * s);

            ctx.lineWidth = 2.5;
            ctx.setLineDash([14, 6, 3, 6]);
            ctx.beginPath();
            ctx.moveTo(cx + 0.50 * s, cy - 0.92 * s);
            ctx.lineTo(cx + 0.50 * s, cy + 0.82 * s);
            ctx.stroke();
            ctx.setLineDash([]);
        } else if (view === 'PO') {
            ctx.fillRect(cx - 0.95 * s, cy - 0.45 * s, 0.90 * s, 0.90 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 0.95 * s, cy - 0.45 * s, 0.90 * s, 0.90 * s);

            ctx.beginPath();
            ctx.arc(cx + 0.50 * s, cy, 0.45 * s, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.lineWidth = 2.5;
            ctx.setLineDash([14, 6, 3, 6]);
            ctx.beginPath();
            ctx.moveTo(cx - 0.05 * s, cy);
            ctx.lineTo(cx + 1.05 * s, cy);
            ctx.moveTo(cx + 0.50 * s, cy - 0.55 * s);
            ctx.lineTo(cx + 0.50 * s, cy + 0.55 * s);
            ctx.stroke();
            ctx.setLineDash([]);
        } else if (view === 'PL') {
            ctx.beginPath();
            ctx.moveTo(cx - 0.45 * s, cy + 0.70 * s);
            ctx.lineTo(cx + 0.45 * s, cy + 0.70 * s);
            ctx.lineTo(cx, cy - 0.80 * s);
            ctx.closePath();
            ctx.fill();
            strokeSolid(5);
            ctx.stroke();

            ctx.fillRect(cx - 0.45 * s, cy - 0.20 * s, 0.90 * s, 0.90 * s);
            ctx.strokeRect(cx - 0.45 * s, cy - 0.20 * s, 0.90 * s, 0.90 * s);

            strokeHidden();
            ctx.beginPath();
            ctx.moveTo(cx - 0.45 * s, cy + 0.70 * s);
            ctx.lineTo(cx - 0.18 * s, cy - 0.20 * s);
            ctx.moveTo(cx + 0.45 * s, cy + 0.70 * s);
            ctx.lineTo(cx + 0.18 * s, cy - 0.20 * s);
            ctx.stroke();
            ctx.setLineDash([]);

            ctx.lineWidth = 2.5;
            ctx.setLineDash([14, 6, 3, 6]);
            ctx.beginPath();
            ctx.moveTo(cx, cy - 0.92 * s);
            ctx.lineTo(cx, cy + 0.82 * s);
            ctx.stroke();
            ctx.setLineDash([]);
        }
    } else if (key === 'grp_two_prisms') {
        if (view === 'PV') {
            ctx.fillRect(cx - 0.20 * s, cy - 0.75 * s, 1.05 * s, 1.45 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 0.20 * s, cy - 0.75 * s, 1.05 * s, 1.45 * s);

            ctx.fillRect(cx - 0.85 * s, cy - 0.05 * s, 1.35 * s, 0.75 * s);
            ctx.strokeRect(cx - 0.85 * s, cy - 0.05 * s, 1.35 * s, 0.75 * s);

            strokeHidden();
            ctx.beginPath();
            ctx.moveTo(cx - 0.20 * s, cy - 0.05 * s);
            ctx.lineTo(cx - 0.20 * s, cy + 0.70 * s);
            ctx.stroke();
            ctx.setLineDash([]);
        } else if (view === 'PO') {
            ctx.fillRect(cx - 0.20 * s, cy - 0.65 * s, 1.05 * s, 0.75 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 0.20 * s, cy - 0.65 * s, 1.05 * s, 0.75 * s);

            ctx.fillRect(cx - 0.85 * s, cy - 0.15 * s, 1.35 * s, 0.80 * s);
            ctx.strokeRect(cx - 0.85 * s, cy - 0.15 * s, 1.35 * s, 0.80 * s);

            strokeHidden();
            ctx.beginPath();
            ctx.moveTo(cx - 0.20 * s, cy - 0.15 * s);
            ctx.lineTo(cx - 0.20 * s, cy + 0.10 * s);
            ctx.lineTo(cx + 0.50 * s, cy + 0.10 * s);
            ctx.stroke();
            ctx.setLineDash([]);
        } else if (view === 'PL') {
            ctx.fillRect(cx - 0.65 * s, cy - 0.75 * s, 0.75 * s, 1.45 * s);
            strokeSolid(5);
            ctx.strokeRect(cx - 0.65 * s, cy - 0.75 * s, 0.75 * s, 1.45 * s);

            ctx.fillRect(cx - 0.15 * s, cy - 0.05 * s, 0.80 * s, 0.75 * s);
            ctx.strokeRect(cx - 0.15 * s, cy - 0.05 * s, 0.80 * s, 0.75 * s);

            strokeHidden();
            ctx.beginPath();
            ctx.moveTo(cx + 0.10 * s, cy - 0.05 * s);
            ctx.lineTo(cx + 0.10 * s, cy + 0.70 * s);
            ctx.stroke();
            ctx.setLineDash([]);
        }
    }

    ctx.restore();
}

// =========================================================================
// 6. MODELLI 3D AL CENTRO DEL TRIEDRO
// =========================================================================
let forcedColor = null;

function addMeshWithEdges(parent, geometry, colorHex, x = 0, y = 0, z = 0) {
    const mat = new THREE.MeshLambertMaterial({
        color: forcedColor !== null ? forcedColor : colorHex,
        side: THREE.DoubleSide
    });
    const mesh = new THREE.Mesh(geometry, mat);
    mesh.position.set(x, y, z);

    const edges = new THREE.EdgesGeometry(geometry, 24);
    const line = new THREE.LineSegments(
        edges,
        new THREE.LineBasicMaterial({ color: 0x0f172a })
    );
    mesh.add(line);

    parent.add(mesh);
    return mesh;
}

function buildObject3D(key) {
    while (objectGroup.children.length > 0) {
        objectGroup.remove(objectGroup.children[0]);
    }

    forcedColor = (SOLID_KEYS.includes(key) || GROUP_KEYS.includes(key)) ? 0xc9d3de : null;

    if (key === 'house') {
        addMeshWithEdges(objectGroup, new THREE.BoxGeometry(1.90, 1.10, 1.40), 0xfde68a, 0, -0.30, 0);

        const roofShape = new THREE.Shape();
        roofShape.moveTo(-0.85, 0);
        roofShape.lineTo(0.85, 0);
        roofShape.lineTo(0, 0.70);
        roofShape.closePath();

        const roofGeo = new THREE.ExtrudeGeometry(roofShape, { depth: 2.20, bevelEnabled: false });
        roofGeo.rotateY(Math.PI / 2);
        roofGeo.translate(-1.10, 0.25, 0);
        addMeshWithEdges(objectGroup, roofGeo, 0x4ade80, 0, 0, 0);

        addMeshWithEdges(objectGroup, new THREE.BoxGeometry(0.36, 0.72, 0.36), 0xcbd5e1, 0.65, 0.79, -0.45);
        addMeshWithEdges(objectGroup, new THREE.BoxGeometry(0.44, 0.65, 0.04), 0x92400e, -0.30, -0.525, 0.71);
        addMeshWithEdges(objectGroup, new THREE.BoxGeometry(0.40, 0.36, 0.04), 0xbae6fd, 0.45, -0.13, 0.71);
        addMeshWithEdges(objectGroup, new THREE.BoxGeometry(0.04, 0.36, 0.40), 0xbae6fd, -0.96, -0.13, 0);
    } else if (key === 'chair') {
        buildChair3D();
    } else if (key === 'car') {
        buildCar3D();
    } else if (key === 'handle') {
        buildHandle3D();
    } else if (key === 'bolt') {
        buildBolt3D();
    } else if (key === 'bracket') {
        buildBracket3D();
    } else if (key === 'cube') {
        addMeshWithEdges(objectGroup, new THREE.BoxGeometry(1.30, 1.30, 1.30), 0x60a5fa, 0, 0, 0);
    } else if (key === 'cuboid') {
        addMeshWithEdges(objectGroup, new THREE.BoxGeometry(1.70, 1.30, 0.90), 0x38bdf8, 0, 0, 0);
    } else if (key === 'tetrahedron') {
        buildTetrahedron3D();
    } else if (key === 'pyramid') {
        buildPyramid3D();
    } else if (key === 'cylinder') {
        addMeshWithEdges(objectGroup, new THREE.CylinderGeometry(0.65, 0.65, 1.40, 36), 0x34d399, 0, 0, 0);
    } else if (key === 'cone') {
        addMeshWithEdges(objectGroup, new THREE.ConeGeometry(0.68, 1.40, 36), 0xfb923c, 0, 0.05, 0);
    } else if (key === 'pentagonal_prism') {
        buildPolygonPrism3D(5, 0.72, 1.40, 0xa78bfa, Math.PI / 2);
    } else if (key === 'hexagonal_prism') {
        buildPolygonPrism3D(6, 0.72, 1.40, 0xf472b6, 0);
    } else if (key === 'grp_prism_pyramid') {
        addMeshWithEdges(objectGroup, new THREE.BoxGeometry(1.80, 0.55, 1.00), 0x38bdf8, 0, -0.425, 0);
        const pyr = new THREE.ConeGeometry(Math.SQRT1_2, 1.00, 4);
        pyr.rotateY(Math.PI / 4);
        addMeshWithEdges(objectGroup, pyr, 0xfbbf24, -0.40, 0.35, 0);
    } else if (key === 'grp_box_cylinder') {
        addMeshWithEdges(objectGroup, new THREE.BoxGeometry(1.00, 0.85, 1.10), 0x38bdf8, -0.45, -0.275, 0);
        addMeshWithEdges(objectGroup, new THREE.CylinderGeometry(0.45, 0.45, 1.45, 36), 0x34d399, 0.50, 0.025, 0);
    } else if (key === 'grp_cube_cone') {
        addMeshWithEdges(objectGroup, new THREE.BoxGeometry(0.90, 0.90, 0.90), 0x60a5fa, -0.50, -0.25, 0);
        addMeshWithEdges(objectGroup, new THREE.ConeGeometry(0.45, 1.50, 36), 0xfb923c, 0.50, 0.05, 0);
    } else if (key === 'grp_two_prisms') {
        addMeshWithEdges(objectGroup, new THREE.BoxGeometry(1.05, 1.45, 0.75), 0xa78bfa, 0.325, 0.025, -0.275);
        addMeshWithEdges(objectGroup, new THREE.BoxGeometry(1.35, 0.75, 0.80), 0x38bdf8, -0.175, -0.325, 0.25);
    }
}

function buildTetrahedron3D() {
    const R = 0.82;
    const vx = R * Math.cos(Math.PI / 6);
    const vzBack = -R * Math.sin(Math.PI / 6);
    const vzFront = R;
    const yBot = -0.65;
    const yTop = 0.75;

    const v0 = [0, yBot, vzFront];
    const v1 = [-vx, yBot, vzBack];
    const v2 = [vx, yBot, vzBack];
    const v3 = [0, yTop, 0];

    const positions = new Float32Array([
        ...v0, ...v1, ...v2,
        ...v0, ...v2, ...v3,
        ...v2, ...v1, ...v3,
        ...v1, ...v0, ...v3
    ]);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.computeVertexNormals();
    addMeshWithEdges(objectGroup, geo, 0xf87171, 0, 0, 0);
}

function buildPyramid3D() {
    const b = 0.70;
    const yBot = -0.65;
    const yTop = 0.75;

    const p0 = [-b, yBot, b];
    const p1 = [b, yBot, b];
    const p2 = [b, yBot, -b];
    const p3 = [-b, yBot, -b];
    const apex = [0, yTop, 0];

    const positions = new Float32Array([
        ...p0, ...p2, ...p1,
        ...p0, ...p3, ...p2,
        ...p0, ...p1, ...apex,
        ...p1, ...p2, ...apex,
        ...p2, ...p3, ...apex,
        ...p3, ...p0, ...apex
    ]);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.computeVertexNormals();
    addMeshWithEdges(objectGroup, geo, 0xfbbf24, 0, 0, 0);
}

function buildPolygonPrism3D(sides, radius, height, colorHex, startAngle) {
    const shape = new THREE.Shape();
    for (let i = 0; i < sides; i++) {
        const ang = startAngle + (i * 2 * Math.PI) / sides;
        const px = radius * Math.cos(ang);
        const py = radius * Math.sin(ang);
        if (i === 0) shape.moveTo(px, py);
        else shape.lineTo(px, py);
    }
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false });
    geo.rotateX(Math.PI / 2);
    geo.translate(0, height / 2, 0);
    addMeshWithEdges(objectGroup, geo, colorHex, 0, 0, 0);
}

function buildChair3D() {
    addMeshWithEdges(objectGroup, new THREE.BoxGeometry(1.30, 0.15, 1.30), 0xfbbf24, 0, -0.075, 0);
    addMeshWithEdges(objectGroup, new THREE.BoxGeometry(0.16, 0.90, 0.16), 0xb45309, -0.52, -0.60, 0.52);
    addMeshWithEdges(objectGroup, new THREE.BoxGeometry(0.16, 0.90, 0.16), 0xb45309, 0.52, -0.60, 0.52);
    addMeshWithEdges(objectGroup, new THREE.BoxGeometry(0.16, 2.10, 0.17), 0xd97706, -0.52, 0, -0.565);
    addMeshWithEdges(objectGroup, new THREE.BoxGeometry(0.16, 2.10, 0.17), 0xd97706, 0.52, 0, -0.565);
    addMeshWithEdges(objectGroup, new THREE.BoxGeometry(0.88, 0.65, 0.12), 0xf59e0b, 0, 0.72, -0.565);
}

function buildCar3D() {
    addMeshWithEdges(objectGroup, new THREE.BoxGeometry(1.30, 0.45, 2.10), 0x3b82f6, 0, -0.275, 0);

    const cabinShape = new THREE.Shape();
    cabinShape.moveTo(-0.90, 0);
    cabinShape.lineTo(-0.75, 0.50);
    cabinShape.lineTo(0.25, 0.50);
    cabinShape.lineTo(0.55, 0);
    cabinShape.closePath();

    const cabinGeo = new THREE.ExtrudeGeometry(cabinShape, { depth: 1.04, bevelEnabled: false });
    cabinGeo.rotateY(-Math.PI / 2);
    cabinGeo.translate(0.52, -0.05, 0);
    addMeshWithEdges(objectGroup, cabinGeo, 0x93c5fd, 0, 0, 0);

    const wheelGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.20, 24);
    wheelGeo.rotateZ(Math.PI / 2);
    [
        [-0.62, -0.50, 0.56],
        [0.62, -0.50, 0.56],
        [-0.62, -0.50, -0.56],
        [0.62, -0.50, -0.56]
    ].forEach(([wx, wy, wz]) => {
        addMeshWithEdges(objectGroup, wheelGeo, 0x1e293b, wx, wy, wz);
    });

    const lightGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.05, 16);
    lightGeo.rotateX(Math.PI / 2);
    addMeshWithEdges(objectGroup, lightGeo, 0xfde047, -0.42, -0.25, 1.06);
    addMeshWithEdges(objectGroup, lightGeo, 0xfde047, 0.42, -0.25, 1.06);

    addMeshWithEdges(objectGroup, new THREE.BoxGeometry(0.24, 0.12, 0.04), 0xef4444, -0.42, -0.25, -1.06);
    addMeshWithEdges(objectGroup, new THREE.BoxGeometry(0.24, 0.12, 0.04), 0xef4444, 0.42, -0.25, -1.06);
}

function buildHandle3D() {
    const rosetteGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.12, 32);
    rosetteGeo.rotateX(Math.PI / 2);
    addMeshWithEdges(objectGroup, rosetteGeo, 0x94a3b8, -0.65, 0, -0.54);

    const collarGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.06, 24);
    collarGeo.rotateX(Math.PI / 2);
    addMeshWithEdges(objectGroup, collarGeo, 0xcbd5e1, -0.65, 0, -0.45);

    const neckGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.48, 24);
    neckGeo.rotateX(Math.PI / 2);
    addMeshWithEdges(objectGroup, neckGeo, 0xcbd5e1, -0.65, 0, -0.18);

    const leverShape = new THREE.Shape();
    const lx0 = -0.76, lx1 = 0.96, ly0 = -0.11, ly1 = 0.11, lr = 0.08;
    leverShape.moveTo(lx0 + lr, ly0);
    leverShape.lineTo(lx1 - lr, ly0);
    leverShape.quadraticCurveTo(lx1, ly0, lx1, ly0 + lr);
    leverShape.lineTo(lx1, ly1 - lr);
    leverShape.quadraticCurveTo(lx1, ly1, lx1 - lr, ly1);
    leverShape.lineTo(lx0 + lr, ly1);
    leverShape.quadraticCurveTo(lx0, ly1, lx0, ly1 - lr);
    leverShape.lineTo(lx0, ly0 + lr);
    leverShape.quadraticCurveTo(lx0, ly0, lx0 + lr, ly0);

    const leverGeo = new THREE.ExtrudeGeometry(leverShape, { depth: 0.16, bevelEnabled: false });
    leverGeo.translate(0, 0, -0.02);
    addMeshWithEdges(objectGroup, leverGeo, 0xe2e8f0, 0, 0, 0);
}

function buildBolt3D() {
    const R = 0.68;
    const r = 0.34;

    const headShape = new THREE.Shape();
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        const px = R * Math.cos(ang);
        const py = R * Math.sin(ang);
        if (i === 0) headShape.moveTo(px, py);
        else headShape.lineTo(px, py);
    }
    headShape.closePath();

    const headGeo = new THREE.ExtrudeGeometry(headShape, { depth: 0.50, bevelEnabled: false });
    headGeo.rotateX(Math.PI / 2);
    headGeo.translate(0, 0.85, 0);
    addMeshWithEdges(objectGroup, headGeo, 0x94a3b8, 0, 0, 0);

    const shaftGeo = new THREE.CylinderGeometry(r, r, 1.20, 32);
    addMeshWithEdges(objectGroup, shaftGeo, 0xcbd5e1, 0, -0.25, 0);

    for (let fy = -0.75; fy <= -0.25; fy += 0.12) {
        const ringGeo = new THREE.TorusGeometry(r + 0.006, 0.008, 8, 32);
        ringGeo.rotateX(Math.PI / 2);
        const ringMesh = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0x334155 }));
        ringMesh.position.set(0, fy, 0);
        objectGroup.add(ringMesh);
    }
}

function buildBracket3D() {
    addMeshWithEdges(objectGroup, new THREE.BoxGeometry(1.50, 0.25, 1.30), 0x3b82f6, 0, -0.625, 0);
    addMeshWithEdges(objectGroup, new THREE.BoxGeometry(1.50, 1.25, 0.25), 0x60a5fa, 0, 0.125, -0.525);

    const ribShape = new THREE.Shape();
    ribShape.moveTo(-0.40, -0.50);
    ribShape.lineTo(0.45, -0.50);
    ribShape.lineTo(-0.40, 0.55);
    ribShape.closePath();

    const ribGeo = new THREE.ExtrudeGeometry(ribShape, { depth: 0.20, bevelEnabled: false });
    ribGeo.rotateY(-Math.PI / 2);
    ribGeo.translate(0.10, 0, 0);
    addMeshWithEdges(objectGroup, ribGeo, 0x93c5fd, 0, 0, 0);
}

// =========================================================================
// 7. RAGGI DI PROIEZIONE E ARCHI DEL COMPASSO
// =========================================================================
function getKeyPointsForObject(key) {
    if (key === 'house') {
        return [
            [-1.10, 0.25, 0.85],
            [1.10, 0.25, 0.85],
            [-1.10, 0.25, -0.85],
            [1.10, 0.25, -0.85],
            [-1.10, 0.95, 0.0],
            [1.10, 0.95, 0.0],
            [-0.95, -0.85, 0.70],
            [0.95, -0.85, 0.70],
            [-0.95, -0.85, -0.70],
            [0.95, -0.85, -0.70],
            [-0.95, 0.25, 0.70],
            [0.95, 0.25, 0.70],
            [-0.95, 0.25, -0.70],
            [0.95, 0.25, -0.70],
            [0.47, 1.15, -0.63],
            [0.83, 1.15, -0.63],
            [0.47, 1.15, -0.27],
            [0.83, 1.15, -0.27],
            [0.47, 0.43, -0.63],
            [0.83, 0.43, -0.27],
            [-0.52, -0.85, 0.71],
            [-0.08, -0.85, 0.71],
            [-0.52, -0.20, 0.71],
            [-0.08, -0.20, 0.71],
            [0.25, -0.31, 0.71],
            [0.65, -0.31, 0.71],
            [0.25, 0.05, 0.71],
            [0.65, 0.05, 0.71],
            [-0.96, -0.31, -0.20],
            [-0.96, -0.31, 0.20],
            [-0.96, 0.05, -0.20],
            [-0.96, 0.05, 0.20]
        ];
    }
    if (key === 'chair') {
        return [
            [-0.65, 0.0, 0.65],
            [0.65, 0.0, 0.65],
            [-0.65, 0.0, -0.65],
            [0.65, 0.0, -0.65],
            [-0.65, -0.15, 0.65],
            [0.65, -0.15, 0.65],
            [-0.65, -0.15, -0.65],
            [0.65, -0.15, -0.65],
            [-0.60, -0.15, 0.60],
            [-0.44, -0.15, 0.60],
            [-0.60, -0.15, 0.44],
            [-0.44, -0.15, 0.44],
            [0.44, -0.15, 0.60],
            [0.60, -0.15, 0.60],
            [0.44, -0.15, 0.44],
            [0.60, -0.15, 0.44],
            [-0.60, -1.05, 0.60],
            [-0.44, -1.05, 0.60],
            [-0.60, -1.05, 0.44],
            [-0.44, -1.05, 0.44],
            [0.44, -1.05, 0.60],
            [0.60, -1.05, 0.60],
            [0.44, -1.05, 0.44],
            [0.60, -1.05, 0.44],
            [-0.60, -1.05, -0.48],
            [-0.44, -1.05, -0.48],
            [-0.60, -1.05, -0.65],
            [-0.44, -1.05, -0.65],
            [0.44, -1.05, -0.48],
            [0.60, -1.05, -0.48],
            [0.44, -1.05, -0.65],
            [0.60, -1.05, -0.65],
            [-0.60, 1.05, -0.65],
            [-0.44, 1.05, -0.65],
            [-0.60, 1.05, -0.48],
            [-0.44, 1.05, -0.48],
            [0.44, 1.05, -0.65],
            [0.60, 1.05, -0.65],
            [0.44, 1.05, -0.48],
            [0.60, 1.05, -0.48],
            [-0.44, 0.395, -0.505],
            [0.44, 0.395, -0.505],
            [-0.44, 0.395, -0.625],
            [0.44, 0.395, -0.625]
        ];
    }
    if (key === 'car') {
        return [
            [-0.65, -0.50, 1.05],
            [0.65, -0.50, 1.05],
            [-0.52, 0.45, -0.75],
            [0.52, 0.45, 0.25],
            [-0.65, -0.05, -1.05],
            [0.72, -0.75, 0.56]
        ];
    }
    if (key === 'handle') {
        return [
            [-1.07, 0.42, -0.54],
            [-0.65, 0.42, -0.54],
            [-0.65, -0.42, -0.54],
            [-0.76, 0.11, -0.02],
            [0.96, 0.11, 0.14],
            [0.96, -0.11, 0.14]
        ];
    }
    if (key === 'bolt') {
        const R = 0.68;
        const a = R * Math.cos(Math.PI / 6);
        const r = 0.34;
        return [
            [-R, 0.85, 0.0],
            [R, 0.85, 0.0],
            [0.0, 0.85, a],
            [0.0, 0.85, -a],
            [-r, -0.85, r],
            [r, -0.85, -r]
        ];
    }
    if (key === 'cube') {
        return [
            [-0.65, 0.65, 0.65],
            [0.65, 0.65, 0.65],
            [-0.65, 0.65, -0.65],
            [0.65, 0.65, -0.65],
            [-0.65, -0.65, 0.65],
            [0.65, -0.65, 0.65],
            [-0.65, -0.65, -0.65],
            [0.65, -0.65, -0.65]
        ];
    }
    if (key === 'cuboid') {
        return [
            [-0.85, 0.65, 0.45],
            [0.85, 0.65, 0.45],
            [-0.85, 0.65, -0.45],
            [0.85, 0.65, -0.45],
            [-0.85, -0.65, 0.45],
            [0.85, -0.65, 0.45],
            [-0.85, -0.65, -0.45],
            [0.85, -0.65, -0.45]
        ];
    }
    if (key === 'tetrahedron') {
        const R = 0.82;
        const vx = R * Math.cos(Math.PI / 6);
        const vzBack = -R * Math.sin(Math.PI / 6);
        return [
            [0.0, 0.75, 0.0],
            [0.0, -0.65, R],
            [-vx, -0.65, vzBack],
            [vx, -0.65, vzBack]
        ];
    }
    if (key === 'pyramid') {
        return [
            [0.0, 0.75, 0.0],
            [-0.70, -0.65, 0.70],
            [0.70, -0.65, 0.70],
            [-0.70, -0.65, -0.70],
            [0.70, -0.65, -0.70]
        ];
    }
    if (key === 'cylinder') {
        return [
            [-0.65, 0.70, 0.0],
            [0.65, 0.70, 0.0],
            [0.0, 0.70, 0.65],
            [0.0, 0.70, -0.65],
            [-0.65, -0.70, 0.0],
            [0.65, -0.70, 0.0],
            [0.0, -0.70, 0.65],
            [0.0, -0.70, -0.65]
        ];
    }
    if (key === 'cone') {
        return [
            [0.0, 0.75, 0.0],
            [-0.68, -0.65, 0.0],
            [0.68, -0.65, 0.0],
            [0.0, -0.65, 0.68],
            [0.0, -0.65, -0.68]
        ];
    }
    if (key === 'pentagonal_prism') {
        const R = 0.72;
        const pts = [];
        for (let i = 0; i < 5; i++) {
            const ang = Math.PI / 2 + (i * 2 * Math.PI) / 5;
            const px = R * Math.cos(ang);
            const pz = R * Math.sin(ang);
            pts.push([px, 0.70, pz]);
            pts.push([px, -0.70, pz]);
        }
        return pts;
    }
    if (key === 'hexagonal_prism') {
        const R = 0.72;
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3;
            const px = R * Math.cos(ang);
            const pz = R * Math.sin(ang);
            pts.push([px, 0.70, pz]);
            pts.push([px, -0.70, pz]);
        }
        return pts;
    }
    if (key === 'grp_prism_pyramid') {
        return [
            [-0.90, -0.70, 0.50], [0.90, -0.70, 0.50],
            [-0.90, -0.15, 0.50], [0.90, -0.15, 0.50],
            [0.10, -0.15, 0.50], [0.10, -0.15, -0.50],
            [-0.40, 0.85, 0.0]
        ];
    }
    if (key === 'grp_box_cylinder') {
        return [
            [-0.95, 0.15, 0.55], [0.05, 0.15, 0.55],
            [-0.95, -0.70, -0.55], [0.05, 0.75, 0.0],
            [0.95, 0.75, 0.0], [0.50, 0.75, 0.45],
            [0.50, 0.75, -0.45], [0.50, -0.70, 0.45]
        ];
    }
    if (key === 'grp_cube_cone') {
        return [
            [-0.95, 0.20, 0.45], [-0.05, 0.20, 0.45],
            [-0.95, -0.70, -0.45], [0.50, 0.80, 0.0],
            [0.05, -0.70, 0.0], [0.95, -0.70, 0.0],
            [0.50, -0.70, 0.45], [0.50, -0.70, -0.45]
        ];
    }
    if (key === 'grp_two_prisms') {
        return [
            [-0.85, 0.05, 0.65], [0.50, 0.05, 0.65],
            [-0.85, -0.70, -0.15], [-0.20, 0.75, -0.65],
            [0.85, 0.75, -0.65], [0.85, 0.75, 0.10],
            [-0.20, -0.70, 0.10]
        ];
    }
    return [
        [-0.75, 0.75, -0.65],
        [0.75, 0.75, -0.40],
        [-0.75, -0.75, 0.65],
        [0.75, -0.75, 0.65],
        [0.0, 0.55, -0.40],
        [0.0, -0.50, 0.45]
    ];
}

function buildProjectionRays(key) {
    while (rays3DGroup.children.length > 0) rays3DGroup.remove(rays3DGroup.children[0]);
    while (sheetArcsGroup.children.length > 0) sheetArcsGroup.remove(sheetArcsGroup.children[0]);

    const pts = getKeyPointsForObject(key);

    pts.forEach(([x, y, z]) => {
        addDashedLine(rays3DGroup, [x, y, z], [x, y, -HALF], 0xdc2626);
        addDashedLine(rays3DGroup, [x, y, z], [x, -HALF, z], 0x2563eb);
        addDashedLine(rays3DGroup, [x, y, z], [HALF, y, z], 0x059669);

        const dot = new THREE.Mesh(
            new THREE.SphereGeometry(0.038, 12, 12),
            new THREE.MeshBasicMaterial({ color: 0xf59e0b })
        );
        dot.position.set(x, y, z);
        rays3DGroup.add(dot);
    });

    buildCompassArcs(pts);
}

function addDashedLine(parent, p1, p2, colorHex) {
    const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(...p1),
        new THREE.Vector3(...p2)
    ]);
    const mat = new THREE.LineDashedMaterial({
        color: colorHex,
        dashSize: 0.14,
        gapSize: 0.09,
        transparent: true,
        opacity: 0.72
    });
    const line = new THREE.Line(geo, mat);
    line.computeLineDistances();
    parent.add(line);
}

function buildCompassArcs(pts) {
    const isStepGuide = howToDrawActive && SOLID_KEYS.includes(currentObjectKey);
    const step = isStepGuide ? howToDrawStep : 6;

    // Passo 1 e 2: nessuna linea di proiezione esterna ancora
    if (isStepGuide && step < 3) return;

    const rValues = new Set();
    const xValues = new Set();
    const yValues = new Set();

    pts.forEach(([x, y, z]) => {
        const r = +(z + HALF).toFixed(3);
        if (r > 0.05 && r < PLANE_SIZE - 0.05) rValues.add(r);
        xValues.add(+x.toFixed(3));
        yValues.add(+y.toFixed(3));
    });

    // Passo 3+: linee verticali dal PO al PV
    if (!isStepGuide || step >= 3) {
        xValues.forEach(x => {
            addDashedLine(sheetArcsGroup, [x, HALF, 0], [x, -HALF - PLANE_SIZE, 0], 0x3b82f6);
        });
    }

    // Passo 4+: archi di compasso dal PO all'asse centrale
    const centerX = HALF;
    const centerY = -HALF;

    if (!isStepGuide || step >= 4) {
        rValues.forEach(r => {
            const yPO = centerY - r;
            const xPL = centerX + r;

            addDashedLine(sheetArcsGroup, [-HALF, yPO, 0], [centerX, yPO, 0], 0x059669);

            // Passo 5+: salita verticale nel PL
            if (!isStepGuide || step >= 5) {
                addDashedLine(sheetArcsGroup, [xPL, centerY, 0], [xPL, HALF, 0], 0x059669);
            }

            const curve = new THREE.EllipseCurve(
                centerX, centerY,
                r, r,
                -Math.PI / 2, 0,
                false,
                0
            );
            const points = curve.getPoints(36).map(p => new THREE.Vector3(p.x, p.y, 0));
            const geo = new THREE.BufferGeometry().setFromPoints(points);
            const mat = new THREE.LineDashedMaterial({
                color: 0x059669,
                dashSize: 0.14,
                gapSize: 0.08
            });
            const arc = new THREE.Line(geo, mat);
            arc.computeLineDistances();
            sheetArcsGroup.add(arc);
        });
    }

    // Passo 5+: altezze orizzontali dal PV verso il PL
    if (!isStepGuide || step >= 5) {
        yValues.forEach(y => {
            addDashedLine(sheetArcsGroup, [-HALF, y, 0], [HALF + PLANE_SIZE, y, 0], 0xef4444);
        });
    }
}

// =========================================================================
// 8. INTERAZIONE: APERTURA PIANI, SELEZIONE OGGETTI E TELECAMERA
// =========================================================================
function applyUnfold(t) {
    unfoldProgress = Math.max(0, Math.min(1, t));

    poPivotGroup.rotation.x = unfoldProgress * (Math.PI / 2);
    plPivotGroup.rotation.y = unfoldProgress * (Math.PI / 2);

    const isStepGuide = howToDrawActive && SOLID_KEYS.includes(currentObjectKey);
    rays3DGroup.visible = (showRays || isStepGuide) && unfoldProgress < 0.92;
    sheetArcsGroup.visible = (showRays || isStepGuide) && unfoldProgress >= 0.96;

    const pct = Math.round(unfoldProgress * 100);
    document.getElementById('unfold-slider').value = pct;
    const badge = document.getElementById('state-badge');
    badge.className = 'state-badge';
    if (pct === 0) {
        badge.textContent = 'Angolo 3D (0%)';
    } else if (pct === 100) {
        badge.textContent = 'Foglio aperto 2D (100%)';
    } else {
        badge.textContent = `Apertura piani: ${pct}%`;
    }
}

function onSliderChange(val) {
    targetUnfold = null;
    applyUnfold(parseFloat(val) / 100);
}

function animateUnfold(target) {
    targetUnfold = target;
}

function toggleRays(checked) {
    showRays = checked;
    applyUnfold(unfoldProgress);
}

function toggleObjectVisibility(checked) {
    showObject = checked;
    objectGroup.visible = checked;
}

function selectObject(key) {
    currentObjectKey = key;
    if (OBJECT_KEYS.includes(key)) {
        lastObjectKey = key;
    } else if (SOLID_KEYS.includes(key)) {
        lastSolidKey = key;
    } else if (GROUP_KEYS.includes(key)) {
        lastGroupKey = key;
    }

    [...OBJECT_KEYS, ...SOLID_KEYS, ...GROUP_KEYS].forEach(k => {
        const btn = document.getElementById(`btn-obj-${k}`);
        if (!btn) return;
        btn.className = (k === key) ? 'sel-tab is-active' : 'sel-tab';
    });

    // Mostra o nasconde il pulsante "Come si disegna" (solo sui Solidi)
    const howToBtn = document.getElementById('btn-how-to-draw');
    if (howToBtn) {
        if (SOLID_KEYS.includes(key)) {
            howToBtn.classList.remove('hidden');
        } else {
            howToBtn.classList.add('hidden');
            if (howToDrawActive) closeHowToDraw(true);
        }
    }

    const data = OBJECT_DATA[key];
    document.getElementById('info-title').textContent = data.title;
    document.getElementById('info-intro').textContent = data.intro;
    document.getElementById('info-pv').textContent = data.pv;
    document.getElementById('info-po').textContent = data.po;
    document.getElementById('info-pl').textContent = data.pl;
    document.getElementById('info-work').textContent = data.work;

    const isSolid = SOLID_KEYS.includes(key) || GROUP_KEYS.includes(key);
    const viewerCol = document.getElementById('explorer-viewer-col');
    const explorerAside = document.getElementById('explorer-aside');
    const titleWrap = document.getElementById('info-title-wrap');
    const introEl = document.getElementById('info-intro');
    const viewsContainer = document.getElementById('info-views-container');
    const workCard = document.getElementById('info-work-card');

    if (isSolid) {
        if (viewerCol) viewerCol.className = 'lg:col-span-8 flex flex-col gap-4';
        explorerAside.classList.remove('hidden');
        titleWrap.className = 'mb-2.5';
        introEl.className = 'text-sm text-slate-600 leading-relaxed';
        introEl.classList.remove('hidden');
        viewsContainer.classList.add('hidden');
        workCard.classList.add('hidden');
    } else {
        if (viewerCol) viewerCol.className = 'lg:col-span-12 flex flex-col gap-4';
        explorerAside.classList.add('hidden');
    }

    buildObject3D(key);

    if (howToDrawActive && SOLID_KEYS.includes(key)) {
        howToDrawStep = 1;
        updateHowToDrawUI();
    } else {
        updatePlaneTextures(key);
        buildProjectionRays(key);
        applyUnfold(unfoldProgress);
    }

    setTimeout(() => onWindowResize(), 0);
}

function setCameraView(mode) {
    activeCameraMode = mode;

    ['3d', 'iso', 'pv', 'po', 'pl', 'sheet'].forEach(k => {
        const btn = document.getElementById(`cam-${k}`);
        if (!btn) return;
        btn.className = `cam-btn cam-${k}${k === mode ? ' is-active' : ''}`;
        if (k === '3d') btn.style.color = '#1a1a1a';
    });

    if (mode === '3d') {
        switchCamera(false);
        animateUnfold(0);
        camera.position.set(-5.2, 4.2, 6.8);
        controls.target.set(0.0, -0.1, 0.0);
        orthoCamera.zoom = 1;
        orthoCamera.updateProjectionMatrix();
    } else if (mode === 'iso') {
        switchCamera(true);
        animateUnfold(0);
        orthoCamera.zoom = 1.15;
        orthoCamera.updateProjectionMatrix();
        camera.position.set(-6.8, 5.6, 6.8);
        controls.target.set(0.0, -0.15, 0.0);
    } else if (mode === 'pv') {
        switchCamera(true);
        animateUnfold(0);
        orthoCamera.zoom = 1.8;
        orthoCamera.updateProjectionMatrix();
        camera.position.set(0, 0, 10);
        controls.target.set(0, 0, 0);
    } else if (mode === 'po') {
        switchCamera(true);
        animateUnfold(0);
        orthoCamera.zoom = 1.8;
        orthoCamera.updateProjectionMatrix();
        camera.position.set(0, 10, 0.01);
        controls.target.set(0, 0, 0);
    } else if (mode === 'pl') {
        switchCamera(true);
        animateUnfold(0);
        orthoCamera.zoom = 1.8;
        orthoCamera.updateProjectionMatrix();
        camera.position.set(-10, 0, 0);
        controls.target.set(0, 0, 0);
    } else if (mode === 'sheet') {
        switchCamera(true);
        animateUnfold(1);
        orthoCamera.zoom = 1.0;
        orthoCamera.updateProjectionMatrix();
        camera.position.set(HALF, -HALF, 12);
        controls.target.set(HALF, -HALF, -HALF);
    }
    controls.update();
}

// =========================================================================
// 10. LOOP DI ANIMAZIONE
// =========================================================================
function animate() {
    requestAnimationFrame(animate);

    if (targetUnfold !== null) {
        const diff = targetUnfold - unfoldProgress;
        if (Math.abs(diff) < 0.004) {
            applyUnfold(targetUnfold);
            targetUnfold = null;
        } else {
            applyUnfold(unfoldProgress + diff * 0.1);
        }
    }

    if (controls) controls.update();
    if (renderer && scene && camera) renderer.render(scene, camera);

    if (exInitialized && currentSection === 'exercises' && exRenderer && exScene && exCamera) {
        if (exControls) exControls.update();
        exRenderer.render(exScene, exCamera);
    }
}

window.addEventListener('DOMContentLoaded', () => {
    initScene();
    animate();
});
