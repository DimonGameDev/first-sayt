


let ddd = null



function createHeroUnits() {
    // Перевіряємо чи є масив героїв
    if (!window.heroes) {
        console.log('⚠️ Масив window.heroes не завантажений');
        return;
    }
    
    // Для кожного активного гравця
    players.forEach((player, playerIndex) => {
        // Беремо героїв з об'єкта гравця
        const heroIndices = player.heroes || [];
        
        if (heroIndices.length === 0) {
            // console.log(`ℹ️ Гравець ${playerIndex + 1} не має героїв`);
            return;
        }
        
        player.heroUnits = []; // Масив для героїв-юнітів
        
        heroIndices.forEach(heroIndex => {
            const heroTemplate = window.heroes[heroIndex];
            
            if (!heroTemplate) {
                console.warn(`⚠️ Герой з індексом ${heroIndex} не знайдений`);
                return;
            }
            
            // Створюємо юніт-героя
            const heroUnit = {
                ...heroTemplate,
                playerIndex: playerIndex,
                isHero: true,           // Позначаємо що це герой
                moved: false,           // Чи ходив цього ходу
                attacked: false,        // Чи атакував цього ходу
                x: 0,                   // Координата X (встановиться пізніше)
                y: 0,                   // Координата Y (встановиться пізніше)
                step: heroTemplate.step || 3, // ⬅️ ДОДАЙТЕ: Якщо немає step, використовуємо 3
                range: heroTemplate.range || 1, // ⬅️ ДОДАЙТЕ: Якщо немає range
                name: heroTemplate.name || "Герой" // ⬅️ ДОДАЙТЕ: Якщо немає name
            };
            
            player.heroUnits.push(heroUnit);
            // console.log(`✅ Створено героя: ${heroUnit.name} для Гравця ${playerIndex + 1}`);
        });
    });
}

/**
 * Розміщує героїв біля замків їхніх гравців
 */
function placeHeroesNearCastles() {
    // console.log('🎯 Початок розміщення героїв біля замків');
    
    players.forEach((player, playerIndex) => {
        if (!player.heroUnits || player.heroUnits.length === 0) return;
        
        // console.log(`\n🔍 Шукаємо замок для Гравця ${playerIndex + 1}`);
        
        // Знаходимо замок гравця (по originalIndex)
        const castle = castles.find(c => c.playerIndex === player.originalIndex);
        
        if (!castle) {
            // console.warn(`⚠️ Замок для гравця ${playerIndex + 1} не знайдений`);
            return;
        }
        
        // console.log(`✅ Знайдено замок на (${castle.x}, ${castle.y})`);
        
        // Визначаємо позиції залежно від замку
        let positions = [];
        
        if (castle.y === 0) {
            // Верхній замок → герої внизу
            positions = [
                { x: castle.x - 1, y: castle.y + 2 },
                { x: castle.x,     y: castle.y + 2 },
                { x: castle.x + 1, y: castle.y + 2 }
            ];
        } else if (castle.x === 28) {
            // Правий замок → герої зліва
            positions = [
                { x: castle.x - 2, y: castle.y - 1 },
                { x: castle.x - 2, y: castle.y },
                { x: castle.x - 2, y: castle.y + 1 }
            ];
        } else if (castle.y === 28) {
            // Нижній замок → герої зверху
            positions = [
                { x: castle.x - 1, y: castle.y - 2 },
                { x: castle.x,     y: castle.y - 2 },
                { x: castle.x + 1, y: castle.y - 2 }
            ];
        } else if (castle.x === 0) {
            // Лівий замок → герої справа
            positions = [
                { x: castle.x + 2, y: castle.y - 1 },
                { x: castle.x + 2, y: castle.y },
                { x: castle.x + 2, y: castle.y + 1 }
            ];
        }
        
        // console.log('   Позиції для героїв:', positions);
        
        // Розміщуємо кожного героя
        player.heroUnits.forEach((heroUnit, index) => {
            const pos = positions[index];
            if (pos) {
                heroUnit.x = pos.x;
                heroUnit.y = pos.y;
                
                // Додаємо героя на карту
                unitsOnMap.push(heroUnit);
                
                // Створюємо візуальний елемент
                const cellPlayer = createHeroVisual(heroUnit); // ⬅️ ЗМІНІТЬ: зберігаємо посилання
                
                // Оновлюємо dataset після створення (на всяк випадок)
                if (cellPlayer) {
                    cellPlayer.dataset.x = heroUnit.x;
                    cellPlayer.dataset.y = heroUnit.y;
                }
                
                // console.log(`📍 Розміщено ${heroUnit.name} на позиції (${pos.x}, ${pos.y})`);
            }
        });
    });
}

/**
 * Створює візуальний елемент героя на карті
 */
function createHeroVisual(heroUnit) {
    if (!map) return null; // ⬅️ ЗМІНІТЬ: повертаємо null
    
    let cellPlayer = document.createElement("img");
    cellPlayer.classList.add("cellPlayer");
    cellPlayer.src = heroUnit.img;
    cellPlayer.style.top = (heroUnit.y * 50) + "px";
    cellPlayer.style.left = (heroUnit.x * 50) + "px";
    cellPlayer.style.border = `3px solid ${colorFlag[players.findIndex(p => p.originalIndex === heroUnit.playerIndex)]}`;
    cellPlayer.style.boxSizing = "border-box";
    cellPlayer.style.position = "absolute";
    cellPlayer.style.width = "50px";
    cellPlayer.style.height = "50px";
    cellPlayer.style.pointerEvents = "none";
    cellPlayer.dataset.unitId = heroUnit.id || unitsOnMap.length - 1; // ⬅️ ДОДАЙТЕ
    cellPlayer.dataset.x = heroUnit.x; // ⬅️ ДОДАЙТЕ
    cellPlayer.dataset.y = heroUnit.y; // ⬅️ ДОДАЙТЕ
    
    map.appendChild(cellPlayer);
    
    return cellPlayer; // ⬅️ ДОДАЙТЕ: Повертаємо елемент
}

// ============================================
// ІНІЦІАЛІЗАЦІЯ ГЕРОЇВ (виклик після завантаження даних)
// ============================================

// Створюємо і розміщуємо героїв для нової гри
if (savedSettings) {
    // console.log('🦸 Створення героїв для нової гри...');
    
    // Створюємо юніти-героїв
    createHeroUnits();
    
    // Розміщуємо героїв біля замків
    placeHeroesNearCastles();
}