// ============================================
// ЛОГІКА ВИБОРУ ТА РУХУ ЮНІТІВ
// ============================================

let selectedUnitForMove = null; // Вибраний юніт для руху
let selectedUnitVisual = null;  // Візуальний елемент вибраного юніта
let mapClickHandler = null;     // ⬅️ ДОДАЙТЕ: Зберігаємо обробник
let isInitialized = false; 


/**
 * Очищає підсвічені клітинки руху
 */
function clearMoveCells() {
    document.querySelectorAll(".cell").forEach(cell => {
        cell.classList.remove("moveCellMap");
    });
}

/**
 * Підсвічує доступні клітинки для руху юніта
 */
function highlightMoveCells(unit) {
    // Очищаємо старі підсвічені клітинки
    clearMoveCells();
    
    let maxStep = unit.step;
    let startX = unit.x;
    let startY = unit.y;
    
    // Таблиця вартості руху
    const moveCost = {
        0: 1,        // Трава
        1: 1,        // Замок
        2: 1,        // Будинок золота
        3: Infinity, // Вода — непрохідна
        4: 2,        // Будинок броні — вартість 2
        5: 1,        // Будинок лікування
        6: 0.5       // Дорога — вартість 0.5
    };
    
    // Масив для зберігання відвіданих клітинок
    let visited = Array.from({ length: mapData.length }, () =>
        Array(mapData[0].length).fill(Infinity)
    );
    
    visited[startY][startX] = 0;
    
    // Черга для обходу карти (BFS алгоритм)
    let queue = [{ x: startX, y: startY, cost: 0 }];
    
    while (queue.length > 0) {
        let { x, y, cost } = queue.shift();
        
        let directions = [
            { dx: 0, dy: -1 },  // вгору
            { dx: 0, dy: 1 },   // вниз
            { dx: -1, dy: 0 },  // вліво
            { dx: 1, dy: 0 }    // вправо
        ];
        
        for (let dir of directions) {
            let nx = x + dir.dx;
            let ny = y + dir.dy;
            
            // Перевірка меж карти
            if (ny < 0 || nx < 0 || ny >= mapData.length || nx >= mapData[0].length) continue;
            
            let tileType = mapData[ny][nx];
            let costToMove = moveCost[tileType];
            
            if (costToMove === Infinity) continue; // непрохідна клітинка
            
            // Перевіряємо чи немає там вже юніта
            // const hasUnit = unitsOnMap.some(u => u.x === nx && u.y === ny && u !== unit);
            // if (hasUnit) continue; // клітинка зайнята
            
            let newCost = cost + costToMove;
            
            if (newCost <= maxStep && newCost < visited[ny][nx]) {
                visited[ny][nx] = newCost;
                queue.push({ x: nx, y: ny, cost: newCost });
                
                let cell = document.querySelector(`.cell[data-x='${nx}'][data-y='${ny}']`);
                if (cell) cell.classList.add("moveCellMap");
            }
        }
    }
    
    console.log(`✅ Підсвічено доступні клітинки для руху юніта ${unit.name}`);
}

/**
 * Дозволяє рухати юніта після підсвічування клітинок
 */
function enableUnitMovement(unit, cellPlayer) {
    // Якщо юніт уже ходив — нічого не робимо
    if (unit.moved) {
        console.log('⚠️ Юніт вже ходив цього ходу');
        return;
    }
    
    // ⬅️ ДОДАЙТЕ: Видаляємо всі старі слухачі з клітинок руху
    document.querySelectorAll(".moveCellMap").forEach(cell => {
        // Клонуємо елемент щоб видалити всі слухачі
        const newCell = cell.cloneNode(true);
        cell.parentNode.replaceChild(newCell, cell);
    });
    
    // Функція, яка викликається при натисканні на клітинку
    function handleMove(e) {
        const cell = e.currentTarget;
        
        // Перевіряємо - чи є клас moveCellMap
        if (!cell.classList.contains("moveCellMap")) {
            return;
        }
        
        let targetX = parseInt(cell.dataset.x);
        let targetY = parseInt(cell.dataset.y);
        


        const hasUnit = unitsOnMap.some(u => u.x === targetX && u.y === targetY && u !== unit);
        if (hasUnit) {
            console.log('⚠️ Клітинка зайнята іншим юнітом!');
            return;
        }
        // Переміщуємо юніта
        moveUnit(unit, cellPlayer, targetX, targetY);
        
        // Оновлюємо координати юніта
        unit.x = targetX;
        unit.y = targetY;
        
        // Помічаємо, що юніт зробив хід
        unit.moved = true;
        
        // Очищаємо всі підсвічування
        clearMoveCells();
        
        // Видаляємо всі слухачі з клітинок
        document.querySelectorAll(".moveCellMap").forEach(cell => {
            cell.removeEventListener("click", handleMove);
        });
        
        // Скидаємо вибір
        selectedUnitForMove = null;
        selectedUnitVisual = null;
        
        console.log(`✅ Юніт ${unit.name} переміщено на (${targetX}, ${targetY})`);
    }
    
    // Додаємо слухачі тільки до клітинок з класом moveCellMap
    const moveCells = document.querySelectorAll(".moveCellMap");
    moveCells.forEach(cell => {
        cell.addEventListener("click", handleMove, { once: true });
    });
}
/**
 * Переміщує юніта на нову позицію
 */
