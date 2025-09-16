// Professional CAD/CAE Presentation Interactive Features
class PresentationSlide {
  constructor() {
    this.init();
    this.setupEventListeners();
    this.startAnimationSequence();
  }

  init() {
    this.slide = document.querySelector('.presentation-slide');
    this.workflowSteps = document.querySelectorAll('.step');
    this.metricRows = document.querySelectorAll('.metric-row[data-metric]');
    this.benefitCards =
        document.querySelectorAll('.benefit-card[data-benefit]');
    this.roiStats = document.querySelectorAll('.roi-stat');
    this.ctaButtons = document.querySelectorAll('.cta-btn');

    // Animation state
    this.animationQueue = [];
    this.isAnimating = false;
  }

  setupEventListeners() {
    // Workflow step interactions
    this.workflowSteps.forEach((step, index) => {
      step.addEventListener('mouseenter',
                            () => this.highlightStep(step, index));
      step.addEventListener('mouseleave', () => this.unhighlightStep(step));
      step.addEventListener('click', () => this.showStepDetails(step, index));
    });

    // Metrics row interactions
    this.metricRows.forEach((row) => {
      row.addEventListener('mouseenter', () => this.highlightMetric(row));
      row.addEventListener('mouseleave', () => this.unhighlightMetric(row));
      row.addEventListener('click', () => this.showMetricDetails(row));
    });

    // Benefits card interactions
    this.benefitCards.forEach((card) => {
      card.addEventListener('mouseenter', () => this.highlightBenefit(card));
      card.addEventListener('mouseleave', () => this.unhighlightBenefit(card));
      card.addEventListener('click', () => this.showBenefitDetails(card));
    });

    // ROI stats interactions
    this.roiStats.forEach((stat) => {
      stat.addEventListener('mouseenter', () => this.animateROIStat(stat));
    });

    // CTA button interactions
    this.ctaButtons.forEach((button) => {
      button.addEventListener('click', (e) => this.handleCTAClick(e));
      button.addEventListener('mouseenter', () => this.highlightCTA(button));
    });

    // Window load event for final animations
    window.addEventListener('load', () => {
      this.slide.classList.add('loaded');
      this.runSequentialAnimations();
    });

    // Add keyboard navigation
    document.addEventListener('keydown', (e) => this.handleKeyNavigation(e));
  }

  // Animation sequence on load
  startAnimationSequence() {
    const sections = document.querySelectorAll('.slide-main > section');

    sections.forEach((section, index) => {
      setTimeout(() => {
        section.style.opacity = '1';
        section.style.transform = 'translateY(0)';
      }, (index + 1) * 200);
    });
  }

  runSequentialAnimations() {
    // Animate workflow steps sequentially
    this.workflowSteps.forEach((step, index) => {
      setTimeout(() => {
        step.classList.add('animate-in');
        step.style.animationDelay = `${index * 0.1}s`;
      }, 500 + (index * 100));
    });

    // Animate benefit cards
    this.benefitCards.forEach((card, index) => {
      setTimeout(() => {
        card.classList.add('animate-in');
        card.style.animationDelay = `${index * 0.15}s`;
      }, 1000 + (index * 150));
    });
  }

  // Workflow step interactions
  highlightStep(step, index) {
    step.style.transform = 'translateX(8px) scale(1.02)';
    step.style.boxShadow = '0 8px 25px rgba(33, 128, 141, 0.15)';
    step.style.borderLeft = '4px solid var(--color-primary)';

    // Add tooltip or additional info
    this.showStepTooltip(step, index);
  }

  unhighlightStep(step) {
    step.style.transform = '';
    step.style.boxShadow = '';
    step.style.borderLeft = '';

    this.hideStepTooltip(step);
  }

