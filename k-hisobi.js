// Oddiy Kaloriya Hisobi Dasturi

// Ovqatlar ma'lumotlari bazasi (ovqat turi, kaloriya)
const FOOD_DATABASE = {
    'osh': { name: 'Osh (Palov)', calories: 450, unit: 'porsiya' },
    'sho\'rva': { name: 'Sho\'rva', calories: 300, unit: 'porsiya' },
    'manti': { name: 'Manti', calories: 350, unit: 'porsiya' },
    'somsa': { name: 'Somsa', calories: 250, unit: 'dona' },
    'shashlik': { name: 'Shashlik', calories: 200, unit: 'dona' },
    'kabob': { name: 'Kabob', calories: 180, unit: 'dona' },
    'non': { name: 'Non', calories: 250, unit: 'dona' },
    'tuxum': { name: 'Tuxum', calories: 90, unit: 'dona' },
    'salat': { name: 'Sabzavot salati', calories: 50, unit: 'porsiya' },
    'shirinlik': { name: 'Shirinlik', calories: 400, unit: 'porsiya' },
    'meva': { name: 'Meva', calories: 100, unit: 'porsiya' },
    'suv': { name: 'Ichimlik', calories: 50, unit: 'stakan' }
};

// Ovqatlanish vaqtlari
const MEAL_TIMES = {
    'breakfast': 'Nonushta',
    'lunch': 'Tushlik',
    'dinner': 'Kechki ovqat',
    'snack': 'Qo\'shimcha ovqat'
};

// Global o'zgaruvchilar
let dailyMeals = [];
let dailyGoal = 2000;

// DOM elementlari
let foodTypeSelect, portionSizeInput, portionMinusBtn, portionPlusBtn;
let mealTimeSelect, customFoodInput, addMealBtn, clearTodayBtn;
let dailyTotalElement, mealCountElement, remainingCaloriesElement;
let progressBar, progressTextElement, editGoalBtn, saveGoalBtn;
let cancelGoalBtn, goalDisplay, goalEdit, newGoalInput;
let mealsContainer;

// Dastur ishga tushganda
document.addEventListener('DOMContentLoaded', function() {
    // Elementlarni tanlab olish
    initializeElements();
    
    // Ma'lumotlarni yuklash
    loadData();
    
    // Tugmalarga hodisalar qo'shish
    setupEventListeners();
    
    // Ovqat katalogiga hodisalar qo'shish
    setupFoodCatalog();
    
    // Ko'rsatmalarni yangilash
    updateDisplay();
});

// Elementlarni tanlab olish
function initializeElements() {
    foodTypeSelect = document.getElementById('food-type');
    portionSizeInput = document.getElementById('portion-size');
    portionMinusBtn = document.getElementById('portion-minus');
    portionPlusBtn = document.getElementById('portion-plus');
    mealTimeSelect = document.getElementById('meal-time');
    customFoodInput = document.getElementById('custom-food-name');
    addMealBtn = document.getElementById('add-meal-btn');
    clearTodayBtn = document.getElementById('clear-today-btn');
    
    dailyTotalElement = document.getElementById('daily-total');
    mealCountElement = document.getElementById('meal-count');
    remainingCaloriesElement = document.getElementById('remaining-calories');
    
    progressBar = document.getElementById('progress-bar');
    progressTextElement = document.getElementById('progress-text');
    editGoalBtn = document.getElementById('edit-goal-btn');
    saveGoalBtn = document.getElementById('save-goal-btn');
    cancelGoalBtn = document.getElementById('cancel-goal-btn');
    goalDisplay = document.getElementById('goal-display');
    goalEdit = document.getElementById('goal-edit');
    newGoalInput = document.getElementById('new-goal');
    
    mealsContainer = document.getElementById('meals-container');
}