function moveUnit(unit, cellPlayer, targetX, targetY) {
    const cellSize = 50;
    
    // Оновлюємо позицію DOM-елемента
    cellPlayer.style.left = targetX * cellSize + "px";
    cellPlayer.style.top = targetY * cellSize + "px";
    
    // ⬅️ ДОДАЙТЕ: Оновлюємо dataset координати
    cellPlayer.dataset.x = targetX;
    cellPlayer.dataset.y = targetY;
}

/**
 * Обробляє клік по юніту
 */
/**
 * Обробляє клік по юніту
 */
function handleUnitClick(unit, cellPlayer) {
    const currentPlayer = players[currentPlayerIndex];
    
    if (!currentPlayer) {
        console.error('❌ Поточний гравець не знайдений!');
        return;
    }
    
    // Перевіряємо чи це юніт поточного гравця
    if (unit.playerIndex !== currentPlayerIndex) {
        console.log('⚠️ Це не ваш юніт!');
        return;
    }
    
    // ⬅️ ЗМІНЕНО: Завжди оновлюємо табло з даними юніта (навіть якщо він вже ходив)
    updateUnitTablo(unit);
    
    // Перевіряємо чи юніт вже ходив
    if (unit.moved) {
        console.log('⚠️ Юніт вже ходив цього ходу');
        // ⬅️ ДОДАЙТЕ: Очищаємо попередні підсвічування, якщо вони є
        clearMoveCells();
        // ⬅️ ДОДАЙТЕ: Очищаємо попередні обробники руху
        document.querySelectorAll(".moveCellMap").forEach(cell => {
            const newCell = cell.cloneNode(true);
            cell.parentNode.replaceChild(newCell, cell);
        });
        // Повертаємося, не дозволяючи рух
        return;
    }

    // Очищаємо попередні обробники руху
    document.querySelectorAll(".moveCellMap").forEach(cell => {
        const newCell = cell.cloneNode(true);
        cell.parentNode.replaceChild(newCell, cell);
    });
    
    // Очищаємо попередні підсвічування
    clearMoveCells();
    
    // Зберігаємо вибраний юніт
    selectedUnitForMove = unit;
    selectedUnitVisual = cellPlayer;
    
    // Підсвічуємо доступні клітинки
    highlightMoveCells(unit);
    
    // Дозволяємо рух
    enableUnitMovement(unit, cellPlayer);
    
    console.log(`✅ Вибрано юніта: ${unit.name} на позиції (${unit.x}, ${unit.y})`);
}

/**
 * Ініціалізація обробників кліків по юнітах
 */
function initUnitSelection() {
    if (!map) {
        console.error('❌ Елемент карти не знайдено!');
        return;
    }
    
    // Перевіряємо чи вже ініціалізовано
    if (isInitialized) {
        console.log('⚠️ Обробник вибору юнітів вже ініціалізовано');
        return;
    }
    
    // Створюємо обробник кліку на карту
    mapClickHandler = (e) => {
        // Перевіряємо чи клік по клітинці
        if (e.target.classList.contains("cell")) {
            const x = parseInt(e.target.dataset.x);
            const y = parseInt(e.target.dataset.y);
            
            // Знаходимо юніта на цій клітинці
            const unit = unitsOnMap.find(u => u.x === x && u.y === y);
            
            if (unit) {
                // Знаходимо візуальний елемент за координатами
                const cellPlayer = Array.from(map.querySelectorAll('.cellPlayer')).find(img => {
                    const imgX = parseInt(img.dataset.x);
                    const imgY = parseInt(img.dataset.y);
                    return imgX === x && imgY === y;
                });
                
                if (cellPlayer) {
                    handleUnitClick(unit, cellPlayer);
                }
            }
        }
    };
    
    // Додаємо обробник тільки один раз
    map.addEventListener("click", mapClickHandler);
    isInitialized = true;
    
    console.log('✅ Обробник вибору юнітів ініціалізовано');
}