  showStepTooltip(step, index) {
    const tooltips = [
      'Traditional hand-drawn specifications with potential for errors',
      'External vendor manufacturing with limited control',
      'Physical testing with material costs and time delays',
      'Manual analysis with subjective interpretation',
      'Multiple costly revision cycles averaging 3-5 iterations',
      '3D modeling and simulation reducing physical testing needs',
      'Proposed design changes based on virtual test results',
      'Automated validation ensuring design integrity',
      'Streamlined manufacturing with clear specifications',
      'Single trial success with validated designs'
    ];

    if (!step.querySelector('.tooltip')) {
      const tooltip = document.createElement('div');
      tooltip.className = 'tooltip';
      tooltip.textContent = tooltips[index] || 'Process step information';
      tooltip.style.cssText = `
                position: absolute;
                background: var(--color-charcoal-800);
                color: var(--color-cream-50);
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 12px;
                white-space: nowrap;
                z-index: 1000;
                top: -40px;
                left: 50%;
                transform: translateX(-50%);
                opacity: 0;
                transition: opacity 0.3s ease;
                pointer-events: none;
            `;
      step.style.position = 'relative';
      step.appendChild(tooltip);

      setTimeout(() => tooltip.style.opacity = '1', 10);
    }
  }

  hideStepTooltip(step) {
    const tooltip = step.querySelector('.tooltip');
    if (tooltip) {
      tooltip.style.opacity = '0';
      setTimeout(() => tooltip.remove(), 300);
    }
  }

  showStepDetails(step, index) {
    // Create a detailed overlay for step information
    const stepData = this.getStepDetailData(index);
    this.showDetailModal(stepData);
  }

  // Metrics interactions
  highlightMetric(row) {
    row.style.background = 'var(--color-bg-1)';
    row.style.transform = 'scale(1.03)';

    const improvement = row.querySelector('.improvement');
    if (improvement) {
      improvement.style.animation = 'pulse 0.6s ease-in-out infinite';
    }
  }

  unhighlightMetric(row) {
    row.style.background = '';
    row.style.transform = '';

    const improvement = row.querySelector('.improvement');
    if (improvement) {
      improvement.style.animation = '';
    }
  }

  showMetricDetails(row) {
    const metric = row.dataset.metric;
    const metricDetails = {
      cost : {
        title : 'Cost Optimization',
        detail :
            '~30% reduction through eliminated rework, reduced material waste, and optimized vendor relationships (based on published industry analyses)',
        breakdown : [
          'Material savings: ~25%', 'Rework elimination: ~40%',
          'Vendor optimization: ~20%'
        ]
      },
      time : {
        title : 'Time Acceleration',
        detail :
            '~50% faster delivery through parallel processing and virtual validation (based on published industry analyses)',
        breakdown : [
          'Design validation: ~60% faster', 'Manufacturing prep: ~40% faster',
          'Trial reduction: ~70% faster'
        ]
      },
      cycles : {
        title : 'Revision Efficiency',
        detail :
            'From 3-5 cycles to 1-2 cycles through upfront simulation and validation (based on published industry analyses) ',
        breakdown : [
          'First-time success: ~80%', 'Minor revisions: ~15%',
          'Major revisions: ~5%'
        ]
      },
      quality : {
        title : 'Quality Enhancement',
        detail :
            'Consistent, predictable results through simulation-driven design validation (based on published industry analyses)',
        breakdown : [
          'Defect reduction: ~90%', 'Performance predictability: ~95%',
          'Customer satisfaction: ~40% rise'
        ]
      }
    };

    if (metricDetails[metric]) {
      this.showDetailModal(metricDetails[metric]);
    }
  }

  // Benefits interactions
  highlightBenefit(card) {
    card.style.transform = 'translateY(-6px) scale(1.05)';
    card.style.background = 'var(--color-bg-1)';

    const icon = card.querySelector('.benefit-icon i');
    if (icon) {
      icon.style.animation = 'bounce 0.6s ease-in-out';
    }
  }

  unhighlightBenefit(card) {
    card.style.transform = '';
    card.style.background = '';

    const icon = card.querySelector('.benefit-icon i');
    if (icon) {
      icon.style.animation = '';
    }
  }

