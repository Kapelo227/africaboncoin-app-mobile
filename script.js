// Variables globales
let currentScreen = 'accueil';
let favoriteAnnonces = new Set();

// Données des pays et villes
const paysVilles = {
    'senegal': ['Dakar', 'Thiès', 'Kaolack', 'Saint-Louis', 'Ziguinchor'],
    'cote-ivoire': ['Abidjan', 'Bouaké', 'Daloa', 'Yamoussoukro', 'San-Pédro'],
    'mali': ['Bamako', 'Sikasso', 'Mopti', 'Koutiala', 'Ségou'],
    'nigeria': ['Lagos', 'Kano', 'Ibadan', 'Abuja', 'Port Harcourt'],
    'ghana': ['Accra', 'Kumasi', 'Tamale', 'Sekondi-Takoradi', 'Cape Coast'],
    'maroc': ['Casablanca', 'Rabat', 'Fès', 'Marrakech', 'Agadir'],
    'egypte': ['Le Caire', 'Alexandrie', 'Gizeh', 'Port-Saïd', 'Suez'],
    'kenya': ['Nairobi', 'Mombasa', 'Nakuru', 'Eldoret', 'Kisumu'],
    'afrique-sud': ['Johannesburg', 'Le Cap', 'Durban', 'Pretoria', 'Port Elizabeth'],
    'cameroun': ['Douala', 'Yaoundé', 'Bamenda', 'Bafoussam', 'Garoua']
};

// Initialisation de l'application
document.addEventListener('DOMContentLoaded', function() {
    console.log('🌍 AfricaBonCoin App Mobile chargée !');
    
    // Initialiser les événements
    initializeEventListeners();
    
    // Afficher l'écran d'accueil
    showScreen('accueil');
    
    // Animation d'entrée
    document.querySelector('.mobile-app').classList.add('fade-in');
});

// Initialiser les écouteurs d'événements
function initializeEventListeners() {
    // Écouteurs pour les sélecteurs de pays
    const countrySelects = document.querySelectorAll('.country-select, .form-select');
    countrySelects.forEach(select => {
        if (select.name !== 'category') {
            select.addEventListener('change', handleCountryChange);
        }
    });
    
    // Écouteurs pour les cartes de catégories
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', handleCategoryClick);
    });
    
    // Écouteur pour la barre de recherche
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
    
    // Écouteurs pour les boutons de filtre
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', performSearch);
    });
    
    // Écouteur pour le formulaire de publication
    const publishForm = document.querySelector('#publier-screen .form-container');
    if (publishForm) {
        const publishBtn = publishForm.querySelector('.btn-primary');
        if (publishBtn) {
            publishBtn.addEventListener('click', handlePublishAnnonce);
        }
    }
    
    // Écouteurs pour les éléments du menu profil
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', handleMenuItemClick);
    });
}

// Gestion du changement d'écran
function showScreen(screenName) {
    // Cacher tous les écrans
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Afficher l'écran sélectionné
    const targetScreen = document.getElementById(screenName + '-screen');
    if (targetScreen) {
        targetScreen.classList.add('active');
        targetScreen.classList.add('fade-in');
    }
    
    // Mettre à jour la navigation
    updateNavigation(screenName);
    
    // Mettre à jour l'état actuel
    currentScreen = screenName;
    
    console.log(`📱 Écran changé vers: ${screenName}`);
}

