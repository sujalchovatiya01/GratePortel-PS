// Student Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all dashboard functionality
    stInitDashboard();
});

function stInitDashboard() {
    // Update date and time
    stUpdateDateTime();
    setInterval(stUpdateDateTime, 60000); // Update every minute

    // Initialize overlay functionality
    stInitOverlays();

    // Initialize progress animations
    stInitProgressAnimations();

    // Add card hover effects
    stInitCardInteractions();

    // Add sample data (in real app, this would come from backend)
    stLoadSampleData();
}

// Update current date and time
function stUpdateDateTime() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    const datetimeElement = document.getElementById('st-datetime');
    if (datetimeElement) {
        datetimeElement.textContent = now.toLocaleDateString('en-US', options);
    }
}

// Initialize overlay functionality
function stInitOverlays() {
    // Profile card click to open profile overlay
    const profileCard = document.querySelector('.st-profile-card');
    if (profileCard) {
        profileCard.addEventListener('click', function(e) {
            if (!e.target.closest('.st-profile-actions')) {
                stShowOverlay('st-profile-overlay');
            }
        });
    }

    // Card buttons with data-overlay attribute
    const overlayButtons = document.querySelectorAll('[data-overlay]');
    overlayButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const overlayId = this.getAttribute('data-overlay');
            stShowOverlay(overlayId);
        });
    });

    // Close overlay buttons
    const closeButtons = document.querySelectorAll('.st-close-overlay, .st-cancel-btn');
    closeButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            stHideAllOverlays();
        });
    });

    // Close overlay when clicking outside content
    const overlays = document.querySelectorAll('.st-overlay');
    overlays.forEach(overlay => {
        overlay.addEventListener('click', function(e) {
            if (e.target === this) {
                stHideAllOverlays();
            }
        });
    });

    // Close overlay with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            stHideAllOverlays();
        }
    });

    // Form submissions
    const forms = document.querySelectorAll('.st-profile-form, .st-password-form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            stHandleFormSubmit(this);
        });
    });

    // Download buttons in resources
    const downloadButtons = document.querySelectorAll('.st-download-btn');
    downloadButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const resourceText = this.closest('.st-resource-item').querySelector('span').textContent;
            stShowNotification(`Downloading: ${resourceText}`, 'info');
        });
    });

    // Message items click
    const messageItems = document.querySelectorAll('.st-message-item');
    messageItems.forEach(item => {
        item.addEventListener('click', function() {
            this.classList.remove('st-unread');
            stShowNotification('Opening message...', 'info');
        });
    });
}

// Show specific overlay
function stShowOverlay(overlayId) {
    // Hide all overlays first
    stHideAllOverlays();
    
    // Show the requested overlay
    const overlay = document.getElementById(overlayId);
    if (overlay) {
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        
        // Add specific initialization for different overlays
        switch(overlayId) {
            case 'st-grades-overlay':
                stInitializeGradesOverlay();
                break;
            case 'st-attendance-overlay':
                stInitializeAttendanceOverlay();
                break;
            case 'st-assignments-overlay':
                stInitializeAssignmentsOverlay();
                break;
        }
    }
}

// Hide all overlays
function stHideAllOverlays() {
    const overlays = document.querySelectorAll('.st-overlay');
    overlays.forEach(overlay => {
        overlay.classList.remove('active');
    });
    document.body.style.overflow = ''; // Restore scrolling
}

// Initialize grades overlay with animations
function stInitializeGradesOverlay() {
    const gradeItems = document.querySelectorAll('.st-grade-item');
    gradeItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        item.style.animation = 'st-slideIn 0.5s ease forwards';
    });
}

// Initialize attendance overlay
function stInitializeAttendanceOverlay() {
    const attendanceStats = document.querySelectorAll('.st-attendance-stat');
    attendanceStats.forEach((stat, index) => {
        stat.style.animationDelay = `${index * 0.2}s`;
        stat.style.animation = 'st-slideIn 0.6s ease forwards';
    });
}

