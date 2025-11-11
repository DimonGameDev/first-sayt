// ============================================
// ЛОГІКА МАГАЗИНУ ЗАМКУ
// ============================================

let selectedUnit = null; // Вибраний юніт для покупки
let isBuying = false; 


/**
 * Виділяє вибрану карточку юніта
 */
function selectUnitCard(card) {
    // Знімаємо виділення з усіх карточок
    const allCards = document.querySelectorAll('.modalItem');
    allCards.forEach(c => c.classList.remove('selected'));
    
    // Виділяємо вибрану карточку
    card.classList.add('selected');
    
    // Отримуємо дані про юніта
    const unitName = card.querySelector('.modalName').innerText;
    const unitIndex = parseInt(card.dataset.unitIndex);
    
    // Отримуємо поточного гравця та його расу
    const currentPlayer = players[currentPlayerIndex];
    // const raceMap = {
    //     "Орки": "orcs",
    //     "Ельфи": "elves",
    //     "Люди": "humans",
    //     "Жуки": "undead",
    //     "Демони": "demons"
    // };
    const raceKey = raceMap[currentPlayer.race];
    
    if (!raceKey || !races[raceKey]) {
        // console.error(`❌ Раса "${currentPlayer.race}" не знайдена!`);
        return;
    }
    
    // Зберігаємо вибраний юніт
    selectedUnit = {
        unit: races[raceKey][unitIndex],
        unitIndex: unitIndex,
        raceKey: raceKey
    };
    
    // Оновлюємо назву в кнопці покупки
    if (modalBtnBuyUnitsName) {
        modalBtnBuyUnitsName.innerText = unitName;
    }
    
    // Показуємо кнопку покупки
    if (ModalBtnBuyUnits) {
        ModalBtnBuyUnits.style.display = "block";
    }
    
    // console.log(`✅ Вибрано юніта: ${unitName}`);
    // console.log('   selectedUnit встановлено:', selectedUnit); 
}

/**
 * Купує вибраний юніт
 */
/**
 * Купує вибраний юніт
 */
