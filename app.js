// Escalas Abençoadas - Main Application

let categories = [];
let currentCategory = null;

// Load scales data from JSON file
async function loadScalesData() {
    try {
        const response = await fetch('escalas.json');
        if (!response.ok) {
            throw new Error('Failed to load scales data');
        }
        categories = await response.json();

        // Generate navigation buttons dynamically
        generateNavigation();

        // Initialize navigation after buttons are generated
        initNavigation();

        // Set first category as default
        if (categories.categorias.length > 0) {
            currentCategory = categories.categorias[0].nome;
        }

        displayCategory(currentCategory);
    } catch (error) {
        console.error('Error loading scales data:', error);
        document.getElementById('schedule-container').innerHTML =
            '<div class="no-data">Não foi possível carregar os dados.</div>';
    }
}

// Generate navigation buttons dynamically from categories
function generateNavigation() {
    const navContainer = document.getElementById('category-nav');
    navContainer.innerHTML = '';

    categories.categorias.forEach(category => {
        const button = document.createElement('button');
        button.className = 'nav-btn';
        button.dataset.category = category.nome;
        button.textContent = category.nome;
        navContainer.appendChild(button);
    });

    console.log('Navigation buttons generated:', navContainer.querySelectorAll('.nav-btn').length);
}

// Display scales for a specific category
function displayCategory(categoryName) {
    console.log('displayCategory called with:', categoryName);

    const container = document.getElementById('schedule-container');
    const category = categories.categorias.find(c => c.nome === categoryName);

    console.log('Category found:', category);

    if (!category || !category.escalas || category.escalas.length === 0) {
        container.innerHTML = '<div class="no-data">Nenhuma escala disponível para esta categoria.</div>';
        return;
    }

    // Organize scales by month
    const scalesByMonth = {};
    category.escalas.forEach(scale => {
        const monthYear = scale.data.substring(0, 7); // Extract MM/YYYY
        if (!scalesByMonth[monthYear]) {
            scalesByMonth[monthYear] = [];
        }
        scalesByMonth[monthYear].push(scale);
    });

    console.log('Scales by month:', scalesByMonth);

    // Build accordion HTML
    let html = '';
    Object.keys(scalesByMonth).sort().forEach(monthYear => {
        const monthName = formatMonthName(monthYear);
        html += `
            <div class="accordion-item">
                <button class="accordion-header">
                    <span class="accordion-title">${monthName}</span>
                    <span class="accordion-count">${scalesByMonth[monthYear].length} escalas</span>
                </button>
                <div class="accordion-content">
                    <div class="accordion-body">
        `;

        scalesByMonth[monthYear].forEach(scale => {
            html += `
                <div class="schedule-entry">
                    <span class="schedule-name">${scale.nome}</span>
                    <span class="schedule-date">${formatDate(scale.data)}</span>
                </div>
            `;
        });

        html += `
                    </div>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
    console.log('HTML generated, initializing accordion');
    initAccordion();
}

// Format month name in Portuguese
function formatMonthName(monthYear) {
    const [year, month] = monthYear.split('-');
    const date = new Date(year, month - 1, 1);
    return date.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
}

// Initialize accordion functionality
function initAccordion() {
    const headers = document.querySelectorAll('.accordion-header');

    headers.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            const isOpen = content.classList.contains('active');

            // Close all other accordions
            document.querySelectorAll('.accordion-content').forEach(item => {
                item.classList.remove('active');
            });

            document.querySelectorAll('.accordion-header').forEach(h => {
                h.classList.remove('active');
            });

            // Toggle current accordion
            if (!isOpen) {
                content.classList.add('active');
                header.classList.add('active');
            }
        });
    });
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
    console.log('init() called');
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
