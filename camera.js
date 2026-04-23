// Ovqat turlari ma'lumotlari (simulyatsiya)
const foodTypes = [
    {
        name: "Olma",
        emoji: "🍎",
        description: "Yashil yoki qizil olma, vitaminlarga boy",
        calories: 52,
        protein: 0.3,
        carbs: 14,
        fat: 0.2,
        fiber: 2.4,
        recommendations: [
            "Kundalik 1-2 ta olma iste'mol qilish sog'liq uchun foydali",
            "Pishirishdan ko'ra xom iste'mol qilish yaxshi",
            "Terisi bilan birga eyish tolali moddalarni olish uchun afzal"
        ]
    },
    {
        name: "Banan",
        emoji: "🍌",
        description: "Pishgan banan, kaliy manbai",
        calories: 89,
        protein: 1.1,
        carbs: 23,
        fat: 0.3,
        fiber: 2.6,
        recommendations: [
            "Sportdan oldin energiya manbai sifatida foydali",
            "Pishgan bananlar shirinroq va oson hazm bo'ladi",
            "Kundalik 1 ta banan yurak sog'lig'ini yaxshilaydi"
        ]
    },
    {
        name: "Non",
        emoji: "🍞",
        description: "Bug'doy noni, asosiy oziq-ovqat",
        calories: 265,
        protein: 9,
        carbs: 49,
        fat: 3.2,
        fiber: 2.7,
        recommendations: [
            "To'liq donli non afzalroq",
            "Nonni pishloq yoki yog' bilan birga iste'mol qilmang",
            "Kundalik 2-3 bo'lak non yetarli"
        ]
    },
    {
        name: "Tuxum",
        emoji: "🥚",
        description: "Qaynatilgan tuxum, yuqori sifatli protein manbai",
        calories: 155,
        protein: 13,
        carbs: 1.1,
        fat: 11,
        fiber: 0,
        recommendations: [
            "Kundalik 1-2 tuxum iste'mol qilish tavsiya etiladi",
            "Qaynatilgan tuxum qovurilganidan sog'lomroq",
            "Sariq qismida ko'p vitaminlar bor"
        ]
    },
    {
        name: "Salat",
        emoji: "🥗",
        description: "Yashil salat, kam kaloriyali",
        calories: 15,
        protein: 1.4,
        carbs: 2.9,
        fat: 0.2,
        fiber: 1.3,
        recommendations: [
            "Har kuni salat iste'mol qilish sog'liq uchun juda yaxshi",
            "Zaytun moyi bilan aralashtirib iste'mol qiling",
            "Turli rangli sabzavotlar qo'shing"
        ]
    },
    {
        name: "Pizza",
        emoji: "🍕",
        description: "Pitsa, tez ovqat",
        calories: 266,
        protein: 11,
        carbs: 33,
        fat: 10,
        fiber: 2.3,
        recommendations: [
            "Kasalikdan kam iste'mol qilish tavsiya etiladi",
            "Ko'p sabzavotli pitsalar afzalroq",
            "Kundalik ovqat sifatida tavsiya etilmaydi"
        ]
    },
    {
        name: "Baliq",
        emoji: "🐟",
        description: "Qovurilgan yoki pishirilgan baliq",
        calories: 206,
        protein: 22,
        carbs: 0,
        fat: 13,
        fiber: 0,
        recommendations: [
            "Haftada kamida 2 marta baliq iste'mol qilish",
            "Qovurishdan ko'ra pishirish yoki grilda pishirish afzal",
            "Omega-3 yog' asidilari uchun somon balig'i yaxshi"
        ]
    }
];

// DOM elementlari
const uploadBox = document.getElementById('uploadBox');
const fileInput = document.getElementById('fileInput');
const previewContainer = document.getElementById('previewContainer');
const imagePreview = document.getElementById('imagePreview');
const loading = document.getElementById('loading');
const resultBox = document.getElementById('resultBox');
const errorMessage = document.getElementById('errorMessage');
const cameraBtn = document.getElementById('cameraBtn');

// Natija elementlari
const foodEmoji = document.getElementById('foodEmoji');
const foodName = document.getElementById('foodName');
const foodDescription = document.getElementById('foodDescription');
const caloriesValue = document.getElementById('caloriesValue');
const proteinValue = document.getElementById('proteinValue');
const carbsValue = document.getElementById('carbsValue');
const fatValue = document.getElementById('fatValue');
const fiberValue = document.getElementById('fiberValue');
const recommendations = document.getElementById('recommendations');
const errorText = document.getElementById('errorText');

// Fayl yuklash
fileInput.addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (file) {
        handleImageFile(file);
    }
});

