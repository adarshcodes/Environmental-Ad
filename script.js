class EnvironmentalAd {
    constructor() {
        this.adContainer = document.getElementById('adContainer');
        this.ctaButton = document.getElementById('ctaButton');
        this.statItems = document.querySelectorAll('.stat-item');
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.startAnimations();
        this.animateStats();
    }

    setupEventListeners() {
        // Main ad click handler
        this.adContainer.addEventListener('click', (e) => {
            this.handleAdClick(e);
        });

        // CTA button hover effects
        this.ctaButton.addEventListener('mouseenter', () => {
            this.animateButtonHover();
        });

        // Stat items hover effects
        this.statItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                this.animateStatHover(item);
            });
        });
    }

    handleAdClick(e) {
        e.preventDefault();
        
        // Add click animation
        this.adContainer.classList.add('clicked');
        
        setTimeout(() => {
            this.adContainer.classList.remove('clicked');
        }, 300);

        // Track click event (in real campaign, this would send to analytics)
        this.trackClick();
        
        // Simulate opening landing page
        console.log('Ad clicked! Would redirect to: https://environmental-campaign.com');
        
        // Show success feedback
        this.showClickFeedback();
    }

    trackClick() {
        // In a real campaign, this would send data to analytics platform
        const clickData = {
            timestamp: new Date().toISOString(),
            adId: 'env-campaign-001',
            placement: 'demo',
            userAgent: navigator.userAgent
        };
        
        console.log('Click tracked:', clickData);
    }

    showClickFeedback() {
        const feedback = document.createElement('div');
        feedback.textContent = '🌱 Thank you for caring!';
        feedback.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(22, 163, 74, 0.95);
            color: white;
            padding: 8px 16px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
            z-index: 10;
            animation: feedbackFade 2s ease-out forwards;
        `;

        const style = document.createElement('style');
        style.textContent = `
            @keyframes feedbackFade {
                0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
                20% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
                80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
                100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
            }
        `;
        document.head.appendChild(style);

        this.adContainer.appendChild(feedback);

        setTimeout(() => {
            feedback.remove();
            style.remove();
        }, 2000);
    }

    animateStats() {
        this.statItems.forEach(item => {
            const targetCount = parseInt(item.dataset.count);
            const numberElement = item.querySelector('.stat-number');
            
            this.animateCounter(numberElement, 0, targetCount, 2000);
        });
    }

    animateCounter(element, start, end, duration) {
        const startTime = performance.now();
        
        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(start + (end - start) * easeOutQuart);
            
            element.textContent = current;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        };
        
        requestAnimationFrame(updateCounter);
    }

    animateButtonHover() {
        // Add subtle animation to button text
        const buttonText = this.ctaButton.querySelector('.button-text');
        buttonText.style.animation = 'none';
        setTimeout(() => {
            buttonText.style.animation = 'pulse 0.5s ease-out';
        }, 10);
    }

    animateStatHover(item) {
        // Create ripple effect on hover
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;

        const rect = item.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = '50%';
        ripple.style.top = '50%';
        ripple.style.marginLeft = -size/2 + 'px';
        ripple.style.marginTop = -size/2 + 'px';

        item.style.position = 'relative';
        item.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    startAnimations() {
        // Add dynamic CSS for additional animations
        const style = document.createElement('style');
        style.textContent = `
            @keyframes pulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.05); }
                100% { transform: scale(1); }
            }
            
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);

        // Periodic floating animation for leaves
        setInterval(() => {
            this.animateLeaves();
        }, 5000);
    }

    animateLeaves() {
        const leaves = document.querySelectorAll('.leaf');
        leaves.forEach(leaf => {
            leaf.style.animation = 'none';
            setTimeout(() => {
                leaf.style.animation = 'float 4s ease-in-out infinite';
            }, Math.random() * 1000);
        });
    }
}

// Initialize the ad when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new EnvironmentalAd();
});

// Additional utility functions for ad management
const AdUtils = {
    // Resize ad for different placements
    resizeAd(width, height) {
        const container = document.getElementById('adContainer');
        container.style.width = width + 'px';
        container.style.height = height + 'px';
    },

    // Pause/resume animations for performance
    pauseAnimations() {
        document.body.style.animationPlayState = 'paused';
    },

    resumeAnimations() {
        document.body.style.animationPlayState = 'running';
    },

    // Get ad performance metrics
    getMetrics() {
        return {
            loadTime: performance.now(),
            visible: document.visibilityState === 'visible',
            interactions: document.querySelectorAll('.clicked').length
        };
    }
};