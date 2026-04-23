// DOM elementlari
const menuToggle = document.getElementById('menuToggle');
const hiddenMenu = document.getElementById('hiddenMenu');
const closeMenu = document.getElementById('closeMenu');
const overlay = document.getElementById('overlay');
const menuItems = document.querySelectorAll('.menu-item');
const cards = document.querySelectorAll('.card');
const statItems = document.querySelectorAll('.stat-item');
const navLinks = document.querySelectorAll('.nav-link');

// Aloqa modali elementlari
const bizBilanBoglaningItem = document.getElementById('bizBilanBoglaning');
const contactModal = document.getElementById('contactModal');
const closeModal = document.getElementById('closeModal');
const contactForm = document.querySelector('.contact-form');

// Bosh sahifa navigatsiyasi funksionalligi
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Aktiv linkni belgilash
        navLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
        
        const targetId = this.getAttribute('href');
        if (targetId && targetId !== '#') {
            // Smooth scroll qilish
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Sayt yuklanishini ko'rsatish
document.addEventListener('DOMContentLoaded', function() {
    // Loading ekranni yashirish
    setTimeout(() => {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
        
        // Kartalarga animatsiya qo'shish
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
            card.classList.add('animate');
        });
        
        // Statistikaga animatsiya qo'shish
        statItems.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.15}s`;
            item.classList.add('animate');
        });
        
        // Bosh sahifa menyusiga bosilganda faollikni belgilash
        const boshSahifaItem = document.getElementById('boshSahifa');
        if (boshSahifaItem) {
            boshSahifaItem.style.backgroundColor = '#1b5e20';
        }
        
        // "Biz bilan bog'lanish" menyusi uchun
        if (bizBilanBoglaningItem) {
            bizBilanBoglaningItem.addEventListener('click', openContactModal);
        }
    }, 500);
});

// Menyuni ochish
menuToggle.addEventListener('click', openMenu);

// Menyuni yopish
closeMenu.addEventListener('click', closeMenuFunc);

// Overlay bo'yicha bosish
overlay.addEventListener('click', closeMenuFunc);

// Escape tugmasi bilan menyuni yopish
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        if (contactModal.classList.contains('active')) {
            closeContactModal();
        } else {
            closeMenuFunc();
        }
    }
});

// Menyu elementlariga bosilganda
menuItems.forEach(item => {
    item.addEventListener('click', function() {
        const itemId = this.id;
        handleMenuItemClick(itemId);
    });
});

// Modalni ochish funksiyasi
function openContactModal() {
    // Menyuni yopish
    closeMenuFunc();
    
    // Modalni ochish
    contactModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Modalni yopish funksiyasi
function closeContactModal() {
    contactModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Modal yopish
if (closeModal) {
    closeModal.addEventListener('click', closeContactModal);
}

// Overlay bosilganda modalni yopish
contactModal.addEventListener('click', function(e) {
    if (e.target === contactModal) {
        closeContactModal();
    }
});

// Kontakt formasi uchun
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Forma ma'lumotlarini yig'ish
        const formData = new FormData(this);
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const phone = this.querySelector('input[type="tel"]').value;
        const message = this.querySelector('textarea').value;
        
        // Demo: Formani yuborish
        console.log('Forma yuborildi:', { name, email, phone, message });
        
        // Muvaffaqiyatli xabar
        showNotification('Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog\'lanamiz.', 'success');
        
        // Formani tozalash
        this.reset();
        
        // 3 soniyadan so'ng modalni yopish
        setTimeout(() => {
            closeContactModal();
        }, 2000);
    });
}

// Scroll bo'yicha faol linkni yangilash
window.addEventListener('scroll', function() {
    const scrollPosition = window.scrollY;
    
    // Har bir bo'lim uchun scroll holatini tekshirish
    navLinks.forEach(link => {
        const targetId = link.getAttribute('href');
        if (targetId && targetId !== '#') {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const elementTop = targetElement.offsetTop - 150;
                const elementBottom = elementTop + targetElement.offsetHeight;
                
                if (scrollPosition >= elementTop && scrollPosition < elementBottom) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        }
    });
    
    // Scroll qaytarish tugmasi
    showScrollToTopButton(scrollPosition);
});

// Funktsiyalar
function openMenu() {
    hiddenMenu.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMenuFunc() {
    hiddenMenu.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function handleMenuItemClick(itemId) {
    // Menyu yopish
    closeMenuFunc();
    
    if (itemId === 'boshSahifa') {
        // Bosh sahifa
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        navLinks.forEach(l => l.classList.remove('active'));
        if (navLinks[0]) navLinks[0].classList.add('active');
        
        showNotification('Bosh sahifa');
        
    } else if (itemId === 'bizBilanBoglaning') {
        // Biz bilan bog'lanish
        openContactModal();
        showNotification('Biz bilan bog\'lanish');
        
    } else {
        // Boshqa bo'limlarga o'tish
        showNotification(`"${getMenuItemName(itemId)}" bo'limiga o'tish!`);
    }
    
    // Animatsiya efekti
    const clickedItem = document.getElementById(itemId);
    clickedItem.style.backgroundColor = '#1b5e20';
    setTimeout(() => {
        clickedItem.style.backgroundColor = '';
    }, 300);
}

function getMenuItemName(itemId) {
    const menuNames = {
        'boshSahifa': 'Bosh sahifa',
        'aiCamera': 'AI Camera',
        'kaloriya': 'Kaloriya hisobi',
        'ovqatlanish': 'Ovqatlanish rejasi',
        'retseptlar': 'Retseptlar',
        'bizBilanBoglaning': 'Biz bilan bog\'laning'
    };
    
    return menuNames[itemId] || itemId;
}

function showNotification(message, type = 'info') {
    // Notification yaratish
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        z-index: 9999;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        animation: slideIn 0.3s ease;
        max-width: 300px;
        display: flex;
        align-items: center;
        gap: 10px;
    `;
    
    // Turiga qarab rang va ikonka
    let icon = 'fa-info-circle';
    let bgColor = '#2e7d32';
    
    if (type === 'success') {
        icon = 'fa-check-circle';
        bgColor = '#4caf50';
    } else if (type === 'error') {
        icon = 'fa-exclamation-circle';
        bgColor = '#f44336';
    } else if (type === 'warning') {
        icon = 'fa-exclamation-triangle';
        bgColor = '#ff9800';
    }
    
    notification.style.backgroundColor = bgColor;
    notification.innerHTML = `<i class="fas ${icon}"></i> ${message}`;
    
    document.body.appendChild(notification);
    
    // Notificationni vaqt o'tgach olib tashlash
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Scroll qaytarish tugmasi
function showScrollToTopButton(scrollPosition) {
    let scrollButton = document.getElementById('scrollToTop');
    
    if (!scrollButton && scrollPosition > 500) {
        scrollButton = document.createElement('button');
        scrollButton.id = 'scrollToTop';
        scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
        scrollButton.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background-color: #2e7d32;
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            font-size: 1.2rem;
            box-shadow: 0 4px 10px rgba(0,0,0,0.2);
            z-index: 998;
            transition: all 0.3s;
            display: flex;
            align-items: center;
            justify-content: center;
        `;
        
        scrollButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            
            // Bosh sahifa navigatsiyasini yangilash
            navLinks.forEach(l => l.classList.remove('active'));
            if (navLinks[0]) navLinks[0].classList.add('active');
        });
        
        document.body.appendChild(scrollButton);
    }
    
    if (scrollButton && scrollPosition <= 500) {
        scrollButton.remove();
    }
}

// Fade out animatsiyasi uchun CSS qo'shish
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
    
    .card.animate {
        animation: slideIn 0.5s ease forwards;
        opacity: 0;
    }
    
    .stat-item.animate {
        animation: slideIn 0.5s ease forwards;
        opacity: 0;
    }
`;
document.head.appendChild(style);

// Kartalarga hover effektini kuchaytirish
cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        const cardLink = this.querySelector('.card-link');
        if (cardLink) {
            cardLink.style.color = '#1b5e20';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        const cardLink = this.querySelector('.card-link');
        if (cardLink) {
            cardLink.style.color = '';
        }
    });
});

// Vaqtni yangilash
function updateDateTime() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    
    const dateTimeStr = now.toLocaleDateString('uz-UZ', options);
    
    // Agar datetime divi yo'q bo'lsa, yaratish
    let dateTimeDiv = document.getElementById('dateTime');
    if (!dateTimeDiv) {
        dateTimeDiv = document.createElement('div');
        dateTimeDiv.id = 'dateTime';
        dateTimeDiv.style.cssText = `
            position: fixed;
            top: 25px;
            right: 25px;
            background-color: rgba(255, 255, 255, 0.9);
            padding: 10px 15px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            font-size: 0.9rem;
            z-index: 997;
            display: none;
        `;
        
        // Katta ekranlarda ko'rsatish
        if (window.innerWidth > 768) {
            dateTimeDiv.style.display = 'block';
        }
        
        document.body.appendChild(dateTimeDiv);
    }
    
    dateTimeDiv.textContent = dateTimeStr;
}

updateDateTime();
setInterval(updateDateTime, 60000); // Har minutda yangilash

// Ekran o'lchami o'zgarganda datetime ni moslashtirish
window.addEventListener('resize', function() {
    const dateTimeDiv = document.getElementById('dateTime');
    if (dateTimeDiv) {
        dateTimeDiv.style.display = window.innerWidth > 768 ? 'block' : 'none';
    }
});