// Drag and drop funksiyalari
uploadBox.addEventListener('dragover', function(e) {
    e.preventDefault();
    uploadBox.classList.add('drag-over');
});

uploadBox.addEventListener('dragleave', function() {
    uploadBox.classList.remove('drag-over');
});

uploadBox.addEventListener('drop', function(e) {
    e.preventDefault();
    uploadBox.classList.remove('drag-over');
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
        handleImageFile(file);
    } else {
        showError("Faqat rasm fayllarini yuklash mumkin (JPG, PNG, GIF)");
    }
});

// Kameradan suratga olish
cameraBtn.addEventListener('click', function() {
    fileInput.setAttribute('capture', 'environment');
    fileInput.click();
});

// Rasm faylini qayta ishlash
function handleImageFile(file) {
    if (!file.type.match('image.*')) {
        showError("Faqat rasm fayllarini yuklash mumkin");
        return;
    }
    
    // Rasmni ko'rsatish
    const reader = new FileReader();
    reader.onload = function(e) {
        imagePreview.src = e.target.result;
        previewContainer.style.display = 'block';
        
        // AI tahlil qilishni boshlash
        analyzeImageWithAI();
    };
    reader.readAsDataURL(file);
}

// AI orqali rasmni tahlil qilish (simulyatsiya)
function analyzeImageWithAI() {
    // Yuklashni ko'rsatish
    showLoading(true);
    
    // Natijalar yashirish
    resultBox.style.opacity = '0.5';
    
    // Simulyatsiya: 2 soniya kutish va tasodifiy natija
    setTimeout(() => {
        // Tasodifiy ovqat turini tanlash
        const randomFood = foodTypes[Math.floor(Math.random() * foodTypes.length)];
        
        // Natijalarni ko'rsatish
        displayResults(randomFood);
        
        // Yuklashni yashirish
        showLoading(false);
        
        // Natijalarni to'liq ko'rsatish
        resultBox.style.opacity = '1';
    }, 2000);
}

// Natijalarni ekranga chiqarish
function displayResults(food) {
    // Ovqat ma'lumotlarini ko'rsatish
    foodEmoji.textContent = food.emoji;
    foodName.textContent = food.name;
    foodDescription.textContent = food.description;
    
    // Kaloriya va ozuqa tarkibi
    caloriesValue.textContent = food.calories;
    proteinValue.textContent = food.protein + "g";
    carbsValue.textContent = food.carbs + "g";
    fatValue.textContent = food.fat + "g";
    fiberValue.textContent = food.fiber + "g";
    
    // Tavsiyalar
    recommendations.innerHTML = '';
    food.recommendations.forEach(rec => {
        const li = document.createElement('li');
        const span = document.createElement('span');
        span.className = 'check-icon';
        span.textContent = '✓';
        li.appendChild(span);
        li.appendChild(document.createTextNode(' ' + rec));
        recommendations.appendChild(li);
    });
    
    // Natijalar blokini animatsiya qilish
    const detectedFood = document.getElementById('detectedFood');
    detectedFood.style.animation = 'none';
    setTimeout(() => {
        detectedFood.style.animation = 'fadeIn 0.5s ease-out';
    }, 10);
}

// Yuklash holatini ko'rsatish
function showLoading(show) {
    loading.style.display = show ? 'block' : 'none';
}

// Xatolikni ko'rsatish
function showError(message) {
    errorText.textContent = message;
    errorMessage.style.display = 'block';
    resultBox.style.opacity = '0.5';
}

// Dasturni qayta boshlash
function resetApp() {
    errorMessage.style.display = 'none';
    previewContainer.style.display = 'none';
    fileInput.value = '';
    resultBox.style.opacity = '1';
    
    // Dastlabki holatga qaytarish
    foodEmoji.textContent = "🍽️";
    foodName.textContent = "Ovqat turi aniqlanmagan";
    foodDescription.textContent = "Ovqat rasmni yuklang yoki suratga oling";
    caloriesValue.textContent = "0";
    proteinValue.textContent = "0g";
    carbsValue.textContent = "0g";
    fatValue.textContent = "0g";
    fiberValue.textContent = "0g";
}

// Dastur boshlanganda
window.addEventListener('DOMContentLoaded', () => {
    // Boshlang'ich holat
    resultBox.style.opacity = '1';
    
    // Namuna: simulyatsiya uchun tasodifiy ovqat ko'rsatish
    setTimeout(() => {
        // Namuna sifatida olma ko'rsatish
        const sampleFood = foodTypes[0];
        displayResults(sampleFood);
    }, 100);
});