function buyUnit() {
    // Перевірка: чи не виконується вже покупка
    if (isBuying) {
        // console.log('⚠️ Покупка вже виконується...');
        return;
    }
    
    if (!selectedUnit) {
        // console.error('❌ Юніт не вибраний!');
        // console.log('   Перевірте чи ви натиснули на карточку юніта в магазині');
        // alert('⚠️ Спочатку виберіть юніта зі списку!');
        return;
    }

    // Встановлюємо прапорець
    isBuying = true;
    
    if (!selectedCastle) {
        // console.error('❌ Замок не вибраний!');
        isBuying = false; // ⬅️ ДОДАЙТЕ: Скидаємо прапорець
        return;
    }
    
    const currentPlayer = players[currentPlayerIndex];
    
    if (!currentPlayer) {
        // console.error('❌ Поточний гравець не знайдений!');
        isBuying = false; // ⬅️ ДОДАЙТЕ: Скидаємо прапорець
        return;
    }
    
    const unit = selectedUnit.unit;
    
    // Перевірка 1: Чи достатньо золота?
    if (currentPlayer.gold < unit.coin) {
        alert(`❌ Недостатньо золота!\nПотрібно: ${unit.coin}, є: ${currentPlayer.gold}`);
        // console.log(`❌ Недостатньо золота: ${currentPlayer.gold} < ${unit.coin}`);
        isBuying = false; // ⬅️ ДОДАЙТЕ: Скидаємо прапорець
        return;
    }
    
    // Перевірка 2: Чи не перевищено ліміт юнітів?
    const currentUnitsCount = unitsOnMap.filter(u => u.playerIndex === currentPlayerIndex).length;
    
    if (currentUnitsCount >= maxUnitsOnField) {
        alert(`❌ Досягнуто максимальну кількість юнітів!\nМаксимум: ${maxUnitsOnField}`);
        // console.log(`❌ Ліміт юнітів: ${currentUnitsCount} >= ${maxUnitsOnField}`);
        isBuying = false; // ⬅️ ДОДАЙТЕ: Скидаємо прапорець
        return;
    }
    
    // Віднімаємо золото
    currentPlayer.gold -= unit.coin;
    
    // Оновлюємо відображення золота
    if (goldNumber) {
        goldNumber.innerText = currentPlayer.gold;
    }
    
    // Створюємо копію юніта для карти
    const newUnit = {
        ...unit,
        playerIndex: currentPlayerIndex,
        x: selectedCastle.x,
        y: selectedCastle.y,
        moved: false,               // ⬅️ ВАЖЛИВО: новий юніт може ходити
        attacked: false,
        isHero: false,
        id: unitsOnMap.length,
        maxHp: unit.hp,
        newhp: unit.hp,
        originalRace: currentPlayer.race,
        createdAt: Date.now()
    };
    
    // Знаходимо вільну позицію біля замку
    const position = findFreePositionNearCastle(selectedCastle);
    if (position) {
        newUnit.x = position.x;
        newUnit.y = position.y;
    }
    
    // Додаємо юніта на карту
    unitsOnMap.push(newUnit);
    
    // Створюємо візуальний елемент на карті
    const cellPlayer = createUnitVisual(newUnit);

    // Оновлюємо лічильник юнітів
    updateUnitsCount();
    
    // console.log(`✅ Куплено юніта: ${unit.name} за ${unit.coin} золота`);
    // console.log(`   Розміщено на позиції (${newUnit.x}, ${newUnit.y})`);

    // Закриваємо магазин ПЕРЕД тим як дозволити рух
    closeShop();

    // Скидаємо вибір ПЕРЕД тим як дозволити рух
    selectedUnit = null;
    
    // Ховаємо кнопку покупки
    if (ModalBtnBuyUnits) {
        ModalBtnBuyUnits.style.display = "none";
    }

    // Скидаємо прапорець
    isBuying = false;

    // ⬅️ ПЕРЕМІЩЕНО: Автоматично підсвічуємо доступні клітинки для руху ПІСЛЯ закриття магазину
    if (typeof highlightMoveCells !== 'undefined' && typeof enableUnitMovement !== 'undefined') {
        // Невелика затримка щоб DOM оновився
        setTimeout(() => {
            // ⬅️ ДОДАЙТЕ: Оновлюємо табло з даними юніта
            if (typeof updateUnitTablo === 'function') {
                updateUnitTablo(newUnit);
            } else if (typeof window.updateUnitTablo === 'function') {
                window.updateUnitTablo(newUnit);
            }
            
            highlightMoveCells(newUnit);
            if (cellPlayer) {
                enableUnitMovement(newUnit, cellPlayer);
            }
        }, 100); // ⬅️ ЗБІЛЬШЕНО затримку до 100мс
    }
}

/**
 * Знаходить вільну позицію біля замку
 */
function findFreePositionNearCastle(castle) {
    // Позиції навколо замку (спочатку перевіряємо ці)
    const positions = [
        { x: castle.x - 1, y: castle.y },     // зліва
        { x: castle.x + 1, y: castle.y },     // справа
        { x: castle.x, y: castle.y - 1 },     // зверху
        { x: castle.x, y: castle.y + 1 },     // знизу
        { x: castle.x - 1, y: castle.y - 1 }, // лівий верхній
        { x: castle.x + 1, y: castle.y - 1 }, // правий верхній
        { x: castle.x - 1, y: castle.y + 1 }, // лівий нижній
        { x: castle.x + 1, y: castle.y + 1 }  // правий нижній
    ];
    
    // Шукаємо вільну позицію
    for (const pos of positions) {
        // Перевіряємо чи не виходить за межі карти
        if (pos.x < 0 || pos.y < 0 || !mapData[pos.y] || !mapData[pos.y][pos.x]) {
            continue;
        }
        
        // Перевіряємо чи не вода (тип 3)
        if (mapData[pos.y][pos.x] === 3) {
            continue;
        }
        
        // Перевіряємо чи немає там вже юніта
        const hasUnit = unitsOnMap.some(u => u.x === pos.x && u.y === pos.y);
        if (!hasUnit) {
            return pos;
        }
    }
    
    // Якщо всі позиції зайняті, повертаємо першу доступну
    return positions[0];
}

/**
 * Створює візуальний елемент юніта на карті
 */
