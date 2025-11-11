// ============================================
// ЛОГІКА ЗМІНИ ХОДУ МІЖ ГРАВЦЯМИ
// ============================================

/**
 * Оновлює відображення даних поточного гравця на табло
 */
function updatePlayerDisplay() {
    const currentPlayer = players[currentPlayerIndex];
    
    if (!currentPlayer) {
        console.error('❌ Поточний гравець не знайдений!');
        return;
    }
    
    console.log(`\n🎮 Хід гравця ${currentPlayer.originalIndex + 1}`);
    console.log(`   Раса: ${currentPlayer.race}`);
    console.log(`   Золото: ${currentPlayer.gold}`);
    
    // Оновлюємо номер гравця
    if (flagTopNumberPlayer) {
        flagTopNumberPlayer.innerText = currentPlayer.originalIndex + 1;
    }
    
    // Оновлюємо колір прапора
    if (FlagColorPlayer) {
        FlagColorPlayer.style.backgroundColor = colorFlag[currentPlayerIndex];
    }
    
    // Оновлюємо кількість золота
    if (goldNumber) {
        goldNumber.innerText = currentPlayer.gold;
    }
    
    // Рахуємо скільки юнітів на полі у цього гравця
    const currentUnitsCount = unitsOnMap.filter(u => u.playerIndex === currentPlayerIndex).length;
    
    // Оновлюємо поточну кількість юнітів
    if (cauntNowUnits) {
        cauntNowUnits.innerText = currentUnitsCount;
    }
    
    console.log(`   Юнітів на полі: ${currentUnitsCount} / ${maxUnitsOnField}`);
}

/**
 * Переходить до наступного гравця
 */
/**
 * Переходить до наступного гравця
 */
function nextTurn() {
    console.log('🔄 Зміна ходу...');
    
    // ⬅️ ДОДАЙТЕ: Скидаємо прапорці руху та атаки для всіх юнітів попереднього гравця
    const previousPlayerIndex = currentPlayerIndex;
    unitsOnMap.forEach(unit => {
        if (unit.playerIndex === previousPlayerIndex) {
            unit.moved = false;
            unit.attacked = false;
        }
    });
    console.log(`🔄 Скинуто прапорці руху для юнітів гравця ${previousPlayerIndex + 1}`);
    
    // Переходимо до наступного гравця
    currentPlayerIndex++;
    
    // Якщо дійшли до кінця списку, повертаємося на початок
    if (currentPlayerIndex >= players.length) {
        currentPlayerIndex = 0;
        console.log('🔁 Новий раунд!');
    }
    
    // ⬅️ ДОДАЙТЕ: Очищаємо підсвічені клітинки для руху
    if (typeof clearMoveCells === 'function') {
        clearMoveCells();
    } else if (typeof window.clearMoveCells === 'function') {
        window.clearMoveCells();
    }
    
    // ⬅️ ДОДАЙТЕ: Очищаємо табло юніта
    if (typeof clearUnitTablo === 'function') {
        clearUnitTablo();
    } else if (typeof window.clearUnitTablo === 'function') {
        window.clearUnitTablo();
    }
    
    // Оновлюємо відображення
    updatePlayerDisplay();
    
    console.log(`✅ Хід передано гравцю ${players[currentPlayerIndex].originalIndex + 1}`);
}

/**
 * Ініціалізація обробника кнопки зміни ходу
 */
function initNextTurnButton() {
    // Використовуємо змінну з globals.js
    if (!btnNextTurn) {
        console.error('❌ Кнопка зміни ходу не знайдена!');
        return;
    }
    
    // Додаємо обробник кліку
    btnNextTurn.addEventListener('click', nextTurn);
    
    console.log('✅ Кнопка зміни ходу ініціалізована');
    
    // Відразу оновлюємо дані першого гравця
    updatePlayerDisplay();
}

// Ініціалізуємо після завантаження DOM і даних гри
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        // Невелика затримка щоб дані гри точно завантажились
        setTimeout(initNextTurnButton, 100);
    });
} else {
    setTimeout(initNextTurnButton, 100);
}