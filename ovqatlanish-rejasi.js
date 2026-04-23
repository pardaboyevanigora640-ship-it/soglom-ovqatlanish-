// Dastlabki ma'lumotlar
let mealPlan = {
    dushanba: {
        nonushta: [
            { name: "Tuxum va non", calories: 350, desc: "2 ta qaynatilgan tuxum, 1 non" }
        ],
        tushlik: [
            { name: "Osh", calories: 450, desc: "Qo'y go'shti bilan" }
        ],
        "kechki-ovqat": [
            { name: "Sabzavot salati", calories: 250, desc: "Pomidor, bodring, piyoz" }
        ],
        qoshimcha: [
            { name: "Olma", calories: 95, desc: "1 ta olma" },
            { name: "Yog'", calories: 150, desc: "1 stakan yogurt" }
        ]
    },
    seshanba: {
        nonushta: [
            { name: "Sutli choy va non", calories: 300, desc: "1 stakan sutli choy, 1 non" }
        ],
        tushlik: [
            { name: "Mastava", calories: 400, desc: "Guruch va sabzavotlar bilan" }
        ],
        "kechki-ovqat": [
            { name: "Tovuq go'shti", calories: 320, desc: "200 gramm grill tovuq" }
        ],
        qoshimcha: [
            { name: "Banan", calories: 105, desc: "1 ta banan" }
        ]
    },
    chorshanba: {
        nonushta: [],
        tushlik: [],
        "kechki-ovqat": [],
        qoshimcha: []
    },
    payshanba: {
        nonushta: [],
        tushlik: [],
        "kechki-ovqat": [],
        qoshimcha: []
    },
    juma: {
        nonushta: [],
        tushlik: [],
        "kechki-ovqat": [],
        qoshimcha: []
    },
    shanba: {
        nonushta: [],
        tushlik: [],
        "kechki-ovqat": [],
        qoshimcha: []
    },
    yakshanba: {
        nonushta: [],
        tushlik: [],
        "kechki-ovqat": [],
        qoshimcha: []
    }
};

// Joriy kun
let currentDay = 'dushanba';

// DOM elementlari
const dayButtons = document.querySelectorAll('.day-btn');
const addMealForm = document.getElementById('add-meal-form');
const mealTimeContainers = {
    nonushta: document.getElementById('nonushta-meals'),
    tushlik: document.getElementById('tushlik-meals'),
    'kechki-ovqat': document.getElementById('kechki-ovqat-meals'),
    qoshimcha: document.getElementById('qoshimcha-meals')
};

// Kun tanlash
dayButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Faol tugmani yangilash
        dayButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        
        // Joriy kuni yangilash
        currentDay = this.getAttribute('data-day');
        
        // Ovqatlarni ko'rsatish
        displayMealsForDay(currentDay);
        
        // Kaloriya hisobini yangilash
        updateNutritionSummary();
    });
});

// Ovqat qo'shish formasi
addMealForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Forma ma'lumotlarini olish
    const mealName = document.getElementById('meal-name').value;
    const mealTime = document.getElementById('meal-time').value;
    const mealCalories = parseInt(document.getElementById('meal-calories').value);
    const mealDesc = document.getElementById('meal-desc').value;
    const mealDay = document.getElementById('meal-day').value;
    
    // Yangi ovqat obyekti
    const newMeal = {
        name: mealName,
        calories: mealCalories,
        desc: mealDesc
    };
    
    // Ovqatlanish rejasiga qo'shish
    if (!mealPlan[mealDay][mealTime]) {
        mealPlan[mealDay][mealTime] = [];
    }
    
    mealPlan[mealDay][mealTime].push(newMeal);
    
    // Agar joriy kun tanlangan bo'lsa, ovqatlarni yangilash
    if (mealDay === currentDay) {
        displayMealsForDay(currentDay);
        updateNutritionSummary();
    }
    
    // Formani tozalash
    addMealForm.reset();
    
    // Qisqa xabar
    alert(`${mealName} ${mealDay} kuni ${mealTime} uchun qo'shildi!`);
});

