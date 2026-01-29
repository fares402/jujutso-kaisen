const characters = [
    { id: 'knight', name: 'يوجي إيتادوري', img: 'https://img.icons8.com/color/200/knight.png', cost: 0, unlocked: true, multiplier: 1, desc: 'وعاء سوكونا' },
    { id: 'megumi', name: 'ميجومي فوشيجورو', img: 'https://img.icons8.com/color/200/knight.png', cost: 150000, unlocked: false, multiplier: 5, desc: 'تقنية الظلال العشرة' },
    { id: 'sukuna', name: 'ريومين سوكونا', img: 'https://img.icons8.com/color/200/knight.png', cost: 10000000, unlocked: false, multiplier: 25, desc: 'ملك اللعنات' },
    { id: 'gojo', name: 'ساتورو جوجو', img: 'https://img.icons8.com/color/200/knight.png', cost: 20000000, unlocked: false, multiplier: 100, desc: 'الأقوى' }
];

const skills = [
    // Yuji Skills
    { id: 'cursed_punch', char: 'knight', name: 'القبضة الملعونة', cost: 1500, damage: 50, key: 'x', cooldown: 20 },
    { id: 'black_flash', char: 'knight', name: 'الوميض الأسود', cost: 5000, damage: 200, key: 'c', cooldown: 500 },
    // Megumi Ten Shadows
    { id: 'rabbit', char: 'megumi', name: 'استدعاء: أرنب', cost: 1000, damage: 15, key: 'z', icon: '🐇', cooldown: 20 },
    { id: 'toad', char: 'megumi', name: 'استدعاء: ضفدع', cost: 3000, damage: 40, key: 'x', icon: '🐸', cooldown: 100 },
    { id: 'dog_black', char: 'megumi', name: 'استدعاء: كلب', cost: 8000, damage: 100, key: 'c', icon: '🐺', cooldown: 100 },
    { id: 'deer', char: 'megumi', name: 'استدعاء: غزالة', cost: 15000, damage: 250, key: 'v', icon: '🦌', cooldown: 300 },
    { id: 'bird', char: 'megumi', name: 'استدعاء: طائر', cost: 30000, damage: 600, key: 'b', icon: '🦅', cooldown: 300 },
    { id: 'elephant', char: 'megumi', name: 'استدعاء: فيل', cost: 70000, damage: 1500, key: 'n', icon: '🐘', cooldown: 500 },
    { id: 'snake', char: 'megumi', name: 'استدعاء: أفعى', cost: 150000, damage: 4000, key: 'm', icon: '🐍', cooldown: 500 },
    { id: 'dog_white', char: 'megumi', name: 'استدعاء: كلب أبيض', cost: 500000, damage: 10000, key: 'l', icon: '🐕', cooldown: 500 },
    { id: 'bull', char: 'megumi', name: 'استدعاء: ثور', cost: 1200000, damage: 30000, key: 'k', icon: '🐃', cooldown: 800 },
    { id: 'mahoraga', char: 'megumi', name: 'استدعاء: ماهوراجا', cost: 5000000, damage: 100000, key: 'j', icon: '👹', cooldown: 2000 },
    // Sukuna Skills
    { id: 'dismantle', char: 'sukuna', name: 'التقطيع (Dismantle)', cost: 500000, damage: 2000, key: 'z', cooldown: 20 },
    { id: 'fuga', char: 'sukuna', name: 'سهم النار (Fuga)', cost: 2000000, damage: 8000, key: 'x', cooldown: 500 },
    { id: 'shrine', char: 'sukuna', name: 'الضريح الملعون', cost: 10000000, damage: 50000, key: 'c', cooldown: 2000 },
    // Gojo Skills
    { id: 'blue', char: 'gojo', name: 'الأزرق (Blue)', cost: 5000000, damage: 5000, key: 'z', cooldown: 20 },
    { id: 'red', char: 'gojo', name: 'الأحمر (Red)', cost: 10000000, damage: 15000, key: 'x', cooldown: 500 },
    { id: 'purple', char: 'gojo', name: 'البنفسجي (Purple)', cost: 50000000, damage: 100000, key: 'c', cooldown: 2000 },
    { id: 'rct', char: 'gojo', name: 'التقنية العكسية', cost: 20000000, damage: 0, key: 'v', cooldown: 2000 }, // Self-heal
    { id: 'domain_void', char: 'gojo', name: 'الفراغ اللانهائي', cost: 100000000, damage: 500000, key: 'b', cooldown: 5000 }
];

