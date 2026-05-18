/**
 * AI Smart Fashion Mirror - Loading Screen Controller
 * Manages animation phases and state transitions
 */

class LoadingScreenController {
    constructor() {
        this.currentPhase = 'welcome';
        this.phases = ['welcome', 'scanning', 'processing', 'transition'];
        this.phaseTimings = {
            welcome: 2000,      // 2 seconds
            scanning: 4000,     // 4 seconds
            processing: 8000,   // 8 seconds
            transition: 3000    // 3 seconds
        };
        
        this.animationState = {
            progress: 0,
            currentStep: 0,
            isAnimating: false
        };

        this.soundEnabled = true;
        this.particles = document.querySelectorAll('.particle');

        this.init();
    }

    /**
     * Initialize the loading screen
     */
    init() {
        this.setupEventListeners();
        this.initializeParticles();
        this.startPhaseSequence();
    }

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        const soundToggle = document.querySelector('.sound-toggle');
        if (soundToggle) {
            soundToggle.addEventListener('click', () => this.toggleSound());
        }

        // Prevent scroll and interactions
        document.addEventListener('wheel', (e) => e.preventDefault(), { passive: false });
        document.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
    }

    /**
     * Initialize particle positions
     */
    initializeParticles() {
        this.particles.forEach((particle, index) => {
            const angle = (index / this.particles.length) * Math.PI * 2;
            const distance = 80 + Math.random() * 30;
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;
            
            particle.style.setProperty('--tx', `${x}px`);
            particle.style.setProperty('--ty', `${y}px`);
        });
    }

    /**
     * Start the phase sequence
     */
    startPhaseSequence() {
        this.transitionToPhase('welcome');
    }

    /**
     * Transition to a specific phase
     */
    transitionToPhase(phaseName) {
        // Get current and target phase elements
        const currentPhaseEl = document.querySelector(`.${this.currentPhase}-phase`);
        const targetPhaseEl = document.querySelector(`.${phaseName}-phase`);

        if (!targetPhaseEl) return;

        // Exit current phase
        if (currentPhaseEl && this.currentPhase !== phaseName) {
            currentPhaseEl.classList.remove('active-phase');
            if (currentPhaseEl.classList.contains('welcome-phase')) {
                currentPhaseEl.classList.add('exiting');
            }
        }

        // Enter target phase
        this.currentPhase = phaseName;
        targetPhaseEl.classList.add('active-phase');
        targetPhaseEl.classList.remove('exiting');

        // Execute phase-specific logic
        switch (phaseName) {
            case 'welcome':
                this.executeWelcomePhase();
                break;
            case 'scanning':
                this.executeScanningPhase();
                break;
            case 'processing':
                this.executeProcessingPhase();
                break;
            case 'transition':
                this.executeTransitionPhase();
                break;
        }

        // Schedule next phase
        const duration = this.phaseTimings[phaseName];
        const nextPhaseIndex = this.phases.indexOf(phaseName) + 1;
        
        if (nextPhaseIndex < this.phases.length) {
            setTimeout(() => {
                this.transitionToPhase(this.phases[nextPhaseIndex]);
            }, duration);
        }
    }

    /**
     * Execute welcome phase logic
     */
    executeWelcomePhase() {
        // Play subtle entrance animation
        this.playSound('welcome');
        
        // Animate brand elements
        const brandLogo = document.querySelector('.brand-logo');
        if (brandLogo) {
            brandLogo.style.animation = 'logo-spin 3s linear infinite';
        }
    }

    /**
     * Execute scanning phase logic
     */
    executeScanningPhase() {
        this.playSound('scan');
        
        // Animate scanning lines
        const scanLines = document.querySelectorAll('.scan-line');
        scanLines.forEach((line, index) => {
            line.style.animation = `scan-animate 2s ease-in-out infinite`;
            line.style.animationDelay = `${index * 0.3}s`;
        });

        // Animate orbs
        const orbs = document.querySelectorAll('.orb');
        orbs.forEach((orb, index) => {
            const duration = 6 + index * 2;
            const direction = index % 2 === 0 ? 'normal' : 'reverse';
            orb.style.animation = `orbit-${index + 1} ${duration}s linear infinite ${direction === 'reverse' ? 'reverse' : ''}`;
        });

        // Animate particles
        this.animateParticles();
    }

    /**
     * Execute processing phase logic
     */
    executeProcessingPhase() {
        this.playSound('process');
        
        // Animate progress bar
        this.animateProgressBar();
        
        // Update step indicators
        this.updateStepIndicators();
    }

    /**
     * Execute transition phase logic
     */
    executeTransitionPhase() {
        this.playSound('ready');
        
        // Final glow effect
        const readyDot = document.querySelector('.ready-dot');
        if (readyDot) {
            readyDot.style.animation = 'ready-dot-glow 1.5s ease-in-out infinite';
        }

        // Schedule redirect to gender selection
        setTimeout(() => {
            this.completeLoading();
        }, this.phaseTimings.transition);
    }

    /**
     * Animate progress bar with realistic progression
     */
    animateProgressBar() {
        const progressFill = document.querySelector('.progress-fill');
        const percentNumber = document.querySelector('.percent-number');
        
        if (!progressFill || !percentNumber) return;

        let currentProgress = 0;
        const targetProgress = 100;
        const duration = this.phaseTimings.processing;
        const startTime = Date.now();

        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min((elapsed / duration) * targetProgress, targetProgress);

            // Easing function for natural progression
            const easeProgress = this.easeOutQuart(progress / 100) * 100;
            
            progressFill.style.width = `${easeProgress}%`;
            percentNumber.textContent = Math.floor(easeProgress);

            if (progress < targetProgress) {
                requestAnimationFrame(animate);
            } else {
                progressFill.style.width = '100%';
                percentNumber.textContent = '100';
            }
        };

        animate();
    }

    /**
     * Update step indicators during progress
     */
    updateStepIndicators() {
        const steps = document.querySelectorAll('.step');
        const duration = this.phaseTimings.processing;
        const stepDuration = duration / steps.length;

        steps.forEach((step, index) => {
            const delay = index * stepDuration;
            
            setTimeout(() => {
                step.classList.add('active');
                step.classList.remove('completed');
            }, delay);

            setTimeout(() => {
                step.classList.remove('active');
                step.classList.add('completed');
            }, delay + stepDuration * 0.7);
        });
    }

    /**
     * Animate particles with staggered timing
     */
    animateParticles() {
        this.particles.forEach((particle, index) => {
            const delay = index * 0.3;
            particle.style.animation = `particle-float ${4 + index}s ease-in-out infinite`;
            particle.style.animationDelay = `${delay}s`;
        });
    }

    /**
     * Toggle sound
     */
    toggleSound() {
        const soundToggle = document.querySelector('.sound-toggle');
        this.soundEnabled = !this.soundEnabled;
        
        if (soundToggle) {
            soundToggle.classList.toggle('muted');
        }
    }

    /**
     * Play sound effect (placeholder for actual audio)
     */
    playSound(type) {
        if (!this.soundEnabled) return;

        // In production, replace with actual audio playback
        console.log(`Sound: ${type}`);

        // Example implementation:
        // const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        // this.playTone(audioContext, type);
    }

    /**
     * Generate sound tone (optional)
     */
    playTone(audioContext, type) {
        const notes = {
            welcome: 440,   // A4
            scan: 523,      // C5
            process: 587,   // D5
            ready: 659      // E5
        };

        const frequency = notes[type] || 440;
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    }

    /**
     * Easing function for progress animation
     */
    easeOutQuart(t) {
        return 1 - Math.pow(1 - t, 4);
    }

    /**
     * Complete loading and redirect
     */
    completeLoading() {
        // Add final animation
        const container = document.querySelector('.loading-container');
        if (container) {
            container.style.animation = 'fade-out 0.8s ease-out forwards';
        }

        // Redirect after animation
        setTimeout(() => {
            // In production, redirect to gender selection screen
            // window.location.href = '/gender-selection';
            
            // For now, log completion
            console.log('Loading complete! Redirecting to gender selection...');
            
            // Simulate redirect
            this.redirectToGenderSelection();
        }, 800);
    }

    /**
     * Redirect to gender selection screen
     */
    redirectToGenderSelection() {
        // This would be replaced with actual navigation
        console.log('Navigate to: /gender-selection');
    }

    /**
     * Reset loading screen
     */
    reset() {
        this.currentPhase = 'welcome';
        this.animationState = {
            progress: 0,
            currentStep: 0,
            isAnimating: false
        };
        this.startPhaseSequence();
    }
}

// ============ HELPER ANIMATIONS ============

// Add fade-out animation to stylesheet if not present
const style = document.createElement('style');
style.textContent = `
    @keyframes fade-out {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }

    .loading-container.completed {
        animation: fade-out 0.8s ease-out forwards;
    }
`;
document.head.appendChild(style);

// ============ INITIALIZE ============

// Start the loading screen when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.loadingScreen = new LoadingScreenController();
    });
} else {
    window.loadingScreen = new LoadingScreenController();
}

// Export for use in React (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = LoadingScreenController;
}