// Mettre à jour la navigation active
function updateNavigation(activeScreen) {
    const navButtons = document.querySelectorAll('.nav-button');
    navButtons.forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Activer le bouton correspondant
    const activeBtn = document.querySelector(`[onclick="showScreen('${activeScreen}')"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
}

// Gestion du changement de pays
function handleCountryChange(event) {
    const selectedCountry = event.target.value;
    const form = event.target.closest('form') || event.target.closest('.form-container') || event.target.closest('.search-section');
    
    if (form) {
        const villeSelect = form.querySelector('select[class*="ville"], .form-select:last-of-type');
        if (villeSelect && selectedCountry && paysVilles[selectedCountry]) {
            // Vider les options existantes
            villeSelect.innerHTML = '<option value="">Ville</option>';
            
            // Ajouter les villes du pays sélectionné
            paysVilles[selectedCountry].forEach(ville => {
                const option = document.createElement('option');
                option.value = ville.toLowerCase().replace(/\s+/g, '-');
                option.textContent = ville;
                villeSelect.appendChild(option);
            });
            
            villeSelect.disabled = false;
            console.log(`🏙️ Villes chargées pour: ${selectedCountry}`);
        }
    }
}

// Gestion du clic sur les catégories
function handleCategoryClick(event) {
    const category = event.currentTarget.dataset.category;
    console.log(`🎯 Catégorie sélectionnée: ${category}`);
    
    // Animation de clic
    event.currentTarget.style.transform = 'scale(0.95)';
    setTimeout(() => {
        event.currentTarget.style.transform = '';
    }, 150);
    
    // Ici on pourrait filtrer les annonces par catégorie
    // Pour l'instant, on affiche juste un message
    showNotification(`Filtrage par catégorie: ${category}`);
}

// Gestion de la recherche
function handleSearch(event) {
    const query = event.target.value;
    console.log(`🔍 Recherche: ${query}`);
    
    // Ici on pourrait implémenter la recherche en temps réel
    if (query.length > 2) {
        // Simuler une recherche
        console.log(`Recherche de: "${query}"`);
    }
}

// Effectuer une recherche
function performSearch() {
    const searchInput = document.querySelector('.search-input');
    const countrySelect = document.querySelector('.country-select');
    
    const query = searchInput ? searchInput.value : '';
    const country = countrySelect ? countrySelect.value : '';
    
    console.log(`🔍 Recherche effectuée - Query: "${query}", Pays: "${country}"`);
    
    // Ici on pourrait implémenter la logique de recherche réelle
    showNotification('Recherche effectuée !');
    
    // Si on n'est pas sur l'écran de recherche, y aller
    if (currentScreen !== 'recherche') {
        showScreen('recherche');
    }
}

// Gestion des favoris
function toggleFavorite(button) {
    const annonceCard = button.closest('.annonce-card');
    const annonceId = annonceCard ? annonceCard.dataset.id || Math.random().toString(36).substr(2, 9) : null;
    
    if (annonceId) {
        if (favoriteAnnonces.has(annonceId)) {
            favoriteAnnonces.delete(annonceId);
            button.textContent = '🤍';
            button.classList.remove('active');
            console.log(`💔 Retiré des favoris: ${annonceId}`);
        } else {
            favoriteAnnonces.add(annonceId);
            button.textContent = '❤️';
            button.classList.add('active');
            console.log(`❤️ Ajouté aux favoris: ${annonceId}`);
        }
        
        // Animation
        button.style.transform = 'scale(1.2)';
        setTimeout(() => {
            button.style.transform = '';
        }, 200);
    }
}

// Gestion de la publication d'annonce
function handlePublishAnnonce(event) {
    event.preventDefault();
    
    const form = event.target.closest('.form-container');
    const formData = new FormData();
    
    // Récupérer les données du formulaire
    const inputs = form.querySelectorAll('input, textarea, select');
    let isValid = true;
    const data = {};
    
    inputs.forEach(input => {
        if (input.type !== 'button' && input.type !== 'submit') {
            data[input.name || input.className] = input.value;
            
            // Validation basique
            if (input.required && !input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#ef4444';
            } else {
                input.style.borderColor = '';
            }
        }
    });
    
    if (isValid) {
        console.log('📝 Données de l\'annonce:', data);
        
        // Animation de succès
        const button = event.target;
        const originalText = button.textContent;
        button.textContent = '✅ Publié !';
        button.style.background = '#10b981';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
            showNotification('Annonce publiée avec succès !');
            
            // Retourner à l'accueil
            showScreen('accueil');
        }, 2000);
        
    } else {
        showNotification('Veuillez remplir tous les champs requis', 'error');
    }
}

// Gestion des éléments du menu profil
function handleMenuItemClick(event) {
    const menuText = event.currentTarget.textContent.trim();
    console.log(`👤 Menu sélectionné: ${menuText}`);
    
    // Animation de clic
    event.currentTarget.style.transform = 'scale(0.98)';
    setTimeout(() => {
        event.currentTarget.style.transform = '';
    }, 150);
    
    // Actions selon l'élément du menu
    switch (menuText) {
        case 'Mes informations':
            showNotification('Édition du profil à venir...');
            break;
        case 'Mes annonces':
            showNotification('Gestion des annonces à venir...');
            break;
        case 'Messages':
            showNotification('Messagerie à venir...');
            break;
        case 'Notifications':
            showNotification('Paramètres de notifications à venir...');
            break;
        case 'Paramètres':
            showNotification('Paramètres de l\'application à venir...');
            break;
        case 'Déconnexion':
            if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
                showNotification('Déconnexion...');
                // Ici on pourrait implémenter la déconnexion
            }
            break;
    }
}

// Gestion du menu hamburger
function toggleMenu() {
    console.log('☰ Menu hamburger cliqué');
    showNotification('Menu latéral à venir...');
}

// Afficher une notification
function showNotification(message, type = 'info') {
    // Créer l'élément de notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Styles de la notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '80px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: type === 'error' ? '#ef4444' : '#10b981',
        color: 'white',
        padding: '0.75rem 1.5rem',
        borderRadius: '8px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        zIndex: '1000',
        fontSize: '0.9rem',
        fontWeight: '500',
        maxWidth: '90%',
        textAlign: 'center',
        opacity: '0',
        transition: 'opacity 0.3s ease'
    });
    
    // Ajouter au DOM
    document.body.appendChild(notification);
    
    // Animation d'apparition
    setTimeout(() => {
        notification.style.opacity = '1';
    }, 100);
    
    // Supprimer après 3 secondes
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
    
    console.log(`📢 Notification: ${message}`);
}

// Utilitaires
function formatPrice(price, currency = 'XOF') {
    return new Intl.NumberFormat('fr-FR').format(price) + ' ' + currency;
}

function formatDate(date) {
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 60) return `${minutes}min`;
    if (hours < 24) return `${hours}h`;
    return `${days}j`;
}

// Gestion des erreurs globales
window.addEventListener('error', function(event) {
    console.error('❌ Erreur JavaScript:', event.error);
    showNotification('Une erreur est survenue', 'error');
});

// Gestion du mode hors ligne
window.addEventListener('online', function() {
    showNotification('Connexion rétablie ✅');
});

window.addEventListener('offline', function() {
    showNotification('Mode hors ligne 📴', 'error');
});

// Gestion du redimensionnement
window.addEventListener('resize', function() {
    // Ajuster l'interface si nécessaire
    console.log('📱 Redimensionnement détecté');
});

// Prévenir le zoom sur les inputs (iOS)
document.addEventListener('touchstart', function(event) {
    if (event.touches.length > 1) {
        event.preventDefault();
    }
});

// Gestion du swipe (pour les futures fonctionnalités)
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', function(event) {
    touchStartX = event.changedTouches[0].screenX;
});

document.addEventListener('touchend', function(event) {
    touchEndX = event.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe vers la gauche
            console.log('👈 Swipe gauche détecté');
        } else {
            // Swipe vers la droite
            console.log('👉 Swipe droite détecté');
        }
    }
}

// Fonctions d'animation
function animateElement(element, animation = 'fadeIn') {
    element.style.animation = `${animation} 0.3s ease-in-out`;
    
    setTimeout(() => {
        element.style.animation = '';
    }, 300);
}

// Simulation de données en temps réel
function simulateRealTimeUpdates() {
    setInterval(() => {
        // Simuler la mise à jour des statistiques
        const statValues = document.querySelectorAll('.stat-value');
        statValues.forEach(stat => {
            if (stat.textContent.includes('K')) {
                const currentValue = parseFloat(stat.textContent);
                const newValue = (currentValue + Math.random() * 0.1).toFixed(1);
                stat.textContent = newValue + 'K+';
            }
        });
    }, 30000); // Toutes les 30 secondes
}

// Démarrer les mises à jour en temps réel
simulateRealTimeUpdates();

console.log('🚀 AfricaBonCoin App Mobile initialisée avec succès !');
console.log('📱 Version: 1.0.0');
console.log('🌍 Pays supportés:', Object.keys(paysVilles).length);