const islands = [
    {
        id: 'hanami',
        name: 'غابة هانامي',
        unlocked: true,
        bg: 'https://img.freepik.com/free-photo/view-aerial-landscape-mountains-with-clouds_23-2148290351.jpg',
        enemies: [
            { name: 'قرصان الغابة', hp: 100, maxHp: 100, reward: 500, img: 'https://img.icons8.com/color/200/pirate.png' },
            { name: 'قائد قراصنة الغابة', hp: 500, maxHp: 500, reward: 2000, img: 'https://img.icons8.com/color/200/pirate.png' }
        ]
    },
    {
        id: 'jogo',
        name: 'جبل جوجو البركاني',
        unlocked: false,
        bg: 'https://img.freepik.com/free-vector/volcano-eruption-with-lava_1308-36067.jpg',
        enemies: [
            { name: 'قرصان الحمم', hp: 5000, maxHp: 5000, reward: 10000, img: 'https://img.icons8.com/color/200/pirate.png' },
            { name: 'زعيم الحمم', hp: 15000, maxHp: 15000, reward: 30000, img: 'https://img.icons8.com/color/200/pirate.png' }
        ]
    },
    {
        id: 'mahito',
        name: 'نطاق ماهيتو',
        unlocked: false,
        bg: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?q=80&w=1000&auto=format&fit=crop',
        enemies: [
            { name: 'قرصان متحول', hp: 50000, maxHp: 50000, reward: 80000, img: 'https://img.icons8.com/color/200/pirate.png' },
            { name: 'قرصان الأرواح', hp: 150000, maxHp: 150000, reward: 200000, img: 'https://img.icons8.com/color/200/pirate.png' }
        ]
    },
    {
        id: 'dagon',
        name: 'منطقة داجون',
        unlocked: false,
        bg: 'https://img.freepik.com/free-photo/beautiful-tropical-beach-sea-ocean-with-coconut-palm-tree_74190-7454.jpg',
        enemies: [
            { name: 'قرصان البحار', hp: 500000, maxHp: 500000, reward: 500000, img: 'https://img.icons8.com/color/200/pirate.png' },
            { name: 'أدميرال القراصنة', hp: 1000000, maxHp: 1000000, reward: 1000000, img: 'https://img.icons8.com/color/200/pirate.png' }
        ]
    },
    {
        id: 'shibuya',
        name: 'محطة شيبويا',
        unlocked: false,
        bg: 'https://images.unsplash.com/photo-15420518418c7-a29e0a744242?q=80&w=1000&auto=format&fit=crop',
        enemies: [
            { name: 'قرصان المدينة', hp: 5000000, maxHp: 5000000, reward: 2500000, img: 'https://img.icons8.com/color/200/pirate.png' },
            { name: 'قناص القراصنة', hp: 10000000, maxHp: 10000000, reward: 5000000, img: 'https://img.icons8.com/color/200/pirate.png' }
        ]
    },
    {
        id: 'prison_realm',
        name: 'سجن الختم',
        unlocked: false,
        bg: 'https://images.unsplash.com/photo-1514467950441-10c0e5a6a684?q=80&w=1000&auto=format&fit=crop',
        enemies: [
            { name: 'قرصان السجن', hp: 25000000, maxHp: 25000000, reward: 10000000, img: 'https://img.icons8.com/color/200/pirate.png' },
            { name: 'حارس القراصنة', hp: 50000000, maxHp: 50000000, reward: 20000000, img: 'https://img.icons8.com/color/200/pirate.png' }
        ]
    },
    {
        id: 'zenin_estate',
        name: 'قصر زينين',
        unlocked: false,
        bg: 'https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=1000&auto=format&fit=crop',
        enemies: [
            { name: 'قرصان القصر', hp: 100000000, maxHp: 100000000, reward: 40000000, img: 'https://img.icons8.com/color/200/pirate.png' },
            { name: 'سياف القراصنة', hp: 200000000, maxHp: 200000000, reward: 80000000, img: 'https://img.icons8.com/color/200/pirate.png' }
        ]
    },
    {
        id: 'culling_game',
        name: 'لعبة الإعدام',
        unlocked: false,
        bg: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000&auto=format&fit=crop',
        enemies: [
            { name: 'قرصان الإعدام', hp: 500000000, maxHp: 500000000, reward: 200000000, img: 'https://img.icons8.com/color/200/pirate.png' },
            { name: 'منفذ القراصنة', hp: 1000000000, maxHp: 1000000000, reward: 400000000, img: 'https://img.icons8.com/color/200/pirate.png' }
        ]
    },
    {
        id: 'snowy_peak',
        name: 'قمة أوراومي الثلجية',
        unlocked: false,
        bg: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3c?q=80&w=1000&auto=format&fit=crop',
        enemies: [
            { name: 'قرصان الجليد', hp: 2500000000, maxHp: 2500000000, reward: 1000000000, img: 'https://img.icons8.com/color/200/pirate.png' },
            { name: 'عملاق القراصنة', hp: 5000000000, maxHp: 5000000000, reward: 2000000000, img: 'https://img.icons8.com/color/200/pirate.png' }
        ]
    },
    {
        id: 'shinjuku',
        name: 'شينجوكو المدمرة',
        unlocked: false,
        bg: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1000&auto=format&fit=crop',
        enemies: [
            { name: 'قرصان الأنقاض', hp: 10000000000, maxHp: 10000000000, reward: 4000000000, img: 'https://img.icons8.com/color/200/pirate.png' },
            { name: 'جنرال القراصنة', hp: 20000000000, maxHp: 20000000000, reward: 8000000000, img: 'https://img.icons8.com/color/200/pirate.png' }
        ]
    },
    {
        id: 'heavenly_restriction',
        name: 'منطقة القيد السماوي',
        unlocked: false,
        bg: 'https://images.unsplash.com/photo-1502481851512-e9e2529bbbf9?q=80&w=1000&auto=format&fit=crop',
        enemies: [
            { name: 'قرصان الظلام', hp: 50000000000, maxHp: 50000000000, reward: 20000000000, img: 'https://img.icons8.com/color/200/pirate.png' },
            { name: 'شبح القراصنة', hp: 100000000000, maxHp: 100000000000, reward: 40000000000, img: 'https://img.icons8.com/color/200/pirate.png' }
        ]
    },
    {
        id: 'sukuna_shrine',
        name: 'ضريح سوكونا الملعون',
        unlocked: false,
        bg: 'https://images.unsplash.com/photo-1478147427282-58a87a120781?q=80&w=1000&auto=format&fit=crop',
        enemies: [
            { name: 'قرصان الضريح', hp: 250000000000, maxHp: 250000000000, reward: 100000000000, img: 'https://img.icons8.com/color/200/pirate.png' },
            { name: 'حامي الضريح', hp: 500000000000, maxHp: 500000000000, reward: 200000000000, img: 'https://img.icons8.com/color/200/pirate.png' }
        ]
    },
    {
        id: 'gojo_void',
        name: 'نطاق الفراغ اللانهائي',
        unlocked: false,
        bg: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bc04?q=80&w=1000&auto=format&fit=crop',
        enemies: [
            { name: 'قرصان الفضاء', hp: 1000000000000, maxHp: 1000000000000, reward: 400000000000, img: 'https://img.icons8.com/color/200/pirate.png' },
            { name: 'سيد الفراغ', hp: 2000000000000, maxHp: 2000000000000, reward: 800000000000, img: 'https://img.icons8.com/color/200/pirate.png' }
        ]
    },
    {
        id: 'cursed_womb',
        name: 'رحم اللعنات المظلم',
        unlocked: false,
        bg: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1000&auto=format&fit=crop',
        enemies: [
            { name: 'قرصان الرحم', hp: 5000000000000, maxHp: 5000000000000, reward: 2000000000000, img: 'https://img.icons8.com/color/200/pirate.png' },
            { name: 'وحش الرحم الأكبر', hp: 10000000000000, maxHp: 10000000000000, reward: 4000000000000, img: 'https://img.icons8.com/color/200/pirate.png' }
        ]
    },
    {
        id: 'ultimate_war',
        name: 'قمة حرب اللعنات',
        unlocked: false,
        bg: 'https://images.unsplash.com/photo-1538370910019-0d10246fd211?q=80&w=1000&auto=format&fit=crop',
        enemies: [
            { name: 'إمبراطور القراصنة', hp: 50000000000000, maxHp: 50000000000000, reward: 20000000000000, img: 'https://img.icons8.com/color/200/pirate.png' },
            { name: 'ملك اللعنات القراصنة', hp: 200000000000000, maxHp: 200000000000000, reward: 100000000000000, img: 'https://img.icons8.com/color/200/pirate.png' }
        ]
    }
];

