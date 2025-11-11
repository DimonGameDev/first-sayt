// ============================================
// ЗАВАНТАЖЕННЯ ДАНИХ З СТОРІНКИ 2 (page2)
// ============================================

// Масив кольорів прапорів для 4 гравців
let colorFlag = [
    "rgb(255, 80, 80)",   // Гравець 1 - червоний
    "rgb(80, 80, 255)",   // Гравець 2 - синій  
    "rgb(80, 255, 80)",   // Гравець 3 - зелений
    "rgb(255, 220, 80)"   // Гравець 4 - жовтий
];

// Змінні гри
let currentPlayerIndex = 0;  // Поточний гравець (за замовчуванням гравець 1)
let players = [];            // Масив активних гравців
let unitsOnMap = [];         // Юніти на карті
let maxUnitsOnField = 0;     // Максимальна кількість юнітів на полі

// Завантажуємо налаштування з localStorage
let savedSettings = localStorage.getItem("gameSettings");

if (savedSettings) {
    // ===== НОВА ГРА - ЗАВАНТАЖЕННЯ НАЛАШТУВАНЬ =====
    console.log("🆕 Початок нової гри...");
    
    let gameSettings = JSON.parse(savedSettings);
    
    // Підготовка даних всіх 4 гравців
    const allPlayers = gameSettings.players.map((p, originalIndex) => ({
        originalIndex: originalIndex,           // Оригінальний номер (0-3)
        race: p.race || "Орки",                // Раса
        type: p.type || "пусто",               // Тип (гравець/пусто)
        clan: p.clan || 1,                     // Альянс/клан
        gold: typeof p.gold === "number" ? p.gold : 2000,  // Золото
        heroes: p.heroes || [],                // Вибрані герої (масив індексів)
        active: p.active !== undefined ? p.active : (p.type === "гравець"),  // Чи активний
        heroUnits: []                          // Герої на карті (заповниться пізніше)
    }));
    
    // ✅ Фільтруємо: залишаємо ТІЛЬКИ активних гравців
    players = allPlayers.filter(p => p.active);
    
    if (players.length === 0) {
        alert('❌ Немає активних гравців! Поверніться назад і налаштуйте гравців.');
        window.location.href = '../page2/page2.html';
        throw new Error('No active players');
    }
    
    console.log(`✅ Активних гравців: ${players.length} з ${allPlayers.length}`);
    
    // Максимальна кількість юнітів на полі
    maxUnitsOnField = gameSettings.units || 30;
    
    // Початкові налаштування
    currentPlayerIndex = 0;  // Починає перший активний гравець
    
    // Виводимо детальну інформацію про гравців
    console.log('📋 Список активних гравців:');
    players.forEach((player, index) => {
        // console.log(`\n🎮 Гравець ${player.originalIndex + 1} (індекс: ${index}):`);
        // console.log(`   Раса: ${player.race}`);
        // console.log(`   Золото: ${player.gold}`);
        // console.log(`   Клан: ${player.clan}`);
        // console.log(`   Герої: ${player.heroes.length > 0 ? `[${player.heroes.join(', ')}]` : 'немає'}`);
    });
    
    // Оновлюємо UI для першого гравця
    if (typeof maxUnits !== 'undefined') {
        maxUnits.innerText = maxUnitsOnField;
    }
    
    if (typeof goldNumber !== 'undefined') {
        goldNumber.innerText = players[currentPlayerIndex].gold;
    }
    
    if (typeof flagTopNumberPlayer !== 'undefined') {
        flagTopNumberPlayer.innerText = players[currentPlayerIndex].originalIndex + 1;
    }
    
    if (typeof FlagColorPlayer !== 'undefined') {
        FlagColorPlayer.style.backgroundColor = colorFlag[currentPlayerIndex];
    }
    
    console.log('✅ Дані гри ініціалізовані успішно!');
    
} else {
    // ===== ПОМИЛКА: НЕМАЄ ДАНИХ =====
    console.error('❌ Немає налаштувань гри!');
    alert('⚠️ Налаштування гри не знайдено!\n\nПоверніться на сторінку налаштувань.');
    window.location.href = '../page2/page2.html';
    throw new Error('No game settings found');
}

// ============================================
// ЕКСПОРТ ДАНИХ ДЛЯ ВИКОРИСТАННЯ В ІНШИХ ФАЙЛАХ
// ============================================

// Глобальний об'єкт з даними гри
window.gameData = {
    players: players,
    currentPlayerIndex: currentPlayerIndex,
    unitsOnMap: unitsOnMap,
    maxUnitsOnField: maxUnitsOnField,
    colorFlag: colorFlag
};

// console.log('🎯 gameData експортовано:', window.gameData);