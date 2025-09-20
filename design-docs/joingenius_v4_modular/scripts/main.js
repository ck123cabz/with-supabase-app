// JoinGenius Platform - Main JavaScript
class JoinGenius {
    constructor() {
        this.init();
    }

    init() {
        this.initializeIcons();
        this.bindEvents();
        this.initializeAnimations();
    }

    initializeIcons() {
        // Initialize Lucide icons
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    bindEvents() {
        // Sidebar toggle
        this.bindSidebarToggle();
        
        // Search functionality
        this.bindSearch();
        
        // Filter functionality
        this.bindFilters();
        
        // Button interactions
        this.bindButtonEvents();
    }

    bindSidebarToggle() {
        const sidebarToggle = document.querySelector('[data-sidebar-toggle]');
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.getElementById('mainContent');

        if (sidebarToggle) {
            sidebarToggle.addEventListener('click', () => {
                sidebar?.classList.toggle('sidebar-collapsed');
                mainContent?.classList.toggle('expanded');
            });
        }
    }

    bindSearch() {
        const searchInput = document.querySelector('.search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.filterCampaigns(e.target.value);
            });
        }
    }

    bindFilters() {
        const filterDropdowns = document.querySelectorAll('.filter-dropdown');
        filterDropdowns.forEach(dropdown => {
            dropdown.addEventListener('change', () => {
                this.applyFilters();
            });
        });
    }

    bindButtonEvents() {
        // Campaign action buttons
        document.querySelectorAll('.btn-campaign').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const action = btn.textContent.trim();
                console.log(`Campaign action: ${action}`);
                // Add your campaign action logic here
            });
        });

        // New campaign button
        const newCampaignBtn = document.querySelector('.btn-primary');
        if (newCampaignBtn && newCampaignBtn.textContent.includes('New Campaign')) {
            newCampaignBtn.addEventListener('click', () => {
                this.openNewCampaignModal();
            });
        }
    }

    filterCampaigns(searchTerm) {
        const cards = document.querySelectorAll('.campaign-card:not(.add-new)');
        cards.forEach(card => {
            const title = card.querySelector('.campaign-title')?.textContent.toLowerCase() || '';
            const subtitle = card.querySelector('.campaign-subtitle')?.textContent.toLowerCase() || '';
            
            if (title.includes(searchTerm.toLowerCase()) || subtitle.includes(searchTerm.toLowerCase())) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    applyFilters() {
        const statusFilter = document.querySelector('.filter-dropdown')?.value;
        const cards = document.querySelectorAll('.campaign-card:not(.add-new)');
        
        cards.forEach(card => {
            if (!statusFilter || statusFilter === 'All Status') {
                card.style.display = 'block';
            } else {
                const cardStatus = this.getCardStatus(card);
                card.style.display = cardStatus === statusFilter ? 'block' : 'none';
            }
        });
    }

    getCardStatus(card) {
        if (card.classList.contains('status-active')) return 'Active';
        if (card.classList.contains('status-warning')) return 'Warning';
        if (card.classList.contains('status-critical')) return 'Critical';
        if (card.classList.contains('status-completed')) return 'Completed';
        if (card.classList.contains('status-paused')) return 'Paused';
        return 'Unknown';
    }

    openNewCampaignModal() {
        // Placeholder for modal functionality
        console.log('Opening new campaign modal...');
        // You can implement modal logic here
    }

    initializeAnimations() {
        // Stagger animation delays for campaign cards
        const cards = document.querySelectorAll('.campaign-card');
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 100}ms`;
        });
    }

    // Utility method to show notifications
    showNotification(message, type = 'info') {
        console.log(`${type.toUpperCase()}: ${message}`);
        // Implement actual notification system here
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new JoinGenius();
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = JoinGenius;
}