let gameState = {
    energy: 1000,
    health: 100,
    currentCharacter: characters[0],
    unlockedIds: ['knight'],
    unlockedSkills: [],
    currentIsland: null,
    currentEnemy: null,
    enemyIndex: 0,
    playerPos: { x: 100, y: 150 },
    enemyPos: { x: 600, y: 150 },
    keys: {},
    lastEnemyAttack: 0,
    isEnemyStunned: false,
    enemyStunEndTime: 0,
    mousePos: { x: 0, y: 0 },
    isMobile: false,
    mousePos: { x: 0, y: 0 },
    isMobile: false,
    joystick: { active: false, start: { x: 0, y: 0 }, current: { x: 0, y: 0 } },
    profile: { name: null, avatar: null }
};

const registrationModal = document.getElementById('registration-modal');
const regUsername = document.getElementById('reg-username');
const regImageUpload = document.getElementById('reg-image-upload');
const uploadBtn = document.getElementById('upload-btn');
const imagePreview = document.getElementById('image-preview');
const createAccountBtn = document.getElementById('create-account-btn');
const currentTechniqueBox = document.getElementById('current-technique-box'); // To replace with profile later

const mainMenu = document.getElementById('main-menu');
const islandTrack = document.getElementById('island-track');
const energyDisplay = document.getElementById('energy-count');
const healthDisplay = document.getElementById('health-val');
const weaponDisplay = document.getElementById('weapon-val');
const playerArea = document.getElementById('player-area');
const enemyArea = document.getElementById('enemy-area');
const playerImg = document.getElementById('player-img');
const enemyImg = document.getElementById('enemy-img');
const playerHpFill = document.getElementById('player-hp-fill');
const enemyHpFill = document.getElementById('enemy-hp-fill');
const shopModal = document.getElementById('shop-modal');
const shopContainer = document.querySelector('.shop-items');
const arenaStage = document.getElementById('arena-stage');
const platformSelect = document.getElementById('platform-select');
const mobileControls = document.getElementById('mobile-controls');
const joystickBase = document.getElementById('joystick-base');
const joystickStick = document.getElementById('joystick-stick');

function init() {
    loadGame();
    checkAccount();
}

function checkAccount() {
    if (gameState.profile.name) {
        // Account exists, show platform select
        platformSelect.classList.remove('hidden');
        updateProfileUI();
    } else {
        // No account, show registration
        registrationModal.classList.remove('hidden');
    }
}

// Registration Logic
uploadBtn.onclick = () => regImageUpload.click();

regImageUpload.onchange = (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            imagePreview.innerHTML = `<img src="${e.target.result}" style="width: 100%; height: 100%; object-fit: cover;">`;
            imagePreview.dataset.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
};

createAccountBtn.onclick = () => {
    const name = regUsername.value.trim();
    const avatar = imagePreview.dataset.src || 'https://img.icons8.com/color/200/knight.png'; // Default if none

    if (!name) {
        alert("يجب كتابة اسم اللاعب!");
        return;
    }

    // "Unique" Check (Simulated for local, strictly enforced for current session)
    // In a real multiplayer, we'd check server. Here we just lock it.
    if (confirm(`هل أنت متأكد من الاسم "${name}"؟ لا يمكن تغييره لاحقاً!`)) {
        gameState.profile.name = name;
        gameState.profile.avatar = avatar;
        saveGame();

        registrationModal.classList.add('hidden');
        platformSelect.classList.remove('hidden');
        updateProfileUI();
        alert("تم إنشاء الحساب بنجاح!");
    }
};

function updateProfileUI() {
    // Replace "Character" box with "Profile" box in top bar
    currentTechniqueBox.innerHTML = `
        <img src="${gameState.profile.avatar}" style="width: 30px; height: 30px; border-radius: 50%; border: 2px solid white;">
        <span>${gameState.profile.name}</span>
    `;
    // Also update player image in arena if we want custom avatar there? 
    // User asked for "account", usually implies lobby. Let's keep character image in arena for gameplay clarity (Yuji/Gojo etc), 
    // but maybe show name above head?
}

document.getElementById('pc-btn').onclick = () => {
    gameState.isMobile = false;
    platformSelect.classList.add('hidden');
    startGame();
};

