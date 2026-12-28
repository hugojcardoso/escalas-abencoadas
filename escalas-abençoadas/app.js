// App de Escalas Abençoadas
class EscalasApp {
    constructor() {
        this.currentCategory = 'Recepção';
        this.escalasData = null;
        this.contentContainer = document.getElementById('content-container');
        this.navButtons = document.querySelectorAll('.nav-btn');

        this.init();
    }

    init() {
        this.loadEscalasData();
        this.setupEventListeners();
        this.renderCategory(this.currentCategory);
    }

    // Carrega os dados do JSON
    async loadEscalasData() {
        try {
            const response = await fetch('escalas-abençoadas.json');
            if (!response.ok) {
                throw new Error('Erro ao carregar dados');
            }
            this.escalasData = await response.json();
            this.renderCategory(this.currentCategory);
        } catch (error) {
            console.error('Erro ao carregar escalas:', error);
            this.contentContainer.innerHTML = `
                <p class="loading">Erro ao carregar escalas. Por favor, atualize a página.</p>
            `;
        }
    }

    // Configura os event listeners
    setupEventListeners() {
        this.navButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const category = e.target.dataset.category;
                this.switchCategory(category);
            });
        });
    }

    // Troca de categoria
    switchCategory(category) {
        if (category === this.currentCategory) return;

        this.currentCategory = category;
        this.updateActiveButton();
        this.renderCategory(category);
    }

    // Atualiza o botão ativo na navegação
    updateActiveButton() {
        this.navButtons.forEach(button => {
            if (button.dataset.category === this.currentCategory) {
                button.classList.add('active');
            } else {
                button.classList.remove('active');
            }
        });
    }

    // Renderiza a categoria atual
    renderCategory(category) {
        if (!this.escalasData || !this.escalasData[category]) {
            this.contentContainer.innerHTML = `
                <p class="loading">Nenhuma escala encontrada para esta categoria.</p>
            `;
            return;
        }

        const scales = this.escalasData[category];
        this.renderScalesList(category, scales);
    }

    // Renderiza a lista de escalas
    renderScalesList(category, scales) {
        if (scales.length === 0) {
            this.contentContainer.innerHTML = `
                <p class="loading">Nenhuma escala disponível para ${category}.</p>
            `;
            return;
        }

        let html = `
            <h2 class="category-title">${category}</h2>
            <div class="scales-list">
        `;

        scales.forEach(escala => {
            const formattedDate = new Date(escala.DATA).toLocaleDateString('pt-BR', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });

            html += `
                <div class="scales-item">
                    <span class="name">${escala.NOME}</span>
                    <span class="date">${formattedDate}</span>
                </div>
            `;
        });

        html += '</div>';

        this.contentContainer.innerHTML = html;
    }
}

// Inicializa a aplicação quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    new EscalasApp();
});
