// ============================================
// ОБРОБКА КЛІКІВ ПО КЛІТИНКАХ КАРТИ
// ============================================

/**
 * Відображає інформацію про клітинку на верхньому табло
 */
function displayCellInfo(x, y, tileType) {
    // Отримуємо інформацію про тип клітинки з globals.js
    const info = tileInfo[tileType];
    
    if (!info) {
        // console.warn(`⚠️ Невідомий тип клітинки: ${tileType}`);
        return;
    }
    
    // console.log(`📍 Клік на клітинку (${x}, ${y}), тип: ${info.name}`);
    
    // Відображаємо картинку клітинки
    if (cellImgInfo) {
        cellImgInfo.src = tileImages[tileType];
        // console.log(`🖼️ Картинка: ${tileImages[tileType]}`);
    }
    
    // Шукаємо бонус броні в ефектах
    let armorBonus = 0;
    let defenseBonus = 0;
    
    info.effects.forEach(effect => {
        if (effect.type === "Броня") {
            armorBonus = effect.value;
        }
        if (effect.type === "Захист") {
            defenseBonus = effect.value;
        }
    });
    
    // Відображаємо бонус броні (або захисту)
    const totalArmor = armorBonus + defenseBonus;
    
    if (tabloPlusArmor) {
        if (totalArmor > 0) {
            tabloPlusArmor.innerText = `+${totalArmor}`;
            tabloPlusArmor.style.color = "white";
            // console.log(`🛡️ Броня/Захист: +${totalArmor}`);
        } else {
            tabloPlusArmor.innerText = "0";
            tabloPlusArmor.style.color = "gray";
            // console.log(`🛡️ Броня/Захист: немає`);
        }
    }
}

/**
 * Обробляє клік на порожню клітинку
 */
function handleEmptyCellClick(x, y) {
    // ⬅️ ДОДАЙТЕ: Очищаємо жовті клітинки для руху (якщо вони є)
    if (typeof clearMoveCells === 'function') {
        clearMoveCells();
        // console.log('🧹 Жовті клітинки для руху очищено');
    } else if (typeof window.clearMoveCells === 'function') {
        window.clearMoveCells();
        // console.log('🧹 Жовті клітинки для руху очищено');
    }
    
    // Очищаємо табло юніта при кліку на порожню клітинку
    if (typeof clearUnitTablo !== 'undefined') {
        clearUnitTablo();
        // console.log('🧹 Табло юніта очищено (клік на порожню клітинку)');
    }
    
    // Отримуємо тип клітинки з mapData
    if (!mapData || !mapData[y] || mapData[y][x] === undefined) {
        // console.error('❌ Невірні координати або mapData не завантажено');
        return;
    }
    
    const tileType = mapData[y][x];
    
    // Відображаємо інформацію про клітинку
    displayCellInfo(x, y, tileType);
}

/**
 * Ініціалізація обробника кліків по карті
 */
function initCellClickHandler() {
    if (!map) {
        // console.error('❌ Елемент карти не знайдено!');
        return;
    }
    
    // Додаємо обробник кліку на карту з невеликою затримкою
    // щоб unitSelection встиг обробити клік на юніта першим
    map.addEventListener("click", (e) => {
        // Перевіряємо чи клік по клітинці
        if (!e.target.classList.contains("cell")) return;
        
        // Отримуємо координати клітинки
        const x = parseInt(e.target.dataset.x);
        const y = parseInt(e.target.dataset.y);
        
        // ⬅️ ЗМІНЕНО: Невелика затримка, щоб unitSelection встиг обробити клік на юніта
        setTimeout(() => {
            // Перевіряємо чи є юніт на цій клітинці
            const unit = unitsOnMap.find(u => u.x === x && u.y === y);
            
            // ⬅️ Якщо клітинка порожня - обробляємо клік
            if (!unit) {
                handleEmptyCellClick(x, y);
                return;
            }
            
            // ⬅️ Якщо є юніт, але це не юніт поточного гравця - очищаємо табло
            if (unit && unit.playerIndex !== currentPlayerIndex) {
                if (typeof clearUnitTablo !== 'undefined') {
                    clearUnitTablo();
                }
                // Не показуємо інформацію про клітинку, якщо там чужий юніт
                return;
            }
            
            // Якщо це юніт поточного гравця - нічого не робимо
            // (табло вже оновлено в unitSelection.js)
        }, 50); // ⬅️ Затримка 50мс
    });
    
    // console.log('✅ Обробник кліків по карті ініціалізовано');
}

// Ініціалізуємо після завантаження DOM
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCellClickHandler);
} else {
    // DOM вже завантажено
    initCellClickHandler();
}