document.getElementById('mobile-btn').onclick = () => {
    gameState.isMobile = true;
    platformSelect.classList.add('hidden');
    mobileControls.classList.remove('hidden');
    // Adjust arena size for mobile?? User said "صغر الشاشه" (Shrink screen)
    // We can scale the arena or just ensure it fits. CSS max-width/height handles most.
    document.getElementById('arena-container').style.maxWidth = '100%';
    document.getElementById('arena-container').style.height = '80vh'; // More space for controls
    startGame();
};

function startGame() {
    renderMainMenu();
    renderShop();
    gameLoop();
}

function saveGame() {
    const saveData = {
        energy: gameState.energy,
        unlockedIds: gameState.unlockedIds,
        unlockedSkills: gameState.unlockedSkills,
        currentCharId: gameState.currentCharacter.id,
        energy: gameState.energy,
        unlockedIds: gameState.unlockedIds,
        unlockedSkills: gameState.unlockedSkills,
        currentCharId: gameState.currentCharacter.id,
        unlockedIslands: islands.map(i => ({ id: i.id, unlocked: i.unlocked })),
        profile: gameState.profile
    };
    localStorage.setItem('jjk_game_save', JSON.stringify(saveData));
}

function loadGame() {
    const saved = localStorage.getItem('jjk_game_save');
    if (saved) {
        const data = JSON.parse(saved);
        gameState.energy = data.energy;
        gameState.unlockedIds = data.unlockedIds;
        gameState.unlockedSkills = data.unlockedSkills;
        if (data.unlockedIslands) {
            data.unlockedIslands.forEach(savedIsland => {
                const island = islands.find(i => i.id === savedIsland.id);
                if (island) island.unlocked = savedIsland.unlocked;
            });
            data.unlockedIslands.forEach(savedIsland => {
                const island = islands.find(i => i.id === savedIsland.id);
                if (island) island.unlocked = savedIsland.unlocked;
            });
        }
        if (data.profile) {
            gameState.profile = data.profile;
        }
        // Restore current character
        if (data.currentCharId) {
            gameState.currentCharacter = characters.find(c => c.id === data.currentCharId) || characters[0];
        } else if (gameState.unlockedIds.length > 0) {
            gameState.currentCharacter = characters.find(c => c.id === gameState.unlockedIds[0]) || characters[0];
        }
    }
}

function renderMainMenu() {
    islandTrack.innerHTML = '';
    islands.forEach(island => {
        const card = document.createElement('div');
        card.className = `island-card ${island.unlocked ? '' : 'locked'}`;
        card.innerHTML = `<h3>${island.name}</h3><p>${island.unlocked ? 'اضغط للبدء' : 'مغلقة'}</p>`;
        card.onclick = () => { if (island.unlocked) startIsland(island); };
        islandTrack.appendChild(card);
    });
}

function startIsland(island) {
    gameState.currentIsland = island;
    gameState.enemyIndex = 0;
    spawnEnemy();
    mainMenu.classList.add('hidden');
    updateUI();
}

function updateUI() {
    if (!gameState.currentIsland) return;
    energyDisplay.textContent = Math.floor(gameState.energy).toLocaleString();
    healthDisplay.textContent = gameState.health;
    weaponDisplay.textContent = gameState.currentCharacter.name;
    playerImg.src = gameState.currentCharacter.img;
    playerArea.style.left = `${gameState.playerPos.x}px`;
    playerArea.style.top = `${gameState.playerPos.y}px`;
    enemyArea.style.left = `${gameState.enemyPos.x}px`;
    enemyArea.style.top = `${gameState.enemyPos.y}px`;
    playerHpFill.style.width = `${gameState.health}%`;
    if (gameState.currentEnemy) {
        enemyHpFill.style.width = `${(gameState.currentEnemy.hp / gameState.currentEnemy.maxHp) * 100}%`;
    }
}

function spawnEnemy() {
    const enemyData = gameState.currentIsland.enemies[gameState.enemyIndex];
    gameState.currentEnemy = { ...enemyData };
    enemyImg.src = gameState.currentEnemy.img;
}

function renderShop() {
    shopContainer.innerHTML = '<h3>الشخصيات</h3>';
    characters.forEach(char => {
        const isUnlocked = gameState.unlockedIds.includes(char.id);
        const item = document.createElement('div');
        item.className = 'shop-item';
        item.innerHTML = `<img src="${char.img}" class="shop-item-img"><h4>${char.name}</h4><p>${char.cost.toLocaleString()} CE</p><button class="buy-btn" onclick="${isUnlocked ? `selectCharacter('${char.id}')` : `buyCharacter('${char.id}')`}">${isUnlocked ? 'اختيار' : 'شراء'}</button>`;
        shopContainer.appendChild(item);
    });

    const st = document.createElement('h3');
    st.style.gridColumn = '1/-1';
    st.style.marginTop = '20px';
    st.textContent = `تقنيات ${gameState.currentCharacter.name}`;
    shopContainer.appendChild(st);

    const relevantSkills = skills.filter(s => s.char === gameState.currentCharacter.id);
    relevantSkills.forEach(skill => {
        const isUnlocked = gameState.unlockedSkills.includes(skill.id);
        const item = document.createElement('div');
        item.className = 'shop-item';
        item.innerHTML = `<h4>${skill.name} (${skill.key.toUpperCase()})</h4><p>${skill.cost.toLocaleString()} CE</p><button class="buy-btn" ${isUnlocked ? 'disabled' : ''} onclick="buySkill('${skill.id}')">${isUnlocked ? 'مملوكة' : 'شراء'}</button>`;
        shopContainer.appendChild(item);
    });
}

