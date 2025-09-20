// JoinGenius Platform - Campaign Management Logic
class CampaignManager {
    constructor() {
        this.campaigns = [];
        this.filters = {
            status: 'all',
            phase: 'all',
            timeframe: 'all',
            sort: 'recent'
        };
        this.init();
    }

    init() {
        this.loadCampaigns();
        this.bindCampaignEvents();
    }

    loadCampaigns() {
        // Sample campaign data - replace with API call
        this.campaigns = [
            {
                id: 1,
                title: 'TechCorp Solutions',
                subtitle: 'Senior Software Developer',
                status: 'active',
                phase: { current: 3, total: 5, name: 'Screening' },
                progress: 60,
                metrics: {
                    candidates: 12,
                    interviews: 3,
                    daysLeft: 5,
                    matchRate: 87
                }
            },
            {
                id: 2,
                title: 'HealthCare Plus',
                subtitle: 'Registered Nurse - ICU',
                status: 'warning',
                phase: { current: 2, total: 5, name: 'Sourcing' },
                progress: 40,
                metrics: {
                    candidates: 5,
                    interviews: 1,
                    daysLeft: 12,
                    matchRate: 45
                }
            },
            // Add more campaigns as needed
        ];
    }

    bindCampaignEvents() {
        // Campaign card interactions
        document.addEventListener('click', (e) => {
            if (e.target.closest('.btn-campaign')) {
                this.handleCampaignAction(e);
            }
            
            if (e.target.closest('.campaign-card.add-new')) {
                this.openNewCampaignForm();
            }
        });

        // Filter changes
        document.querySelectorAll('.filter-dropdown').forEach(dropdown => {
            dropdown.addEventListener('change', (e) => {
                this.updateFilters(e.target);
            });
        });
    }

    handleCampaignAction(e) {
        const button = e.target.closest('.btn-campaign');
        const card = button.closest('.campaign-card');
        const campaignId = this.getCampaignIdFromCard(card);
        const action = button.textContent.trim().toLowerCase();

        switch (action) {
            case 'view':
                this.viewCampaign(campaignId);
                break;
            case 'advance':
                this.advanceCampaign(campaignId);
                break;
            case 'urgent action':
                this.urgentAction(campaignId);
                break;
            case 'follow-up':
                this.followUp(campaignId);
                break;
            case 'resume':
                this.resumeCampaign(campaignId);
                break;
            case 'archive':
                this.archiveCampaign(campaignId);
                break;
            default:
                console.log(`Unknown action: ${action}`);
        }
    }

    viewCampaign(campaignId) {
        console.log(`Viewing campaign ${campaignId}`);
        // Implement campaign detail view
    }

    advanceCampaign(campaignId) {
        const campaign = this.campaigns.find(c => c.id === campaignId);
        if (campaign && campaign.phase.current < campaign.phase.total) {
            campaign.phase.current++;
            this.updateCampaignCard(campaignId);
            this.showNotification(`Campaign advanced to phase ${campaign.phase.current}`, 'success');
        }
    }

    urgentAction(campaignId) {
        console.log(`Taking urgent action for campaign ${campaignId}`);
        // Implement urgent action logic
        this.showNotification('Urgent action initiated', 'warning');
    }

    followUp(campaignId) {
        console.log(`Following up on campaign ${campaignId}`);
        // Implement follow-up logic
    }

    resumeCampaign(campaignId) {
        const campaign = this.campaigns.find(c => c.id === campaignId);
        if (campaign) {
            campaign.status = 'active';
            this.updateCampaignCard(campaignId);
            this.showNotification('Campaign resumed', 'success');
        }
    }

    archiveCampaign(campaignId) {
        console.log(`Archiving campaign ${campaignId}`);
        // Implement archive logic
    }

    updateFilters(dropdown) {
        const filterType = dropdown.dataset.filter || 'status';
        this.filters[filterType] = dropdown.value;
        this.applyCampaignFilters();
    }

    applyCampaignFilters() {
        const cards = document.querySelectorAll('.campaign-card:not(.add-new)');
        
        cards.forEach(card => {
            const shouldShow = this.shouldShowCard(card);
            card.style.display = shouldShow ? 'block' : 'none';
        });

        this.updateCampaignCount();
    }

    shouldShowCard(card) {
        // Status filter
        if (this.filters.status !== 'all') {
            const cardStatus = this.getCardStatus(card);
            if (cardStatus.toLowerCase() !== this.filters.status.toLowerCase()) {
                return false;
            }
        }

        // Add more filter logic as needed
        return true;
    }

    getCardStatus(card) {
        const statusBadge = card.querySelector('.status-badge');
        return statusBadge ? statusBadge.textContent.trim() : '';
    }

    getCampaignIdFromCard(card) {
        // Extract campaign ID from card (you might use data attributes)
        return card.dataset.campaignId || 1;
    }

    updateCampaignCard(campaignId) {
        // Update specific campaign card after data changes
        const campaign = this.campaigns.find(c => c.id === campaignId);
        const card = document.querySelector(`[data-campaign-id="${campaignId}"]`);
        
        if (campaign && card) {
            // Update card content based on new campaign data
            this.renderCampaignCard(campaign, card);
        }
    }

    renderCampaignCard(campaign, cardElement) {
        // Update campaign card HTML with new data
        const phaseText = cardElement.querySelector('.campaign-phase');
        if (phaseText) {
            phaseText.textContent = `Phase ${campaign.phase.current} of ${campaign.phase.total} - ${campaign.phase.name}`;
        }
        
        // Update other elements as needed
    }

    updateCampaignCount() {
        const visibleCards = document.querySelectorAll('.campaign-card:not(.add-new):not([style*="display: none"])');
        const countElement = document.querySelector('.header-left span');
        if (countElement) {
            countElement.textContent = `${visibleCards.length} Active Campaigns`;
        }
    }

    openNewCampaignForm() {
        console.log('Opening new campaign form...');
        // Implement new campaign form logic
    }

    showNotification(message, type = 'info') {
        console.log(`${type.toUpperCase()}: ${message}`);
        // Implement notification system
    }

    // API methods (replace with actual API calls)
    async saveCampaign(campaignData) {
        // Save campaign to backend
        console.log('Saving campaign:', campaignData);
    }

    async loadCampaignsFromAPI() {
        // Load campaigns from backend
        console.log('Loading campaigns from API...');
    }

    async updateCampaignStatus(campaignId, status) {
        // Update campaign status in backend
        console.log(`Updating campaign ${campaignId} status to ${status}`);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new CampaignManager();
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CampaignManager;
}