function createUnitVisual(unit) {
    if (!map) return;
    
    let cellPlayer = document.createElement("img");
    cellPlayer.classList.add("cellPlayer");
    cellPlayer.src = unit.img;
    cellPlayer.style.top = (unit.y * 50) + "px";
    cellPlayer.style.left = (unit.x * 50) + "px";
    cellPlayer.style.border = `3px solid ${colorFlag[unit.playerIndex]}`;
    cellPlayer.style.boxSizing = "border-box";
    cellPlayer.style.position = "absolute";
    cellPlayer.style.width = "50px";
    cellPlayer.style.height = "50px";
    cellPlayer.style.pointerEvents = "none";
    cellPlayer.dataset.unitId = unitsOnMap.length - 1; // ID для подальшого використання
    cellPlayer.dataset.x = unit.x; // ⬅️ ДОДАЙТЕ
    cellPlayer.dataset.y = unit.y;

    map.appendChild(cellPlayer);

    return cellPlayer;
}

/**
 * Оновлює лічильник юнітів на табло
 */
function updateUnitsCount() {
    const currentPlayer = players[currentPlayerIndex];
    if (!currentPlayer) return;
    
    const currentUnitsCount = unitsOnMap.filter(u => u.playerIndex === currentPlayerIndex).length;
    
    if (cauntNowUnits) {
        cauntNowUnits.innerText = currentUnitsCount;
    }
}



/**
 * Ініціалізація обробників магазину
 */
function initShopHandlers() {
    // Обробник кнопки відкриття магазину
    if (btnBuyCastle) {
        btnBuyCastle.addEventListener('click', () => {
            openShop();
        });
        // console.log('✅ Кнопка відкриття магазину підключена');
    }
    
    // Обробник кнопки закриття магазину
    const modalBtnLineClose = document.querySelector('.modalBtnLineClose');
    if (modalBtnLineClose) {
        modalBtnLineClose.addEventListener('click', () => {
            closeShop();
        });
        // console.log('✅ Кнопка закриття магазину підключена');
    }
    
    // Обробник кнопки покупки юніта
    if (ModalBtnBuyUnits) {
        ModalBtnBuyUnits.addEventListener('click', () => {
            buyUnit();
        });
        // console.log('✅ Кнопка покупки юніта підключена');
        
        // За замовчуванням ховаємо кнопку
        ModalBtnBuyUnits.style.display = "none";
    }
    
    // За замовчуванням магазин закритий
    closeShop();
}

/**
 * Ініціалізація обробника кнопки покупки
 */
function initBuyUnitHandler() {
    // Обробник кнопки покупки юніта
    if (ModalBtnBuyUnits) {
        ModalBtnBuyUnits.addEventListener('click', () => {
            buyUnit();
        });
        // console.log('✅ Кнопка покупки юніта підключена');
        
        // За замовчуванням ховаємо кнопку
        ModalBtnBuyUnits.style.display = "none";
    }
}

// Ініціалізуємо після завантаження DOM
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(initBuyUnitHandler, 250);
    });
} else {
    setTimeout(initBuyUnitHandler, 250);
}

// ДЕЯКІ ДОДАТКОВІ ДАНІ ДЛЯ РОБОТИ З ЮНІТАМИ

/**
 * Знаходить юніта за ID
 */
function getUnitById(id) {
    return unitsOnMap.find(u => u.id === id);
}

/**
 * Знаходить юніта за координатами
 */
function getUnitAtPosition(x, y) {
    return unitsOnMap.find(u => u.x === x && u.y === y);
}

/**
 * Знаходить всіх юнітів гравця
 */
function getPlayerUnits(playerIndex) {
    return unitsOnMap.filter(u => u.playerIndex === playerIndex);
}

/**
 * Видаляє юніта з карти
 */
function removeUnit(unit) {
    const index = unitsOnMap.findIndex(u => u.id === unit.id);
    if (index !== -1) {
        unitsOnMap.splice(index, 1);
        
        // Видаляємо візуальний елемент
        const visual = document.querySelector(`[data-unit-id="${unit.id}"]`);
        if (visual) {
            visual.remove();
        }
        
        updateUnitsCount();
        return true;
    }
    return false;
}