window.buyCharacter = (id) => {
    const char = characters.find(c => c.id === id);
    if (gameState.energy >= char.cost) {
        gameState.energy -= char.cost;
        gameState.unlockedIds.push(id);
        renderShop();
        updateUI();
    }
};

window.selectCharacter = (id) => {
    gameState.currentCharacter = characters.find(c => c.id === id);
    shopModal.classList.add('hidden');
    renderShop();
    updateUI();
};

window.buySkill = (id) => {
    const skill = skills.find(s => s.id === id);
    if (gameState.energy >= skill.cost) {
        gameState.energy -= skill.cost;
        gameState.unlockedSkills.push(id);
        renderShop();
        updateUI();
    }
};

window.addEventListener('keydown', (e) => {
    // Key repeat is now ALLOWED for rapid fire
    const key = e.key.toLowerCase();
    gameState.keys[key] = true;

    if (key === 'q') {
        const unlocked = islands.filter(i => i.unlocked);
        if (unlocked.length > 0) {
            startIsland(unlocked[unlocked.length - 1]);
        }
        return;
    }

    handleCombatKeys(key);
});
window.addEventListener('keyup', (e) => gameState.keys[e.key.toLowerCase()] = false);

function triggerSukunaEffect(skill) {
    const combatZone = document.getElementById('combat-zone');

    if (skill.id === 'dismantle') {
        const slash = document.createElement('div');
        slash.className = 'slash-effect';
        // Center slash (100px) on enemy (200px) -> +50 offset
        slash.style.left = `${gameState.enemyPos.x + 50}px`;
        slash.style.top = `${gameState.enemyPos.y + 50}px`;
        combatZone.appendChild(slash);
        setTimeout(() => slash.remove(), 300);
        attack(skill.damage * gameState.currentCharacter.multiplier);
    } else if (skill.id === 'fuga') {
        const arrow = document.createElement('div');
        arrow.className = 'fire-arrow';
        arrow.textContent = '🔥🏹';
        arrow.style.left = `${gameState.playerPos.x}px`;
        arrow.style.top = `${gameState.playerPos.y}px`;
        combatZone.appendChild(arrow);

        setTimeout(() => {
            // Target center of enemy
            arrow.style.left = `${gameState.enemyPos.x + 70}px`;
            arrow.style.top = `${gameState.enemyPos.y + 70}px`;
        }, 10);

        setTimeout(() => {
            arrow.remove();
            attack(skill.damage * gameState.currentCharacter.multiplier);
            // Explosion visual could be added here
        }, 500);
    } else if (skill.id === 'shrine') {
        const col = document.createElement('div');
        col.className = 'shrine-column';
        // Center column (80px) on enemy (200px) -> +60 offset
        col.style.left = `${gameState.enemyPos.x + 60}px`;
        combatZone.appendChild(col);

        // Duration 15 seconds
        const duration = 15000;
        setTimeout(() => col.remove(), duration);

        // Continuous Slashing
        const startTime = Date.now();
        const interval = setInterval(() => {
            if (Date.now() - startTime > duration) {
                clearInterval(interval);
                return;
            }

            // Damage per tick (Small recurring damage)
            // Total damage is high over 15s. Let's say 10% of skill damage per tick (every 200ms = 75 ticks => 750% damage total! EPIC)
            // Or just a fixed chunk.
            attack((skill.damage * gameState.currentCharacter.multiplier) / 10);

            // Visual Slash Effect
            const slashWrapper = document.createElement('div');
            slashWrapper.style.position = 'absolute';
            // Random offset around enemy center
            const offsetX = (Math.random() - 0.5) * 100;
            const offsetY = (Math.random() - 0.5) * 100;

            if (gameState.currentEnemy) { // Only if enemy exists
                slashWrapper.style.left = `${gameState.enemyPos.x + 50 + offsetX}px`;
                slashWrapper.style.top = `${gameState.enemyPos.y + 50 + offsetY}px`;
            } else {
                slashWrapper.style.left = `${gameState.playerPos.x + 300 + offsetX}px`; // Fallback
                slashWrapper.style.top = `${gameState.playerPos.y + 50 + offsetY}px`;
            }

            slashWrapper.style.width = '100px';
            slashWrapper.style.height = '100px';
            // Random rotation applied to wrapper (parent)
            slashWrapper.style.transform = `rotate(${Math.random() * 360}deg)`;
            slashWrapper.style.pointerEvents = 'none';
            slashWrapper.style.zIndex = '12';

            const slash = document.createElement('div');
            slash.className = 'slash-effect';
            // Reset position for child
            slash.style.position = 'absolute';
            slash.style.left = '0';
            slash.style.top = '0';

            slashWrapper.appendChild(slash);
            combatZone.appendChild(slashWrapper);
            setTimeout(() => slashWrapper.remove(), 300);

        }, 100); // Very fast cuts (10 per second)
    }
}

