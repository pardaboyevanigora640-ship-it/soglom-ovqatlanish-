const adminForm = document.getElementById('adminForm');
const postFile = document.getElementById('postFile');
let base64Image = "";

// 1. Rasmni Base64 ga o'tkazish
if(postFile) {
    postFile.addEventListener('change', function() {
        const file = this.files[0];
        const reader = new FileReader();
        reader.onload = (e) => {
            base64Image = e.target.result;
        };
        reader.readAsDataURL(file);
    });
}

// 2. Ma'lumotlarni saqlash
if(adminForm) {
    adminForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const newPost = {
            id: Date.now(),
            section: document.getElementById('postSection').value,
            title: document.getElementById('postTitle').value,
            // Ikonka bu yerda avtomatik belgilanadi
            icon: "fas fa-leaf", 
            highlight: document.getElementById('postHighlight').value,
            desc: document.getElementById('postDesc').value,
            image: base64Image || 'image/default.jpg' 
        };

        const allPosts = JSON.parse(localStorage.getItem('siteData')) || [];
        allPosts.push(newPost);
        localStorage.setItem('siteData', JSON.stringify(allPosts));
        
        adminForm.reset();
        base64Image = "";
        renderAdminList();
        alert("Muvaffaqiyatli qo'shildi!");
    });
}

// 3. Admin ro'yxatni chiqarish
function renderAdminList() {
    const list1 = document.getElementById('listSection1');
    const list2 = document.getElementById('listSection2');
    if(!list1 || !list2) return;

    const allPosts = JSON.parse(localStorage.getItem('siteData')) || [];
    list1.innerHTML = "";
    list2.innerHTML = "";

    allPosts.forEach(post => {
        const itemHtml = `
            <div class="admin-item">
                <img src="${post.image}">
                <div class="admin-item-info">
                    <strong>${post.title}</strong>
                    <div style="font-size: 12px; color: grey;">Bo'lim: ${post.section}</div>
                </div>
                <button class="btn-delete" onclick="deletePost(${post.id})"><i class="fas fa-trash"></i></button>
            </div>
        `;
        if(post.section === "1") list1.innerHTML += itemHtml;
        else list2.innerHTML += itemHtml;
    });
}

// 4. O'chirish
window.deletePost = function(id) {
    let allPosts = JSON.parse(localStorage.getItem('siteData')) || [];
    allPosts = allPosts.filter(p => p.id !== id);
    localStorage.setItem('siteData', JSON.stringify(allPosts));
    renderAdminList();
    if(document.querySelector('.content-grid')) renderFrontEnd(); // Agar index ochiq bo'lsa yangilash
}

// 5. Index.html uchun Front-end chiqarish
function renderFrontEnd() {
    const sec1 = document.getElementById('section1');
    const sec2 = document.getElementById('section2');
    
    // Agar sahifada bu bo'limlar bo'lsa, ichini tozalaymiz
    if(sec1) sec1.innerHTML = "";
    if(sec2) sec2.innerHTML = "";

    const allPosts = JSON.parse(localStorage.getItem('siteData')) || [];

    allPosts.forEach(post => {
        const cardHtml = `
            <div class="card">
                <div class="card-img">
                    <img src="${post.image}" alt="${post.title}">
                </div>
                <div class="card-content">
                    <h3><i class="${post.icon}"></i> ${post.title}</h3>
                    <p>${post.desc}</p>
                    <p class="highlight">${post.highlight}</p>
                    <a href="#" class="card-link">Batafsil <i class="fas fa-arrow-right"></i></a>
                </div>
            </div>
        `;
        
        if(post.section === "1" && sec1) {
            sec1.innerHTML += cardHtml;
        } else if(post.section === "2" && sec2) {
            sec2.innerHTML += cardHtml;
        }
    });
}

// Sahifa yuklanganda ishlatish
document.addEventListener('DOMContentLoaded', () => {
    renderAdminList();
    renderFrontEnd();
});