// Ініціалізуємо після завантаження DOM
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(initUnitSelection, 300);
    });
} else {
    setTimeout(initUnitSelection, 300);
}


// -----------------------
/**
 * Оновлює табло з даними вибраного юніта/героя
 */
function updateUnitTablo(unit) {
    // ⬅️ ДОДАЙТЕ: Оновлюємо картинку клітинки під юнітом
    if (cellImgInfo && unit.x !== undefined && unit.y !== undefined) {
        // Отримуємо тип клітинки з mapData
        if (mapData && mapData[unit.y] && mapData[unit.y][unit.x] !== undefined) {
            const tileType = mapData[unit.y][unit.x];
            cellImgInfo.src = tileImages[tileType];
            
            // ⬅️ ДОДАЙТЕ: Оновлюємо бонус броні з клітинки
            const info = tileInfo[tileType];
            if (info && tabloPlusArmor) {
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
                
                const totalArmor = armorBonus + defenseBonus;
                if (totalArmor > 0) {
                    tabloPlusArmor.innerText = `+${totalArmor}`;
                    tabloPlusArmor.style.color = "white";
                } else {
                    tabloPlusArmor.innerText = "0";
                    tabloPlusArmor.style.color = "gray";
                }
            }
        }
    }
    
    // Оновлюємо назву
    if (daniUnitsName) {
        // Для юнітів використовуємо name, для героїв теж name
        daniUnitsName.innerText = unit.name || unit.type || "Невідомо";
    }
    
    // Оновлюємо Step (хід)
    if (daniUnitsStep) {
        daniUnitsStep.innerText = unit.step || 0;
    }
    
    // Оновлюємо Range (дальність)
    if (daniUnitsRange) {
        daniUnitsRange.innerText = unit.range || 0;
    }
    
    // Оновлюємо Armor (броня)
    if (daniUnitsArmor) {
        daniUnitsArmor.innerText = unit.armor || 0;
    }
    
    // Оновлюємо HP (здоров'я)
    if (daniUnitsHp) {
        // Для юнітів може бути hp або health, для героїв hp
        const currentHp = unit.hp || unit.health || unit.newhp || 0;
        daniUnitsHp.innerText = currentHp + " /";
    }
    
    if (daniUnitsHpNew) {
        // Максимальне HP
        const maxHp = unit.hp || unit.health || 0;
        daniUnitsHpNew.innerText = maxHp;
    }
    
    // Оновлюємо Attack (атака)
    if (daniUnitsAtack) {
        daniUnitsAtack.innerText = unit.attack || 0;
    }
    
    console.log(`📊 Оновлено табло для юніта: ${unit.name}`);
}
/**
 * Очищає табло з даними юніта (коли клікають на землю)
 */
function clearUnitTablo() {
    // Очищаємо назву
    if (daniUnitsName) {
        daniUnitsName.innerText = "";
    }
    
    // Очищаємо Step
    if (daniUnitsStep) {
        daniUnitsStep.innerText = ""; // ⬅️ ЗМІНЕНО: порожній рядок замість "0"
    }
    
    // Очищаємо Range
    if (daniUnitsRange) {
        daniUnitsRange.innerText = ""; // ⬅️ ЗМІНЕНО: порожній рядок замість "0"
    }
    
    // Очищаємо Armor
    if (daniUnitsArmor) {
        daniUnitsArmor.innerText = ""; // ⬅️ ЗМІНЕНО: порожній рядок замість "0"
    }
    
    // Очищаємо HP
    if (daniUnitsHp) {
        daniUnitsHp.innerText = ""; // ⬅️ ЗМІНЕНО: порожній рядок замість "0 /"
    }
    
    if (daniUnitsHpNew) {
        daniUnitsHpNew.innerText = ""; // ⬅️ ЗМІНЕНО: порожній рядок замість "0"
    }
    
    // Очищаємо Attack
    if (daniUnitsAtack) {
        daniUnitsAtack.innerText = ""; // ⬅️ ЗМІНЕНО: порожній рядок замість "0"
    }
    
    console.log('🧹 Табло юніта очищено');
}

window.clearUnitTablo = clearUnitTablo;
window.clearMoveCells = clearMoveCells;
window.updateUnitTablo = updateUnitTablo;