function triggerGojoEffect(skill) {
    const combatZone = document.getElementById('combat-zone');

    if (skill.id === 'blue') {
        const orb = document.createElement('div');
        orb.className = 'blue-orb';
        orb.style.left = `${gameState.mousePos.x - 30}px`; // Center align
        orb.style.top = `${gameState.mousePos.y - 30}px`;
        combatZone.appendChild(orb);

        // Pull effect logic in gameLoop or just immediate shift
        // For simplicity, shift enemy towards mouse immediately over a short duration
        const dx = gameState.mousePos.x - (gameState.enemyPos.x + 100);
        const dy = gameState.mousePos.y - (gameState.enemyPos.y + 100);
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist > 0) {
            gameState.enemyPos.x += dx * 0.8; // Strong pull
            gameState.enemyPos.y += dy * 0.8;
        }

        setTimeout(() => orb.remove(), 1000);
        attack(skill.damage * gameState.currentCharacter.multiplier);

    } else if (skill.id === 'red') {
        const orb = document.createElement('div');
        orb.className = 'red-orb';
        orb.style.left = `${gameState.playerPos.x}px`;
        orb.style.top = `${gameState.playerPos.y}px`;
        combatZone.appendChild(orb);

        const targetX = gameState.enemyPos.x + 100;
        const targetY = gameState.enemyPos.y + 100;

        setTimeout(() => {
            orb.style.left = `${targetX}px`;
            orb.style.top = `${targetY}px`;
        }, 10);

        setTimeout(() => {
            // Pushback
            const dx = gameState.enemyPos.x - gameState.playerPos.x;
            gameState.enemyPos.x += (dx > 0 ? 300 : -300); // Knockback
            orb.remove();
            attack(skill.damage * gameState.currentCharacter.multiplier);
        }, 400);

    } else if (skill.id === 'purple') {
        const orb = document.createElement('div');
        orb.className = 'purple-orb';
        orb.style.left = `${gameState.playerPos.x}px`;
        orb.style.top = `${gameState.playerPos.y}px`;
        combatZone.appendChild(orb);

        setTimeout(() => {
            orb.style.left = `${gameState.enemyPos.x}px`;
            orb.style.top = `${gameState.enemyPos.y}px`;
        }, 10);

        setTimeout(() => {
            orb.remove();
            attack(skill.damage * gameState.currentCharacter.multiplier);
        }, 600);

    } else if (skill.id === 'rct') {
        gameState.health = 100;
        updateUI();
        const healText = document.createElement('div');
        healText.className = 'floating-text';
        healText.textContent = "HEALED!";
        healText.style.color = '#22c55e';
        healText.style.left = `${gameState.playerPos.x}px`;
        healText.style.top = `${gameState.playerPos.y}px`;
        combatZone.appendChild(healText);
        setTimeout(() => healText.remove(), 1000);

    } else if (skill.id === 'domain_void') {
        const voidOverlay = document.createElement('div');
        voidOverlay.className = 'domain-void';
        voidOverlay.textContent = "نطاق الفراغ اللانهائي";
        combatZone.appendChild(voidOverlay);

        gameState.isEnemyStunned = true;
        gameState.enemyStunEndTime = Date.now() + 30000; // 30 seconds

        setTimeout(() => voidOverlay.remove(), 2000); // Visual lasts 2s, effect lasts 30s
        attack(skill.damage * gameState.currentCharacter.multiplier);
    }
}

function triggerSummonEffect(skill) {
    const combatZone = document.getElementById('combat-zone');
    const projectile = document.createElement('div');
    projectile.className = 'summon-projectile';
    projectile.textContent = skill.icon;
    projectile.style.left = `${gameState.playerPos.x + 50}px`;
    projectile.style.top = `${gameState.playerPos.y}px`;
    combatZone.appendChild(projectile);

    // Trigger animation after a tiny delay
    setTimeout(() => {
        // Recalculate enemy pos in case they moved
        projectile.style.left = `${gameState.enemyPos.x}px`;
        projectile.style.top = `${gameState.enemyPos.y}px`;
        projectile.style.transform = 'scale(1.5) rotate(360deg)';
    }, 10);

    // Collision and effect
    setTimeout(() => {
        attack(skill.damage * gameState.currentCharacter.multiplier);
        projectile.style.opacity = '0';
        projectile.style.transform = 'scale(3)';
        setTimeout(() => projectile.remove(), 200);
    }, 400);
}

function handleCombatKeys(key) {
    if (!gameState.currentEnemy) return;

    // Find the skill bound to this key for the current character
    const skill = skills.find(s => s.char === gameState.currentCharacter.id && s.key === key);

    if (skill) {
        // Check unlocked
        if (!gameState.unlockedSkills.includes(skill.id)) return;

        // Critical: Cooldown Check to prevent freezing
        const now = Date.now();
        if (skill.lastUsed && now - skill.lastUsed < (skill.cooldown || 500)) {
            console.log(`انتظر ${((skill.cooldown - (now - skill.lastUsed)) / 1000).toFixed(1)} ثانية`);
            return;
        }
        skill.lastUsed = now;

        // Execute Skill
        if (gameState.currentCharacter.id === 'megumi') {
            triggerSummonEffect(skill);
        } else if (gameState.currentCharacter.id === 'sukuna') {
            triggerSukunaEffect(skill);
        } else if (gameState.currentCharacter.id === 'gojo') {
            triggerGojoEffect(skill);
        } else {
            // Yuji or others specific skill effects (if any, otherwise just damage)
            const dist = Math.sqrt(Math.pow(gameState.playerPos.x - gameState.enemyPos.x, 2) + Math.pow(gameState.playerPos.y - gameState.enemyPos.y, 2));
            if (dist < 300) attack(skill.damage * gameState.currentCharacter.multiplier);
        }
        console.log(`استخدام: ${skill.name}`);
        return;
    }

    // Default basic attack for 'z' if no skill assigned (e.g. Yuji)
    if (key === 'z') {
        const dist = Math.sqrt(Math.pow(gameState.playerPos.x - gameState.enemyPos.x, 2) + Math.pow(gameState.playerPos.y - gameState.enemyPos.y, 2));
        if (dist < 300) {
            const baseDmg = 10 * gameState.currentCharacter.multiplier;
            attack(baseDmg);
        }
    }
}

function attack(damage) {
    gameState.currentEnemy.hp -= damage;
    enemyArea.classList.remove('enemy-shake'); void enemyArea.offsetWidth; enemyArea.classList.add('enemy-shake');
    if (gameState.currentEnemy.hp <= 0) {
        gameState.energy += gameState.currentEnemy.reward;
        saveGame(); // Save on every kill to persist energy
        gameState.enemyIndex = (gameState.enemyIndex + 1) % gameState.currentIsland.enemies.length;
        if (gameState.enemyIndex === 0) {
            const n = islands.findIndex(i => i.id === gameState.currentIsland.id) + 1;
            if (islands[n]) islands[n].unlocked = true;
            saveGame();
            renderMainMenu();
        }
        spawnEnemy();
        if (!shopModal.classList.contains('hidden')) renderShop();
    }
    updateUI();
}