// Ovqatlarni ko'rsatish funksiyasi
function displayMealsForDay(day) {
    // Har bir ovqat vaqti uchun
    for (const mealTime in mealTimeContainers) {
        const container = mealTimeContainers[mealTime];
        const meals = mealPlan[day][mealTime];
        
        // Konteynerni tozalash
        container.innerHTML = '';
        
        // Agar ovqat bo'lsa, ko'rsatish
        if (meals && meals.length > 0) {
            meals.forEach((meal, index) => {
                const mealElement = document.createElement('div');
                mealElement.className = 'meal-item';
                mealElement.innerHTML = `
                    <h4>${meal.name}</h4>
                    <div class="meal-calories">${meal.calories} kkal</div>
                    <p>${meal.desc}</p>
                    <button class="btn btn-delete" data-day="${day}" data-mealtime="${mealTime}" data-index="${index}">O'chirish</button>
                `;
                container.appendChild(mealElement);
            });
        } else {
            // Agar ovqat bo'lmasa, bo'sh xabar
            const emptyElement = document.createElement('div');
            emptyElement.className = 'empty-meal';
            emptyElement.textContent = 'Hozircha ovqat qo\'shilmagan';
            container.appendChild(emptyElement);
        }
    }
    
    // O'chirish tugmalariga hodisa qo'shish
    document.querySelectorAll('.btn-delete').forEach(button => {
        button.addEventListener('click', function() {
            const day = this.getAttribute('data-day');
            const mealTime = this.getAttribute('data-mealtime');
            const index = parseInt(this.getAttribute('data-index'));
            
            // Ovqatni o'chirish
            mealPlan[day][mealTime].splice(index, 1);
            
            // Ko'rinishni yangilash
            displayMealsForDay(currentDay);
            updateNutritionSummary();
        });
    });
}

// Kaloriya hisobini yangilash
function updateNutritionSummary() {
    let totalCalories = 0;
    let breakfastCalories = 0;
    let lunchCalories = 0;
    let dinnerCalories = 0;
    
    // Nonushta kaloriyalari
    if (mealPlan[currentDay].nonushta) {
        mealPlan[currentDay].nonushta.forEach(meal => {
            breakfastCalories += meal.calories;
        });
    }
    
    // Tushlik kaloriyalari
    if (mealPlan[currentDay].tushlik) {
        mealPlan[currentDay].tushlik.forEach(meal => {
            lunchCalories += meal.calories;
        });
    }
    
    // Kechki ovqat kaloriyalari
    if (mealPlan[currentDay]["kechki-ovqat"]) {
        mealPlan[currentDay]["kechki-ovqat"].forEach(meal => {
            dinnerCalories += meal.calories;
        });
    }
    
    // Qo'shimcha ovqat kaloriyalari
    if (mealPlan[currentDay].qoshimcha) {
        mealPlan[currentDay].qoshimcha.forEach(meal => {
            totalCalories += meal.calories;
        });
    }
    
    // Jami kaloriya
    totalCalories += breakfastCalories + lunchCalories + dinnerCalories;
    
    // Ko'rsatish
    document.getElementById('total-calories').textContent = totalCalories;
    document.getElementById('breakfast-calories').textContent = breakfastCalories;
    document.getElementById('lunch-calories').textContent = lunchCalories;
    document.getElementById('dinner-calories').textContent = dinnerCalories;
}

// Dastlabki yuklash
document.addEventListener('DOMContentLoaded', function() {
    displayMealsForDay(currentDay);
    updateNutritionSummary();
    
    // Hafta kunini o'zbek tilida ko'rsatish
    const daysOfWeek = {
        dushanba: "Dushanba",
        seshanba: "Seshanba",
        chorshanba: "Chorshanba",
        payshanba: "Payshanba",
        juma: "Juma",
        shanba: "Shanba",
        yakshanba: "Yakshanba"
    };
    
    // Tugma matnlarini o'zbek tiliga o'zgartirish
    dayButtons.forEach(button => {
        const dayKey = button.getAttribute('data-day');
        button.textContent = daysOfWeek[dayKey];
    });
    
    // Formadagi kun tanlovini o'zbek tiliga o'zgartirish
    const daySelect = document.getElementById('meal-day');
    const options = daySelect.querySelectorAll('option');
    options.forEach(option => {
        const dayKey = option.value;
        option.textContent = daysOfWeek[dayKey];
    });
});