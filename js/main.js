// Génération des particules
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Effet de parallaxe sur les cartes vidéo
function handleMouseMove(e) {
    const cards = document.querySelectorAll('.video-card');
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
}

// Helper: Show modal/alert for demo
function showDemoModal(title, message) {
    // Use styled modal overlay and content
    const modal = document.createElement('div');
    modal.className = 'demo-modal-overlay';
    modal.innerHTML = `
        <div class="demo-modal-content">
            <h4>${title}</h4>
            <div class="demo-modal-message">${message}</div>
            <button>Fermer</button>
        </div>
    `;
    modal.querySelector('button').onclick = () => document.body.removeChild(modal);
    document.body.appendChild(modal);
}

// Sidebar toggle (menu button)
function handleMenuButton() {
    const menuBtn = document.querySelector('.logo-container .btn');
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');
    const icon = menuBtn.querySelector('i');
    menuBtn.addEventListener('click', function() {
        sidebar.classList.toggle('sidebar-collapsed');
        mainContent.classList.toggle('sidebar-collapsed');
        // Toggle icon
        if (sidebar.classList.contains('sidebar-collapsed')) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        } else {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        }
    });
    // Set initial icon state
    if (sidebar.classList.contains('sidebar-collapsed')) {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    } else {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    }
}

// Search button functionality
function handleSearchButton() {
    const searchBtn = document.querySelector('.search-btn');
    const searchInput = document.querySelector('.search-input');
    searchBtn.addEventListener('click', function() {
        const term = searchInput.value.trim();
        if (term) {
            showDemoModal('Recherche', `Vous avez recherché : <b>${term}</b>`);
        } else {
            showDemoModal('Recherche', 'Veuillez entrer un terme de recherche.');
        }
    });
    // Enter key triggers search
    searchInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') searchBtn.click();
    });
}

// Créer button functionality
function handleCreateButton() {
    const createBtn = document.querySelector('.action-btn');
    createBtn.addEventListener('click', function() {
        showDemoModal('Créer', 'Fonctionnalité de création de vidéo à venir !');
    });
}

// Notifications button functionality
function handleNotificationsButton() {
    const notifBtn = document.querySelector('button[title="Notifications"]');
    notifBtn.addEventListener('click', function() {
        showDemoModal('Notifications', 'Aucune nouvelle notification.');
    });
}

// User avatar menu functionality
function handleUserMenu() {
    const userAvatar = document.querySelector('.user-avatar');
    userAvatar.addEventListener('click', function() {
        showDemoModal('Profil utilisateur', 'Menu utilisateur :<br>- Profil<br>- Paramètres<br>- Déconnexion');
    });
}

// Sidebar item filtering (for demo, highlight only)
function handleSidebarClick() {
    const sidebarItems = document.querySelectorAll('.sidebar-item');
    sidebarItems.forEach(item => {
        item.addEventListener('click', function() {
            sidebarItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            // Navigate to corresponding page
            const text = this.innerText.trim();
            navigateToPage(text);
        });
    });
}

// Navigation function
function navigateToPage(pageName) {
    const pageMap = {
        'Accueil': 'index.html',
        'Tendances': 'tendances.html',
        'Musique': 'musique.html',
        'Gaming': 'gaming.html',
        'Actualités': 'actualites.html',
        'Sport': 'sport.html',
        'Historique': 'historique.html',
        'À regarder plus tard': 'watchlater.html',
        'Vidéos "J\'aime"': 'liked.html'
    };
    
    const targetPage = pageMap[pageName];
    if (targetPage && targetPage !== window.location.pathname.split('/').pop()) {
        window.location.href = targetPage;
    }
}

