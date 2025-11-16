// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Charts
    initEnrollmentChart();
    initAttendanceChart();
    initGradeChart();
    
    // Navigation active state
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            navLinks.forEach(l => l.parentElement.classList.remove('active'));
            this.parentElement.classList.add('active');
            
            // Update page title based on selection
            const pageTitle = this.textContent.trim();
            document.querySelector('.header h1').textContent = pageTitle;
            document.querySelector('.header p').textContent = getPageDescription(pageTitle);
        });
    });
    
    // Quick action buttons
    const actionButtons = document.querySelectorAll('.action-btn');
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.querySelector('span').textContent;
            showNotification(`Action initiated: ${action}`);
        });
    });
    
    // Logout button
    document.querySelector('.logout-btn').addEventListener('click', function() {
        if (confirm('Are you sure you want to logout?')) {
            showNotification('Logout successful. Redirecting...');
            // In a real app, this would redirect to login page
        }
    });
    
    // Notification bell
    document.querySelector('.notifications').addEventListener('click', function() {
        showNotification('You have 3 new notifications');
        this.querySelector('.notification-badge').style.display = 'none';
    });
});

// Initialize Enrollment Trends Chart
function initEnrollmentChart() {
    const ctx = document.getElementById('enrollmentChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Fall 2021', 'Spring 2022', 'Fall 2022', 'Spring 2023', 'Fall 2023', 'Spring 2024'],
            datasets: [{
                label: 'Student Enrollment',
                data: [2450, 2580, 2720, 2840, 2950, 2847],
                borderColor: '#4361ee',
                backgroundColor: 'rgba(67, 97, 238, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    grid: {
                        drawBorder: false
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Initialize Attendance Chart
function initAttendanceChart() {
    const ctx = document.getElementById('attendanceChart').getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Present (75-100%)', 'Moderate (50-75%)', 'Low (<50%)'],
            datasets: [{
                data: [65, 25, 10],
                backgroundColor: [
                    '#38b000',
                    '#ffaa00',
                    '#e63946'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            },
            cutout: '70%'
        }
    });
}

// Initialize Grade Distribution Chart
function initGradeChart() {
    const ctx = document.getElementById('gradeChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['A', 'B', 'C', 'D', 'F'],
            datasets: [{
                label: 'Number of Students',
                data: [450, 620, 580, 320, 150],
                backgroundColor: [
                    '#38b000',
                    '#4cc9f0',
                    '#ffaa00',
                    '#ff6b00',
                    '#e63946'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        drawBorder: false
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Get page description based on title
function getPageDescription(title) {
    const descriptions = {
        'Dashboard': 'Welcome back! Here\'s an overview of university operations.',
        'User Management': 'Manage students, faculty, and staff accounts.',
        'Course Management': 'Create and manage courses.',
        'Semester & Calendar': 'Manage academic sessions and schedules.',
        'Attendance': 'Centralized attendance tracking.',
        'Grades & Reports': 'Manage results and generate performance insights.',
        'Data Export': 'Export system data for compliance or backup.',
        'Announcements': 'Publish updates across the system.',
        'Settings': 'Configure the portal and manage roles/permissions.'
    };
    
    return descriptions[title] || 'Manage your university operations efficiently.';
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <div class="notification-content">
            <p>${message}</p>
        </div>
    `;
    
    // Add styles for notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        border-left: 4px solid #4361ee;
        animation: slideIn 0.3s ease;
    `;
    
    // Add animation keyframes
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Mobile menu toggle (for smaller screens)
function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.style.transform = sidebar.style.transform === 'translateX(0px)' ? 
        'translateX(-100%)' : 'translateX(0px)';
}

// Add mobile menu toggle button for small screens
window.addEventListener('resize', function() {
    if (window.innerWidth <= 576) {
        if (!document.querySelector('.mobile-menu-toggle')) {
            const toggleBtn = document.createElement('button');
            toggleBtn.className = 'mobile-menu-toggle';
            toggleBtn.innerHTML = '<i class="fas fa-bars"></i>';
            toggleBtn.style.cssText = `
                position: fixed;
                top: 20px;
                left: 20px;
                z-index: 101;
                background: var(--primary);
                color: white;
                border: none;
                border-radius: 5px;
                width: 40px;
                height: 40px;
                font-size: 18px;
                cursor: pointer;
            `;
            toggleBtn.addEventListener('click', toggleMobileMenu);
            document.body.appendChild(toggleBtn);
        }
    } else {
        const toggleBtn = document.querySelector('.mobile-menu-toggle');
        if (toggleBtn) {
            toggleBtn.remove();
        }
        document.querySelector('.sidebar').style.transform = 'translateX(0)';
    }
});

// Trigger resize event to check initial screen size
window.dispatchEvent(new Event('resize'));