// Ma'lumotlarni yuklash
function loadData() {
    // LocalStorage'dan ma'lumotlarni olish
    const savedMeals = localStorage.getItem('dailyMeals');
    const savedGoal = localStorage.getItem('dailyGoal');
    
    // Agar ma'lumotlar mavjud bo'lsa, ularni yuklash
    if (savedMeals) {
        dailyMeals = JSON.parse(savedMeals);
    }
    
    if (savedGoal) {
        dailyGoal = parseInt(savedGoal);
    }
    
    // Kun yangilanganligini tekshirish
    checkNewDay();
}

// Tugmalarga hodisalar qo'shish
function setupEventListeners() {
    addMealBtn.addEventListener('click', addMeal);
    clearTodayBtn.addEventListener('click', clearTodayMeals);
    
    portionMinusBtn.addEventListener('click', function() {
        adjustPortion(-0.5);
    });
    
    portionPlusBtn.addEventListener('click', function() {
        adjustPortion(0.5);
    });
    
    editGoalBtn.addEventListener('click', function() {
        goalDisplay.style.display = 'none';
        goalEdit.style.display = 'flex';
        newGoalInput.value = dailyGoal;
        newGoalInput.focus();
    });
    
    saveGoalBtn.addEventListener('click', saveGoal);
    cancelGoalBtn.addEventListener('click', cancelGoalEdit);
    
    // Enter tugmasi bilan ovqat qo'shish
    customFoodInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addMeal();
        }
    });
    
    // Ovqat turi o'zgarganida birlikni yangilash
    foodTypeSelect.addEventListener('change', updatePortionUnit);
}

// Ovqat katalogiga hodisalar qo'shish
function setupFoodCatalog() {
    const foodItems = document.querySelectorAll('.food-item');
    
    foodItems.forEach(item => {
        item.addEventListener('click', function() {
            const foodType = this.getAttribute('data-food');
            const calories = parseInt(this.getAttribute('data-calories'));
            
            // Tanlangan ovqatni formaga qo'shish
            foodTypeSelect.value = foodType;
            
            // Kaloriyani ko'rsatish (faqat ma'lumot uchun)
            showMessage(`${FOOD_DATABASE[foodType].name} tanlandi: ~${calories} kaloriya`);
            
            // Birlikni yangilash
            updatePortionUnit();
        });
    });
}

// Ovqat qo'shish
function addMeal() {
    const foodType = foodTypeSelect.value;
    const portionSize = parseFloat(portionSizeInput.value);
    const mealTime = mealTimeSelect.value;
    const customName = customFoodInput.value.trim();
    
    // Ma'lumotlarni tekshirish
    if (!foodType && !customName) {
        showAlert('Iltimos, ovqat turini tanlang yoki nomini kiriting');
        return;
    }
    
    if (isNaN(portionSize) || portionSize <= 0) {
        showAlert('Iltimos, to\'g\'ri porsiya hajmini kiriting');
        return;
    }
    
    // Ovqat nomi va kaloriyasini aniqlash
    let foodName, calories;
    
    if (foodType) {
        const foodData = FOOD_DATABASE[foodType];
        foodName = foodData.name;
        calories = Math.round(foodData.calories * portionSize);
    } else {
        // Foydalanuvchi o'zi nom kiritgan
        foodName = customName;
        
        // O'rtacha kaloriya taxmin qilish
        if (customName.toLowerCase().includes('osh') || customName.toLowerCase().includes('palov')) {
            calories = Math.round(450 * portionSize);
        } else if (customName.toLowerCase().includes('sho\'rva')) {
            calories = Math.round(300 * portionSize);
        } else if (customName.toLowerCase().includes('manti')) {
            calories = Math.round(350 * portionSize);
        } else if (customName.toLowerCase().includes('somsa')) {
            calories = Math.round(250 * portionSize);
        } else if (customName.toLowerCase().includes('shashlik')) {
            calories = Math.round(200 * portionSize);
        } else if (customName.toLowerCase().includes('non')) {
            calories = Math.round(250 * portionSize);
        } else if (customName.toLowerCase().includes('tuxum')) {
            calories = Math.round(90 * portionSize);
        } else if (customName.toLowerCase().includes('salat')) {
            calories = Math.round(50 * portionSize);
        } else {
            // Noma'lum ovqat uchun standart qiymat
            calories = Math.round(300 * portionSize);
        }
    }
    
    // Yangi ovqat yaratish
    const newMeal = {
        id: Date.now(),
        name: foodName,
        calories: calories,
        portion: portionSize,
        time: mealTime,
        timeText: MEAL_TIMES[mealTime],
        timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
        date: getCurrentDate()
    };
    
    // Ovqatlar ro'yxatiga qo'shish
    dailyMeals.push(newMeal);
    
    // Ma'lumotlarni saqlash
    saveData();
    
    // Ko'rsatmalarni yangilash
    updateDisplay();
    
    // Formani tozalash
    resetForm();
    
    // Xabarnoma ko'rsatish
    showMessage(`${foodName} qo'shildi: ${calories} kaloriya`);
}

