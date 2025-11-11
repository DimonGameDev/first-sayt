// ============================================
// ЛОГІКА МАГАЗИНУ ЗАМКУ
// ============================================

/**
 * Відкриває модальне вікно магазину
 */
/**
 * Відкриває модальне вікно магазину
 */
function openShop() {
    if (!selectedCastle) {
        console.error('❌ Замок не вибраний!');
        return;
    }
    
    const currentPlayer = players[currentPlayerIndex];
    
    if (!currentPlayer) {
        console.error('❌ Поточний гравець не знайдений!');
        return;
    }
    
    console.log(`🛒 Відкриття магазину для гравця ${currentPlayer.originalIndex + 1}`);
    console.log(`   Раса: ${currentPlayer.race}`);
    
    // ⬅️ ДОДАЙТЕ: Скидаємо вибір юніта при відкритті магазину
    if (typeof selectedUnit !== 'undefined') {
        selectedUnit = null;
    }
    
    // Ховаємо кнопку відкриття магазину
    hideCastleShopButton();
    
    // Показуємо модальне вікно
    if (ModalWindowsShop) {
        ModalWindowsShop.style.display = "block";
    }
    
    // Оновлюємо назву раси в шапці магазину
    const modalNameRace = document.querySelector(".modalNameRace");
    if (modalNameRace) {
        modalNameRace.innerText = currentPlayer.race;
    }
    
    // ⬅️ ДОДАЙТЕ: Ховаємо кнопку покупки при відкритті
    if (ModalBtnBuyUnits) {
        ModalBtnBuyUnits.style.display = "none";
    }
    
    // Заповнюємо магазин юнітами
    fillShopWithUnits(currentPlayer.race);
}

/**
 * Закриває модальне вікно магазину
 */
function closeShop() {
    if (ModalWindowsShop) {
        ModalWindowsShop.style.display = "none";
    }
    
    // ⬅️ ДОДАЙТЕ: Скидаємо вибір юніта при закритті
    if (typeof selectedUnit !== 'undefined') {
        selectedUnit = null;
    }
    
    // ⬅️ ДОДАЙТЕ: Ховаємо кнопку покупки
    if (ModalBtnBuyUnits) {
        ModalBtnBuyUnits.style.display = "none";
    }
    
    console.log('🛒 Магазин закрито');
}

/**
 * Заповнює магазин юнітами для вибраної раси
 */
function fillShopWithUnits(raceName) {
    // Мапа назв рас на ключі в races
    // const raceMap = {
    //     "Орки": "orcs",
    //     "Ельфи": "elves",
    //     "Люди": "humans",
    //     "Жуки": "undead",
    //     "Демони": "demons"
    // };
    
    const raceKey = raceMap[raceName];
    
    if (!raceKey || !races[raceKey]) {
        console.error(`❌ Раса "${raceName}" не знайдена!`);
        return;
    }
    
    const units = races[raceKey];
    console.log(`📋 Завантажено ${units.length} юнітів для раси ${raceName}`);
    
    // Очищаємо контейнер
    if (!scrollWrapper) {
        console.error('❌ scrollWrapper не знайдений!');
        return;
    }
    
    scrollWrapper.innerHTML = '';
    
    // Створюємо карточку для кожного юніта
    units.forEach((unit, index) => {
        const modalItem = createUnitCard(unit, index);
        scrollWrapper.appendChild(modalItem);
    });
    
    console.log(`✅ Створено ${units.length} карточок юнітів`);
}

/**
 * Створює карточку юніта
 */
function createUnitCard(unit, index) {
    const modalItem = document.createElement('div');
    modalItem.classList.add('modalItem');
    modalItem.dataset.unitIndex = index;
    
    modalItem.innerHTML = `
        <div class="imgBoxModal">
            <img src="${unit.img}" alt="${unit.name}"/>
        </div>
        <div class="TEXTmodalBox">
            <div class="textBoxModalLeft">
                <div class="textModal">
                    <span class="modalName">${unit.name}</span>
                </div>
                <div class="textModal">Хід: 
                    <span class="modalStep">${unit.step}</span>
                </div>
                <div class="textModal">Дальн.: 
                    <span class="modalRange">${unit.range}</span>
                </div>
            </div>
            <div class="textBoxModalRight">
                <div class="textModal modalArmor">
                    <img src="../../img/map/infoTablo/armor/armor.jpg" />
                    <span>${unit.armor}</span>
                </div>
                <div class="textModal modalHells">
                    <img src="../../img/map/infoTablo/HP/hp.jpg"/>
                    <span>${unit.hp}</span>
                </div>
                <div class="textModal modalAtacks">
                    <img src="../../img/map/infoTablo/swords/swords.jpg" />
                    <span>${unit.attack}</span>
                </div>
            </div>
        </div>
        <div class="modalCoin">${unit.coin}</div>
    `;
    
    // Додаємо обробник кліку на карточку (для вибору юніта)
    modalItem.addEventListener('click', () => {
        selectUnitCard(modalItem);
    });
    
    return modalItem;
}

/**
 * Виділяє вибрану карточку юніта
 */
// function selectUnitCard(card) {
//     // Знімаємо виділення з усіх карточок
//     const allCards = document.querySelectorAll('.modalItem');
//     allCards.forEach(c => c.classList.remove('selected'));
    
//     // Виділяємо вибрану карточку
//     card.classList.add('selected');
    
//     const unitName = card.querySelector('.modalName').innerText;
//     console.log(`✅ Вибрано юніта: ${unitName}`);
// }

/**
 * Ініціалізація обробників магазину
 */
function initShopHandlers() {
    // Обробник кнопки відкриття магазину
    if (btnBuyCastle) {
        btnBuyCastle.addEventListener('click', () => {
            openShop();
        });
        console.log('✅ Кнопка відкриття магазину підключена');
    }
    
    // Обробник кнопки закриття магазину
    const modalBtnLineClose = document.querySelector('.modalBtnLineClose');
    if (modalBtnLineClose) {
        modalBtnLineClose.addEventListener('click', () => {
            closeShop();
        });
        console.log('✅ Кнопка закриття магазину підключена');
    }
    
    // За замовчуванням магазин закритий
    closeShop();
}

// Ініціалізуємо після завантаження DOM
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(initShopHandlers, 200);
    });
} else {
    setTimeout(initShopHandlers, 200);
}