// Initialize assignments overlay
function stInitializeAssignmentsOverlay() {
    const assignmentItems = document.querySelectorAll('.st-assignment-item');
    assignmentItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.15}s`;
        item.style.animation = 'st-slideIn 0.5s ease forwards';
    });
}

// Handle form submissions
function stHandleFormSubmit(form) {
    const formData = new FormData(form);
    const formType = form.classList.contains('st-profile-form') ? 'profile' : 'password';
    
    // Basic validation
    if (formType === 'password') {
        const newPassword = document.getElementById('st-new-password').value;
        const confirmPassword = document.getElementById('st-confirm-password').value;
        
        if (newPassword !== confirmPassword) {
            stShowNotification('Passwords do not match!', 'error');
            return;
        }
        
        if (newPassword.length < 8) {
            stShowNotification('Password must be at least 8 characters long!', 'error');
            return;
        }
    }
    
    // Simulate form submission
    stShowNotification(`Updating ${formType} information...`, 'info');
    
    setTimeout(() => {
        stShowNotification(`${formType.charAt(0).toUpperCase() + formType.slice(1)} updated successfully!`, 'success');
        stHideAllOverlays();
        
        // In a real application, you would update the UI with the new data
        if (formType === 'profile') {
            // Update profile information in the UI
            const nameInput = document.getElementById('st-edit-name');
            const emailInput = document.getElementById('st-edit-email');
            
            if (nameInput && emailInput) {
                document.querySelector('.st-student-name').textContent = nameInput.value;
                document.querySelector('.st-profile-info h3').textContent = nameInput.value;
                document.querySelector('.st-detail-item:nth-child(1) span').textContent = emailInput.value;
            }
        }
    }, 1500);
}

// Initialize progress animations
function stInitProgressAnimations() {
    const progressCircles = document.querySelectorAll('.st-circle-progress');
    
    progressCircles.forEach(circle => {
        const percent = circle.getAttribute('data-percent');
        if (percent) {
            // Animate the progress circle
            circle.style.background = `conic-gradient(var(--st-primary-color) ${percent}%, var(--st-border-color) 0%)`;
            
            // Animate the percentage counter
            stAnimateValue(circle.querySelector('.st-progress-value'), 0, parseInt(percent), 1000);
        }
    });

    // Animate stat numbers
    const statValues = document.querySelectorAll('.st-gpa-value, .st-credits-value, .st-courses-value');
    statValues.forEach(stat => {
        const targetValue = stat.classList.contains('st-gpa-value') ? 
            parseFloat(stat.textContent) : parseInt(stat.textContent);
        if (!isNaN(targetValue)) {
            stAnimateValue(stat, 0, targetValue, 1000);
        }
    });
}

// Animate number counting
function stAnimateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = progress * (end - start) + start;
        
        if (element.classList.contains('st-gpa-value')) {
            element.textContent = value.toFixed(2);
        } else {
            element.textContent = Math.floor(value);
        }
        
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Card interactions and animations
function stInitCardInteractions() {
    const cards = document.querySelectorAll('.st-card');
    
    cards.forEach(card => {
        // Add click event to entire card
        card.addEventListener('click', function(e) {
            if (!e.target.classList.contains('st-card-btn')) {
                const button = this.querySelector('.st-card-btn');
                if (button) {
                    const overlayId = button.getAttribute('data-overlay');
                    if (overlayId) {
                        stShowOverlay(overlayId);
                    }
                }
            }
        });

        // Add ripple effect to cards
        card.addEventListener('click', function(e) {
            stCreateRipple(e, this);
        });
    });
}

// Ripple effect for cards
function stCreateRipple(event, element) {
    const ripple = document.createElement('span');
    const diameter = Math.max(element.clientWidth, element.clientHeight);
    const radius = diameter / 2;

    ripple.style.width = ripple.style.height = `${diameter}px`;
    ripple.style.left = `${event.clientX - element.getBoundingClientRect().left - radius}px`;
    ripple.style.top = `${event.clientY - element.getBoundingClientRect().top - radius}px`;
    ripple.classList.add('st-ripple');

    // Remove existing ripples
    const existingRipples = element.querySelectorAll('.st-ripple');
    existingRipples.forEach(ripple => ripple.remove());

    element.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Show notification
function stShowNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.st-notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create new notification
    const notification = document.createElement('div');
    notification.className = `st-notification st-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="st-notification-close">&times;</button>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--st-bg-white);
        color: var(--st-text-dark);
        padding: 1rem 1.5rem;
        border-radius: var(--st-radius);
        box-shadow: var(--st-shadow-lg);
        z-index: 10001;
        display: flex;
        align-items: center;
        gap: 1rem;
        border-left: 4px solid var(--st-primary-color);
        animation: st-slideInRight 0.3s ease;
        max-width: 400px;
    `;

    // Style based on type
    if (type === 'success') {
        notification.style.borderLeftColor = 'var(--st-success-color)';
    } else if (type === 'error') {
        notification.style.borderLeftColor = 'var(--st-danger-color)';
    } else if (type === 'warning') {
        notification.style.borderLeftColor = 'var(--st-warning-color)';
    }

    // Close button
    const closeBtn = notification.querySelector('.st-notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        font-size: 1.25rem;
        cursor: pointer;
        color: var(--st-text-light);
        padding: 0;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;

    closeBtn.addEventListener('click', () => {
        notification.remove();
    });

    document.body.appendChild(notification);

    // Auto remove after 4 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 4000);
}

// Load sample data (simulating backend data)
function stLoadSampleData() {
    // This would typically be populated from Django template variables
    // For demo purposes, we're simulating dynamic data updates
    
    // Simulate real-time updates
    setInterval(() => {
        stUpdateLiveData();
    }, 30000); // Update every 30 seconds
}

// Simulate live data updates
function stUpdateLiveData() {
    // Randomly update some metrics for demo purposes
    const activities = [
        "New assignment posted: Web Development Project",
        "Grade updated: Software Engineering - A-",
        "Class reminder: Algorithms Lecture tomorrow",
        "Resource added: Machine Learning Notes",
        "Attendance marked: Computer Networks Lab",
        "Announcement: Campus event next week",
        "Assignment graded: Database Design - B+",
        "New message from Course Coordinator"
    ];
    
    // Occasionally add a new activity
    if (Math.random() > 0.7) {
        const randomActivity = activities[Math.floor(Math.random() * activities.length)];
        stAddNewActivity(randomActivity);
    }
}

// Add new activity to the list
function stAddNewActivity(activityText) {
    const activitiesList = document.querySelector('.st-activities-list');
    if (activitiesList) {
        const activityItem = document.createElement('div');
        activityItem.className = 'st-activity-item';
        
        // Determine icon based on activity type
        let iconClass = 'st-message';
        let icon = 'fas fa-bell';
        
        if (activityText.includes('assignment') || activityText.includes('Assignment')) {
            iconClass = 'st-submitted';
            icon = 'fas fa-tasks';
        } else if (activityText.includes('grade') || activityText.includes('graded')) {
            iconClass = 'st-grade';
            icon = 'fas fa-star';
        } else if (activityText.includes('attendance') || activityText.includes('Attended')) {
            iconClass = 'st-attendance';
            icon = 'fas fa-user-check';
        }
        
        activityItem.innerHTML = `
            <div class="st-activity-icon ${iconClass}">
                <i class="${icon}"></i>
            </div>
            <div class="st-activity-content">
                <p>${activityText}</p>
                <span class="st-activity-time">Just now</span>
            </div>
        `;
        
        // Add at the top with animation
        activityItem.style.opacity = '0';
        activityItem.style.transform = 'translateX(-20px)';
        activitiesList.insertBefore(activityItem, activitiesList.firstChild);
        
        // Animate in
        setTimeout(() => {
            activityItem.style.transition = 'all 0.3s ease';
            activityItem.style.opacity = '1';
            activityItem.style.transform = 'translateX(0)';
        }, 10);
        
        // Remove oldest activity if more than 6 items
        const allActivities = activitiesList.querySelectorAll('.st-activity-item');
        if (allActivities.length > 6) {
            const oldestActivity = allActivities[allActivities.length - 1];
            oldestActivity.style.transition = 'all 0.3s ease';
            oldestActivity.style.opacity = '0';
            oldestActivity.style.transform = 'translateX(20px)';
            setTimeout(() => {
                if (oldestActivity.parentNode) {
                    oldestActivity.remove();
                }
            }, 300);
        }
    }
}

// Add CSS for animations
const stStyle = document.createElement('style');
stStyle.textContent = `
    @keyframes st-slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .st-ripple {
        position: absolute;
        border-radius: 50%;
        background-color: rgba(59, 130, 246, 0.3);
        transform: scale(0);
        animation: st-ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes st-ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;

document.head.appendChild(stStyle);

// Error handling for missing elements
window.addEventListener('error', function(e) {
    console.warn('Dashboard component error:', e.error);
});

// Export functions for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        stInitDashboard,
        stUpdateDateTime,
        stShowNotification
    };
}