  showBenefitDetails(card) {
    const benefit = card.dataset.benefit;
    const benefitDetails = {
      speed : {
        title : 'Accelerated R&D Cycles',
        detail :
            'Reduce development time from months to weeks through virtual prototyping and parallel design processes',
        impact : 'Enable faster market response and competitive advantage'
      },
      waste : {
        title : 'Material Waste Reduction',
        detail :
            'Eliminate costly physical prototypes through accurate simulation and virtual testing',
        impact : 'Significant cost savings and environmental benefits'
      },
      collaboration : {
        title : 'Enhanced Vendor Collaboration',
        detail :
            'Provide clear, detailed specifications and 3D models to manufacturing partners',
        impact : 'Reduced communication gaps and manufacturing errors'
      },
      competitive : {
        title : 'Market Competitive Edge',
        detail :
            'Superior product quality and faster time-to-market through advanced design tools',
        impact : 'Increased market share and customer satisfaction'
      }
    };

    if (benefitDetails[benefit]) {
      this.showDetailModal(benefitDetails[benefit]);
    }
  }

  // ROI animation
  animateROIStat(stat) {
    const number = stat.querySelector('.roi-number');
    if (number) {
      const finalValue = number.textContent;
      const numericValue = parseInt(finalValue);

      let currentValue = 0;
      const increment = numericValue / 20;
      const interval = setInterval(() => {
        currentValue += increment;
        if (currentValue >= numericValue) {
          number.textContent = finalValue;
          clearInterval(interval);
        } else {
          number.textContent = Math.floor(currentValue) + '%';
        }
      }, 50);
    }
  }

  // CTA interactions
  handleCTAClick(event) {
    const button = event.target.closest('.cta-btn');
    const action = button.dataset.action;

    button.style.transform = 'scale(0.95)';
    setTimeout(() => button.style.transform = '', 150);

    if (action === 'approve') {
      this.handleApproval();
    } else if (action === 'discuss') {
      this.handleDiscussion();
    }
  }

  highlightCTA(button) {
    button.style.transform = 'translateY(-3px)';
    button.style.boxShadow = '0 12px 35px rgba(33, 128, 141, 0.3)';
  }

  handleApproval() {
    // Show approval confirmation
    this.showNotification(
        'Implementation approval initiated! Next steps will be scheduled.',
        'success');
  }

  handleDiscussion() {
    // Show discussion scheduling
    this.showNotification(
        'Discussion scheduled! Meeting invitation will be sent shortly.',
        'info');
  }

  // Utility methods
  showDetailModal(data) {
    // Create and show modal with detailed information
    const modal = document.createElement('div');
    modal.className = 'detail-modal';
    modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>${data.title}</h3>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <p>${data.detail}</p>
                        ${
        data.breakdown
            ? `
                            <ul class="breakdown-list">
                                ${
                  data.breakdown.map(item => `<li>${item}</li>`).join('')}
                            </ul>
                        `
            : ''}
                        ${
        data.impact ? `<div class="impact"><strong>Impact:</strong> ${
                          data.impact}</div>`
                    : ''}
                    </div>
                </div>
            </div>
        `;

    modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;

    const modalStyle = document.createElement('style');
    modalStyle.textContent = `
            .detail-modal .modal-overlay {
                background: rgba(0, 0, 0, 0.5);
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 20px;
            }
            .detail-modal .modal-content {
                background: var(--color-surface);
                border-radius: var(--radius-lg);
                max-width: 600px;
                width: 100%;
                box-shadow: var(--shadow-lg);
                transform: scale(0.9);
                transition: transform 0.3s ease;
            }
            .detail-modal .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 20px;
                border-bottom: 1px solid var(--color-border);
            }
            .detail-modal .modal-header h3 {
                margin: 0;
                color: var(--color-text);
            }
            .detail-modal .modal-close {
                background: none;
                border: none;
                font-size: 24px;
                cursor: pointer;
                color: var(--color-text-secondary);
                transition: color 0.2s ease;
            }
            .detail-modal .modal-close:hover {
                color: var(--color-text);
            }
            .detail-modal .modal-body {
                padding: 20px;
            }
            .detail-modal .breakdown-list {
                margin: 16px 0;
                padding-left: 20px;
            }
            .detail-modal .breakdown-list li {
                margin-bottom: 8px;
                color: var(--color-text-secondary);
            }
            .detail-modal .impact {
                margin-top: 16px;
                padding: 12px;
                background: var(--color-bg-3);
                border-radius: var(--radius-base);
                color: var(--color-text);
            }
        `;

    document.head.appendChild(modalStyle);
    document.body.appendChild(modal);

    setTimeout(() => {
      modal.style.opacity = '1';
      modal.querySelector('.modal-content').style.transform = 'scale(1)';
    }, 10);

    // Close modal functionality
    const closeModal = () => {
      modal.style.opacity = '0';
      setTimeout(() => {
        document.body.removeChild(modal);
        document.head.removeChild(modalStyle);
      }, 300);
    };

    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.querySelector('.modal-overlay').addEventListener('click', (e) => {
      if (e.target === modal.querySelector('.modal-overlay')) {
        closeModal();
      }
    });
  }

  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.textContent = message;
    notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 16px 20px;
            background: var(--color-${
        type === 'success' ? 'success' : 'primary'});
            color: var(--color-btn-primary-text);
            border-radius: var(--radius-base);
            box-shadow: var(--shadow-lg);
            z-index: 10001;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            max-width: 300px;
        `;