function filterVideosBySidebar(text) {
    const cards = document.querySelectorAll('.video-card');
    if (text === 'Accueil' || text === 'Tous') {
        cards.forEach(card => card.style.display = '');
        return;
    }
    cards.forEach(card => {
        const title = card.querySelector('.video-title').innerText.toLowerCase();
        const channel = card.querySelector('.channel-name').innerText.toLowerCase();
        if (title.includes(text.toLowerCase()) || channel.includes(text.toLowerCase())) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

// Tag filtering
function handleTagClick() {
    const tags = document.querySelectorAll('.tag');
    tags.forEach(tag => {
        tag.addEventListener('click', function() {
            tags.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            filterVideosByTag(this.innerText.trim());
        });
    });
}

function filterVideosByTag(tagText) {
    const cards = document.querySelectorAll('.video-card');
    if (tagText === 'Tous') {
        cards.forEach(card => card.style.display = '');
        return;
    }
    cards.forEach(card => {
        const title = card.querySelector('.video-title').innerText.toLowerCase();
        const channel = card.querySelector('.channel-name').innerText.toLowerCase();
        if (title.includes(tagText.toLowerCase()) || channel.includes(tagText.toLowerCase())) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

// Animation de la barre de recherche
function handleSearchFocus() {
    const searchInput = document.querySelector('.search-input');
    searchInput.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
    });
    
    searchInput.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
}

// Effet de survol sur les cartes vidéo
function handleCardHover() {
    const videoCards = document.querySelectorAll('.video-card');
    videoCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'perspective(1000px) rotateX(5deg) rotateY(5deg) translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });
}

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    createParticles();
    handleTagClick();
    handleSidebarClick();
    handleSearchFocus();
    handleCardHover();
    
    // Ajouter un effet de survol global
    document.addEventListener('mousemove', handleMouseMove);
    // Add new handlers
    handleMenuButton();
    handleSearchButton();
    handleCreateButton();
    handleNotificationsButton();
    handleUserMenu();
    document.querySelectorAll('.like-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        btn.classList.toggle('liked');
        const icon = btn.querySelector('i');
        if (btn.classList.contains('liked')) {
          icon.classList.remove('far');
          icon.classList.add('fas');
        } else {
          icon.classList.remove('fas');
          icon.classList.add('far');
        }
      });
    });
});

// Effet de défilement fluide
let lastScrollTop = 0;
window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const header = document.querySelector('.header');
    
    if (scrollTop > lastScrollTop) {
        header.style.transform = 'translateY(-100%)';
    } else {
        header.style.transform = 'translateY(0)';
    }
    lastScrollTop = scrollTop;
}); 

// --- Profile Modal Logic ---
(function() {
    const openBtn = document.getElementById('openProfileModal');
    const modal = document.getElementById('profileModal');
    const closeBtn = document.getElementById('closeProfileModal');
    const form = document.getElementById('profileForm');
    const imageInput = document.getElementById('profileImage');
    const imagePreview = document.getElementById('profileImagePreview');

    if (openBtn && modal && closeBtn) {
        openBtn.addEventListener('click', function() {
            modal.style.display = 'flex';
        });
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
            form.reset();
            imagePreview.innerHTML = '';
        });
        // Close modal on overlay click
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.style.display = 'none';
                form.reset();
                imagePreview.innerHTML = '';
            }
        });
    }

    // Image preview
    if (imageInput && imagePreview) {
        imageInput.addEventListener('change', function() {
            const file = this.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    imagePreview.innerHTML = `<img src="${e.target.result}" alt="Aperçu" style="max-width:80px;max-height:80px;border-radius:50%;border:2px solid #ff4444;">`;
                };
                reader.readAsDataURL(file);
            } else {
                imagePreview.innerHTML = '';
            }
        });
    }

    // Form submit (demo only)
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('profileEmail').value;
            const pwd = document.getElementById('profilePassword').value;
            const cpwd = document.getElementById('profileConfirmPassword').value;
            if (pwd !== cpwd) {
                alert('Les mots de passe ne correspondent pas.');
                return;
            }
            alert('Profil enregistré ! (Démo)\nEmail: ' + email);
            modal.style.display = 'none';
            form.reset();
            imagePreview.innerHTML = '';
        });
    }
})(); 