// Porsiya hajmini o'zgartirish
function adjustPortion(amount) {
    let currentValue = parseFloat(portionSizeInput.value);
    let newValue = currentValue + amount;
    
    // Cheklovlar
    if (newValue < 0.5) newValue = 0.5;
    if (newValue > 5) newValue = 5;
    
    portionSizeInput.value = newValue;
}

// Porsiya birligini yangilash
function updatePortionUnit() {
    const foodType = foodTypeSelect.value;
    const portionUnitElement = document.getElementById('portion-unit');
    
    if (foodType && FOOD_DATABASE[foodType]) {
        portionUnitElement.textContent = FOOD_DATABASE[foodType].unit;
    } else {
        portionUnitElement.textContent = 'porsiya';
    }
}

// Kunlik maqsadni saqlash
function saveGoal() {
    const newGoal = parseInt(newGoalInput.value);
    
    if (isNaN(newGoal) || newGoal < 500 || newGoal > 5000) {
        showAlert('Iltimos, 500 dan 5000 gacha bo\'lgan qiymat kiriting');
        return;
    }
    
    dailyGoal = newGoal;
    
    // Ma'lumotlarni saqlash
    localStorage.setItem('dailyGoal', dailyGoal);
    
    // Ko'rsatmalarni yangilash
    updateDisplay();
    
    // Tahrirlash rejimidan chiqish
    goalEdit.style.display = 'none';
    goalDisplay.style.display = 'block';
    
    showMessage('Kunlik maqsad yangilandi');
}

// Maqsad tahrirlashni bekor qilish
function cancelGoalEdit() {
    goalEdit.style.display = 'none';
    goalDisplay.style.display = 'block';
}

// Bugungi ovqatlarni tozalash
function clearTodayMeals() {
    if (dailyMeals.length === 0) {
        showAlert('Hozircha hech qanday ovqat kiritilmagan');
        return;
    }
    
    if (confirm('Bugungi barcha ovqatlarni o\'chirishni istaysizmi?')) {
        dailyMeals = [];
        saveData();
        updateDisplay();
        showMessage('Bugungi ovqatlar tozalandi');
    }
}

// Ko'rsatmalarni yangilash
function updateDisplay() {
    // Jami kaloriyalarni hisoblash
    const totalCalories = dailyMeals.reduce((sum, meal) => sum + meal.calories, 0);
    const remainingCalories = Math.max(0, dailyGoal - totalCalories);
    
    // Qiymatlarni ko'rsatish
    dailyTotalElement.textContent = `${totalCalories} kal`;
    mealCountElement.textContent = dailyMeals.length;
    remainingCaloriesElement.textContent = `${remainingCalories} kal`;
    
    // Progress barni yangilash
    updateProgressBar(totalCalories);
    
    // Ovqatlar ro'yxatini yangilash
    updateMealsList();
}