    document.body.appendChild(notification);

    setTimeout(() => notification.style.transform = 'translateX(0)', 10);
    setTimeout(() => {
      notification.style.transform = 'translateX(400px)';
      setTimeout(() => document.body.removeChild(notification), 300);
    }, 3000);
  }

  getStepDetailData(index) {
    const stepDetails = [
      {
        title : 'Manual Drawing Process',
        detail :
            'Traditional 2D drawings with potential for interpretation errors and incomplete specifications.'
      },
      {
        title : 'Vendor Manufacturing',
        detail :
            'External manufacturing with limited design control and communication challenges.'
      },
      {
        title : 'Physical Trial Run',
        detail :
            'Costly physical prototyping and testing with material waste and time delays.'
      },
      {
        title : 'Manual Analysis',
        detail :
            'Subjective analysis methods with potential for human error and inconsistent results.'
      },
      {
        title : 'Revision Cycles',
        detail :
            'Multiple costly iterations averaging 3-5 cycles before acceptable results.'
      },
      {
        title : '3D CAD Modeling and CAE Simulation',
        detail :
            'Precise digital modeling with accurate specifications and visual validation. Virtual testing and validation reducing need for physical prototypes.'
      },
      {
        title : 'Design Recovery',
        detail :
            'After 3D CAD modeling and CAE simulation, any necessary design changes are proposed based on virtual test results. Iterate designs digitally to optimize performance before physical prototyping.'
      },
      {
        title : 'Design Validation',
        detail :
            'Automated verification ensuring design meets all requirements before manufacturing.'
      },
      {
        title : 'Optimized Manufacturing',
        detail :
            'Clear specifications and vendor collaboration for first-time success.'
      },
      {
        title : 'Single Trial Success',
        detail :
            'Validated designs typically succeed in first or second trial run.'
      }
    ];

    return stepDetails[index] ||
           {title : 'Process Step', detail : 'Process step information'};
  }

  handleKeyNavigation(event) {
    if (event.key === 'Escape') {
      const modal = document.querySelector('.detail-modal');
      if (modal) {
        modal.querySelector('.modal-close').click();
      }
    }
  }
}

// Initialize the presentation when DOM is loaded
document.addEventListener('DOMContentLoaded',
                          () => { new PresentationSlide(); });

// Add some additional professional touches
document.addEventListener('DOMContentLoaded', () => {
  // Add subtle parallax effect to background
  let ticking = false;

  function updateParallax() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.slide-main > section');

    parallaxElements.forEach((element, index) => {
      const speed = 0.5 + (index * 0.1);
      element.style.transform = `translateY(${scrolled * speed * 0.1}px)`;
    });

    ticking = false;
  }

  function requestTick() {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }

  window.addEventListener('scroll', requestTick);

  // Add loading state management
  setTimeout(() => { document.body.classList.add('loaded'); }, 100);
});