function gameLoop(timestamp) {
    if (!mainMenu.classList.contains('hidden') || !shopModal.classList.contains('hidden')) {
        requestAnimationFrame(gameLoop);
        return;
    }

    // Reset stun if time is up
    if (gameState.isEnemyStunned && timestamp > gameState.enemyStunEndTime) {
        gameState.isEnemyStunned = false;
    }

    if (!gameState.isEnemyStunned && gameState.currentEnemy && timestamp - gameState.lastEnemyAttack > 1000) {
        const dist = Math.sqrt(Math.pow(gameState.playerPos.x - gameState.enemyPos.x, 2) + Math.pow(gameState.playerPos.y - gameState.enemyPos.y, 2));
        if (dist < 150) {
            gameState.health -= 5;
            playerArea.classList.remove('enemy-shake');
            void playerArea.offsetWidth;
            playerArea.classList.add('enemy-shake');

            if (gameState.health <= 0) {
                alert("لقد هزمتك اللعنة! ستعود للقائمة الرئيسية.");
                gameState.health = 100;
                mainMenu.classList.remove('hidden');
            }
        }
        gameState.lastEnemyAttack = timestamp;
    } else if (!gameState.isEnemyStunned && gameState.currentEnemy) {
        // Enemy Chase Logic
        const dx = gameState.playerPos.x - gameState.enemyPos.x;
        const dy = gameState.playerPos.y - gameState.enemyPos.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist > 100) { // Move closer if out of attack range
            const chaseSpeed = 2;
            gameState.enemyPos.x += (dx / dist) * chaseSpeed;
            gameState.enemyPos.y += (dy / dist) * chaseSpeed;

            // Flip enemy sprite based on direction
            if (dx > 0) enemyImg.style.transform = 'scaleX(-1)';
            else enemyImg.style.transform = 'scaleX(1)';
        }
    }

    const speed = 5;
    if (gameState.keys['w']) gameState.playerPos.y -= speed;
    if (gameState.keys['s']) gameState.playerPos.y += speed;
    if (gameState.keys['a']) { gameState.playerPos.x -= speed; playerImg.style.transform = 'scaleX(1)'; }
    if (gameState.keys['d']) { gameState.playerPos.x += speed; playerImg.style.transform = 'scaleX(-1)'; }

    // Joystick Movement
    if (gameState.isMobile && gameState.joystick.active) {
        const dx = gameState.joystick.current.x - gameState.joystick.start.x;
        const dy = gameState.joystick.current.y - gameState.joystick.start.y;

        // Normalize
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 25; // Stick radius

        if (dist > 5) { // Deadzone
            const moveX = (dx / dist) * speed;
            const moveY = (dy / dist) * speed;
            gameState.playerPos.x += moveX;
            gameState.playerPos.y += moveY;

            if (moveX < 0) playerImg.style.transform = 'scaleX(1)';
            else if (moveX > 0) playerImg.style.transform = 'scaleX(-1)';
        }
    }

    gameState.playerPos.x = Math.max(0, Math.min(800, gameState.playerPos.x));
    gameState.playerPos.y = Math.max(0, Math.min(300, gameState.playerPos.y));
    updateUI();
    requestAnimationFrame(gameLoop);
}

document.getElementById('open-shop-btn').onclick = () => shopModal.classList.remove('hidden');
if (document.getElementById('ingame-shop-btn')) {
    document.getElementById('ingame-shop-btn').onclick = () => shopModal.classList.remove('hidden');
}
document.getElementById('close-shop-btn').onclick = () => shopModal.classList.add('hidden');
document.getElementById('back-to-menu-btn').onclick = () => mainMenu.classList.remove('hidden');

document.getElementById('code-btn').onclick = () => {
    const code = prompt("أدخل كود الهدية:");
    if (code === '123456789') {
        gameState.energy += 999999999;
        // Auto-unlock everyone and everything
        characters.forEach(c => { if (!gameState.unlockedIds.includes(c.id)) gameState.unlockedIds.push(c.id); });
        skills.forEach(s => { if (!gameState.unlockedSkills.includes(s.id)) gameState.unlockedSkills.push(s.id); });
        updateUI();
        saveGame();
        renderShop(); // Update shop UI to show 'Own'
        alert("تم تفعيل الكود! حصلت على طاقة لا نهائية وتم فتح جميع الشخصيات والمهارات!");
    } else if (code) {
        alert("كود خاطئ!");
    }
};

document.getElementById('reset-btn').onclick = () => {
    if (confirm("هل أنت متأكد؟ سيتم حذف كل تقدمك والبدء من جديد!")) {
        localStorage.removeItem('jjk_game_save');
        location.reload();
    }
};

// Joystick Events
joystickBase.addEventListener('touchstart', (e) => {
    gameState.joystick.active = true;
    gameState.joystick.start.x = e.touches[0].clientX;
    gameState.joystick.start.y = e.touches[0].clientY;
    gameState.joystick.current.x = e.touches[0].clientX;
    gameState.joystick.current.y = e.touches[0].clientY;
});

joystickBase.addEventListener('touchmove', (e) => {
    if (!gameState.joystick.active) return;
    e.preventDefault(); // Prevent scroll
    gameState.joystick.current.x = e.touches[0].clientX;
    gameState.joystick.current.y = e.touches[0].clientY;

    // Visual update
    let dx = gameState.joystick.current.x - gameState.joystick.start.x;
    let dy = gameState.joystick.current.y - gameState.joystick.start.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const maxDist = 25;

    if (dist > maxDist) {
        dx = (dx / dist) * maxDist;
        dy = (dy / dist) * maxDist;
    }

    joystickStick.style.transform = `translate(${dx}px, ${dy}px)`;
});

