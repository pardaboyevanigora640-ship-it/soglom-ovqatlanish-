// Dastur logikasi
document.addEventListener('DOMContentLoaded', function() {
    const recipesContainer = document.getElementById('recipes-container');
    const searchInput = document.getElementById('search');
    const categoryFilter = document.getElementById('category');
    const sortSelect = document.getElementById('sort');
    const calorieSlider = document.getElementById('calorie-slider');
    const calorieDisplay = document.getElementById('calorie-display');
    const recipeModal = document.getElementById('recipeModal');
    const closeModal = document.getElementById('closeModal');
    const modalContent = document.getElementById('modal-content');
    
    const totalRecipes = document.getElementById('total-recipes');
    const avgCalories = document.getElementById('avg-calories');
    const avgTime = document.getElementById('avg-time');
    const lowCalRecipes = document.getElementById('low-cal-recipes');
    
    // Statistikani yangilash
    function updateStats() {
        totalRecipes.textContent = recipes.length;
        
        const totalCalories = recipes.reduce((sum, recipe) => sum + recipe.calories, 0);
        const averageCalories = Math.round(totalCalories / recipes.length);
        avgCalories.textContent = averageCalories;
        
        const totalTime = recipes.reduce((sum, recipe) => sum + recipe.time, 0);
        const averageTime = Math.round(totalTime / recipes.length);
        avgTime.textContent = averageTime;
        
        const lowCal = recipes.filter(recipe => recipe.calories < 200).length;
        lowCalRecipes.textContent = lowCal;
    }
    
    // Kaloriya ko'rsatkichini yangilash
    function updateCalorieDisplay() {
        calorieDisplay.textContent = calorieSlider.value;
    }
    
    // Retsept kartalarini yaratish
    function renderRecipes(recipesToRender) {
        recipesContainer.innerHTML = '';
        
        if (recipesToRender.length === 0) {
            recipesContainer.innerHTML = '<div class="no-results"><i class="fas fa-search"></i><h3>Hech qanday dieta retsepti topilmadi</h3><p>Kaloriya chegarasini oshiring yoki boshqa filterlarni sinab ko\'ring</p></div>';
            return;
        }
        
        recipesToRender.forEach(recipe => {
            const recipeCard = document.createElement('div');
            recipeCard.className = 'recipe-card';
            
            // Kaloriya indikatori uchun foiz hisoblash (maksimum 800 kaloriyaga nisbatan)
            const caloriePercentage = (recipe.calories / 800) * 100;
            
            recipeCard.innerHTML = `
                <div class="diet-badge">${recipe.dietType}</div>
                <img src="${recipe.image}" alt="${recipe.name}" class="recipe-image" onerror="this.src='images/default-food.jpg'">
                <div class="recipe-content">
                    <div class="recipe-header">
                        <h3 class="recipe-title">${recipe.name}</h3>
                    </div>
                    <span class="recipe-category">${getCategoryName(recipe.category)}</span>
                    <div class="recipe-details">
                        <div><i class="far fa-clock"></i> ${recipe.time} daqiqa</div>
                        <div><i class="fas fa-signal"></i> ${recipe.difficulty}</div>
                        <div><i class="fas fa-fire"></i> ${recipe.calories} kcal</div>
                    </div>
                    <div class="calorie-indicator">
                        <small>Kam</small>
                        <div class="calorie-bar">
                            <div class="calorie-fill" style="width: ${caloriePercentage}%"></div>
                        </div>
                        <small>Ko'p</small>
                    </div>
                    <p class="recipe-description">${recipe.description}</p>
                    <a href="#" class="view-recipe" data-id="${recipe.id}">Retseptni ko'rish</a>
                </div>
            `;
            
            recipesContainer.appendChild(recipeCard);
        });
        
        // Retseptni ko'rish tugmalariga hodisa qo'shish
        document.querySelectorAll('.view-recipe').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const recipeId = parseInt(this.getAttribute('data-id'));
                showRecipeModal(recipeId);
            });
        });
    }
    
    // Toifa nomini olish
    function getCategoryName(category) {
        const categories = {
            'salat': 'Salat',
            'ichimlik': 'Ichimlik',
            'nonushta': 'Nonushta',
            'asosiy': 'Asosiy taom',
            'shirinlik': 'Shirinlik'
        };
        return categories[category] || category;
    }
    
    // Retsept modalini ko'rsatish
    function showRecipeModal(recipeId) {
        const recipe = recipes.find(r => r.id === recipeId);
        if (!recipe) return;
        
        modalContent.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.name}" class="modal-image" onerror="this.src='images/default-food.jpg'">
            <h2>${recipe.name}</h2>
            <div style="display: flex; gap: 20px; margin-bottom: 15px;">
                <span class="recipe-category">${getCategoryName(recipe.category)}</span>
                <span style="background-color: #38a169; color: white; padding: 5px 12px; border-radius: 20px; font-size: 0.85rem; font-weight: 600;">${recipe.dietType}</span>
            </div>
            <p><strong>Pishirish vaqti:</strong> ${recipe.time} daqiqa</p>
            <p><strong>Murakkablik:</strong> ${recipe.difficulty}</p>
            <p>${recipe.description}</p>
            
            <div class="nutrition-facts">
                <div class="nutrition-item">
                    <div class="nutrition-value">${recipe.calories}</div>
                    <div class="nutrition-label">Kaloriya (kcal)</div>
                </div>
                <div class="nutrition-item">
                    <div class="nutrition-value">${recipe.protein}g</div>
                    <div class="nutrition-label">Protein</div>
                </div>
                <div class="nutrition-item">
                    <div class="nutrition-value">${recipe.carbs}g</div>
                    <div class="nutrition-label">Uglevodlar</div>
                </div>
                <div class="nutrition-item">
                    <div class="nutrition-value">${recipe.fats}g</div>
                    <div class="nutrition-label">Yog'lar</div>
                </div>
            </div>
            
            <div class="tip-box">
                <strong><i class="fas fa-lightbulb"></i> Maslahat:</strong> ${recipe.tips}
            </div>
            
            <h3><i class="fas fa-shopping-basket"></i> Mahsulotlar</h3>
            <ul style="margin-bottom: 20px;">
                ${recipe.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
            </ul>
            
            <h3><i class="fas fa-list-ol"></i> Tayyorlash tartibi</h3>
            <ol>
                ${recipe.instructions.map(step => `<li>${step}</li>`).join('')}
            </ol>
        `;
        
        recipeModal.style.display = 'block';
    }
    
    // Modalni yopish
    closeModal.addEventListener('click', function() {
        recipeModal.style.display = 'none';
    });
    
    // Tashqi joyni bosganda modali yopish
    window.addEventListener('click', function(e) {
        if (e.target === recipeModal) {
            recipeModal.style.display = 'none';
        }
    });
    
    // Filtr va saralash funksiyasi
    function filterAndSortRecipes() {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedCategory = categoryFilter.value;
        const sortBy = sortSelect.value;
        const maxCalories = parseInt(calorieSlider.value);
        
        let filteredRecipes = recipes.filter(recipe => {
            const matchesSearch = recipe.name.toLowerCase().includes(searchTerm) || 
                                  recipe.description.toLowerCase().includes(searchTerm);
            const matchesCategory = selectedCategory === 'all' || recipe.category === selectedCategory;
            const matchesCalories = recipe.calories <= maxCalories;
            
            return matchesSearch && matchesCategory && matchesCalories;
        });
        
        // Saralash
        if (sortBy === 'calorie-low') {
            filteredRecipes.sort((a, b) => a.calories - b.calories);
        } else if (sortBy === 'calorie-high') {
            filteredRecipes.sort((a, b) => b.calories - a.calories);
        } else if (sortBy === 'time') {
            filteredRecipes.sort((a, b) => a.time - b.time);
        } else if (sortBy === 'name') {
            filteredRecipes.sort((a, b) => a.name.localeCompare(b.name));
        }
        
        renderRecipes(filteredRecipes);
    }
    
    // Filtr va saralash hodisalari
    searchInput.addEventListener('input', filterAndSortRecipes);
    categoryFilter.addEventListener('change', filterAndSortRecipes);
    sortSelect.addEventListener('change', filterAndSortRecipes);
    calorieSlider.addEventListener('input', function() {
        updateCalorieDisplay();
        filterAndSortRecipes();
    });
    
    // Dasturni boshlash
    updateStats();
    updateCalorieDisplay();
    renderRecipes(recipes);
});