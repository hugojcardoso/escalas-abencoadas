// Escalas Abençoadas - Main Application

let categories = [];
let currentCategory = 'Recepção';

// Load scales data from JSON file
async function loadScalesData() {
    try {
        const response = await fetch('escalas.json');
        if (!response.ok) {
            throw new Error('Failed to load scales data');
        }
        categories = await response.json();
        displayCategory(currentCategory);
    } catch (error) {
        console.error('Error loading scales data:', error);
        document.getElementById('schedule-container').innerHTML =
            '<div class="no-data">Não foi possível carregar os dados.</div>';
    }
}

// Display scales for a specific category
function displayCategory(categoryName) {
    const container = document.getElementById('schedule-container');
    const category = categories.categorias.find(c => c.nome === categoryName);

    if (!category || !category.escalas || category.escalas.length === 0) {
        container.innerHTML = '<div class="no-data">Nenhuma escala disponível para esta categoria.</div>';
        return;
    }

    let html = '';
    category.escalas.forEach(scale => {
        html += `
            <div class="schedule-entry">
                <span class="schedule-name">${scale.nome}</span>
                <span class="schedule-date">${formatDate(scale.data)}</span>
            </div>
        `;
    });

    container.innerHTML = html;
}

// Format date to Portuguese format
function formatDate(dateString) {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();

    const dayOfWeek = date.toLocaleDateString('pt-BR', { weekday: 'long' });

    return `${day}/${month}/${year} (${dayOfWeek})`;
}

// Initialize category navigation
function initNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');

    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            navButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Update and display category
            currentCategory = button.dataset.category;
            displayCategory(currentCategory);
        });
    });
}

// Register service worker for PWA
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js')
                .then(registration => {
                    console.log('ServiceWorker registration successful with scope: ', registration.scope);
                })
                .catch(error => {
                    console.log('ServiceWorker registration failed: ', error);
                });
        });
    }
}

// Initialize PWA manifest
function registerManifest() {
    if ('serviceWorker' in navigator) {
        // Register manifest for offline capability
        window.addEventListener('load', () => {
            const manifest = document.querySelector('link[rel="manifest"]');
            if (manifest) {
                // Add manifest to cache for offline use
            }
        });
    }
}

// Initialize the application
function init() {
    loadScalesData();
    initNavigation();
    registerServiceWorker();
    registerManifest();

    // Handle PWA installation
    let deferredPrompt;
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
    });

    window.addEventListener('appinstalled', () => {
        console.log('App installed successfully!');
        deferredPrompt = null;
    });
}

// Start the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