joystickBase.addEventListener('touchend', () => {
    gameState.joystick.active = false;
    joystickStick.style.transform = `translate(0px, 0px)`;
});

// Skill Buttons
document.querySelectorAll('.skill-btn').forEach(btn => {
    btn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        const key = btn.dataset.key;
        if (key === 'attack') {
            // Manual Basic Attack
            const baseDmg = 10 * gameState.currentCharacter.multiplier;
            if (gameState.currentEnemy) {
                const dist = Math.sqrt(Math.pow(gameState.playerPos.x - gameState.enemyPos.x, 2) + Math.pow(gameState.playerPos.y - gameState.enemyPos.y, 2));
                const isRanged = ['gojo', 'sukuna', 'megumi'].includes(gameState.currentCharacter.id);
                if (isRanged || dist < 150) {
                    attack(baseDmg);
                }
            }
        } else {
            handleCombatKeys(key);
        }
    });
});

init();

// Track mouse position for Gojo's Blue
window.addEventListener('mousemove', (e) => {
    // Offset calculation might be needed depending on canvas position, 
    // but assuming fullscreenish setup or simple positioning:
    const rect = document.getElementById('combat-zone').getBoundingClientRect();
    gameState.mousePos.x = e.clientX - rect.left;
    gameState.mousePos.y = e.clientY - rect.top;
});

// Basic Attack on Click
window.addEventListener('click', (e) => {
    // Prevent attack when clicking UI
    if (e.target.closest('button') || e.target.closest('.modal') || e.target.closest('.shop-item')) return;

    if (gameState.currentEnemy) {
        // Check range only if NOT Gojo/Sukuna (Optional, user said click hits normal, maybe global range?)
        // User said "click on mouse hits normal attack". Let's assume Global hit for satisfaction or range check.
        // Let's stick to standard range for compatibility unless it's Gojo/Sukuna basically.
        // Actually user said "Put in all characters click on mouse to hit normal attack".
        // Let's implement melee range check for melee chars, infinite for ranged.
        const dist = Math.sqrt(Math.pow(gameState.playerPos.x - gameState.enemyPos.x, 2) + Math.pow(gameState.playerPos.y - gameState.enemyPos.y, 2));
        const isRanged = ['gojo', 'sukuna', 'megumi'].includes(gameState.currentCharacter.id);

        if (isRanged || dist < 150) {
            const baseDmg = 10 * gameState.currentCharacter.multiplier;
            attack(baseDmg);

            // Visual slash for click
            const combatZone = document.getElementById('combat-zone');
            const slash = document.createElement('div');
            slash.textContent = '⚔️';
            slash.style.position = 'absolute';
            slash.style.left = `${e.clientX}px`;
            slash.style.top = `${e.clientY}px`;
            slash.style.fontSize = '30px';
            slash.style.pointerEvents = 'none';
            slash.style.transition = 'all 0.2s';
            document.body.appendChild(slash);
            setTimeout(() => {
                slash.style.transform = 'scale(2) rotate(45deg)';
                slash.style.opacity = '0';
                setTimeout(() => slash.remove(), 200);
            }, 10);
        }
    }
});
// Social Features
const socialModal = document.getElementById('social-modal');
const socialSearchInput = document.getElementById('social-search-input');
const socialResultArea = document.getElementById('social-result-area');
const socialResultImg = document.getElementById('social-result-img');
const socialResultName = document.getElementById('social-result-name');
const transferAmount = document.getElementById('transfer-amount');
const socialMsg = document.getElementById('social-msg');
let currentTargetUser = null;

document.getElementById('social-btn').onclick = () => {
    socialModal.classList.remove('hidden');
    socialSearchInput.value = '';
    socialResultArea.classList.add('hidden');
    socialMsg.textContent = '';
};

document.getElementById('close-social-btn').onclick = () => {
    socialModal.classList.add('hidden');
};

document.getElementById('social-search-btn').onclick = () => {
    const query = socialSearchInput.value.trim().toLowerCase();
    socialMsg.textContent = '';

    if (!query) return;

    // Simulate search by looking up character names or IDs
    // "Fake" players based on game characters
    const found = characters.find(c =>
        c.id.toLowerCase().includes(query) ||
        c.name.toLowerCase().includes(query)
    );

    if (found) {
        currentTargetUser = found;
        socialResultArea.classList.remove('hidden');
        socialResultImg.src = found.img;
        socialResultName.textContent = found.name;
        // Add verify badge if it's a "known" character
        if (['sukuna', 'gojo', 'megumi', 'knight'].includes(found.id)) {
            socialResultName.innerHTML += ' <span style="color:#3b82f6">✔</span>';
        }
    } else {
        socialResultArea.classList.add('hidden');
        socialMsg.textContent = 'لم يتم العثور على اللاعب!';
    }
};

document.getElementById('transfer-btn').onclick = () => {
    const amount = parseInt(transferAmount.value);

    if (!amount || amount <= 0) {
        socialMsg.textContent = 'أدخل مبلغ صحيح!';
        socialMsg.style.color = '#ef4444';
        return;
    }

    if (gameState.energy < amount) {
        socialMsg.textContent = 'رصيدك غير كافٍ!';
        socialMsg.style.color = '#ef4444';
        return;
    }

    // Process Transfer
    gameState.energy -= amount;
    updateUI();
    saveGame();

    socialMsg.textContent = `تم إرسال ${amount.toLocaleString()} CE إلى ${currentTargetUser.name} بنجاح! 💸`;
    socialMsg.style.color = '#22c55e';
    transferAmount.value = '';
};