// Progress barni yangilash
function updateProgressBar(totalCalories) {
    const progressPercentage = Math.min(Math.round((totalCalories / dailyGoal) * 100), 100);
    
    progressBar.style.width = `${progressPercentage}%`;
    progressTextElement.textContent = `${progressPercentage}%`;
    
    // Rangni o'zgartirish
    if (progressPercentage < 50) {
        progressBar.style.backgroundColor = '#4CAF50'; // Yashil
    } else if (progressPercentage < 80) {
        progressBar.style.backgroundColor = '#FFC107'; // Sariq
    } else if (progressPercentage < 100) {
        progressBar.style.backgroundColor = '#FF9800'; // To'q sariq
    } else {
        progressBar.style.backgroundColor = '#F44336'; // Qizil
    }
}

// Ovqatlar ro'yxatini yangilash
function updateMealsList() {
    if (dailyMeals.length === 0) {
        mealsContainer.innerHTML = '<p class="empty-message">Hali ovqat qo\'shilmagan</p>';
        return;
    }
    
    // Ovqatlarni teskari tartibda ko'rsatish (eng yangisi birinchi)
    const reversedMeals = [...dailyMeals].reverse();
    
    let mealsHTML = '';
    
    reversedMeals.forEach(meal => {
        mealsHTML += `
            <div class="meal-item">
                <div class="meal-info">
                    <div class="meal-name">${meal.name}</div>
                    <div class="meal-details">
                        <span>${meal.timeText}</span>
                        <span>${meal.timestamp}</span>
                        <span>${meal.portion} porsiya</span>
                    </div>
                </div>
                <div class="meal-calories">${meal.calories} kal</div>
                <button class="delete-meal" onclick="deleteMeal(${meal.id})">×</button>
            </div>
        `;
    });
    
    mealsContainer.innerHTML = mealsHTML;
}

// Ovqatni o'chirish
window.deleteMeal = function(mealId) {
    const mealIndex = dailyMeals.findIndex(meal => meal.id === mealId);
    
    if (mealIndex !== -1) {
        if (confirm('Ushbu ovqatni rostdan ham o\'chirishni istaysizmi?')) {
            dailyMeals.splice(mealIndex, 1);
            saveData();
            updateDisplay();
            showMessage('Ovqat o\'chirildi');
        }
    }
};

// Formani tozalash
function resetForm() {
    foodTypeSelect.value = '';
    portionSizeInput.value = '1';
    customFoodInput.value = '';
    updatePortionUnit();
    foodTypeSelect.focus();
}

// Ma'lumotlarni saqlash
function saveData() {
    localStorage.setItem('dailyMeals', JSON.stringify(dailyMeals));
    localStorage.setItem('dailyGoal', dailyGoal);
    localStorage.setItem('lastSavedDate', getCurrentDate());
}

// Kun yangilanganligini tekshirish
function checkNewDay() {
    const lastSavedDate = localStorage.getItem('lastSavedDate');
    const currentDate = getCurrentDate();
    
    if (lastSavedDate !== currentDate) {
        // Yangi kun - eski ma'lumotlarni tozalash
        dailyMeals = [];
        saveData();
    }
}

// Sanani olish
function getCurrentDate() {
    const now = new Date();
    const day = now.getDate().toString().padStart(2, '0');
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const year = now.getFullYear();
    return `${day}.${month}.${year}`;
}

// Xabarnoma ko'rsatish
function showMessage(message) {
    // Oddiy alert o'rniga chiroyli xabarnoma yaratish mumkin
    alert(message);
}

// Ogohlantirish ko'rsatish
function showAlert(message) {
    alert(message);
}

// Yangi kunni boshlash (debug uchun)
window.startNewDay = function() {
    if (confirm('Yangi kunga o\'tishni istaysizmi? Bugungi ovqatlar tozalanadi.')) {
        dailyMeals = [];
        saveData();
        updateDisplay();
        showMessage('Yangi kun boshlandi');
    }
};