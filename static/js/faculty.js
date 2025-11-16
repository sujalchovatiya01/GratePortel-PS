// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the dashboard
    initDashboard();
});

// Initialize Dashboard Function
function initDashboard() {
    // Set up event listeners for dashboard cards
    setupDashboardCards();
    
    // Set up event listeners for overlay interactions
    setupOverlayInteractions();
    
    // Set up form interactions
    setupFormInteractions();
}

// Setup Dashboard Cards
function setupDashboardCards() {
    const cardButtons = document.querySelectorAll('.fac-card-btn');
    
    cardButtons.forEach(button => {
        button.addEventListener('click', function() {
            const overlayId = this.getAttribute('data-overlay');
            openOverlay(overlayId);
        });
    });
}

// Setup Overlay Interactions
function setupOverlayInteractions() {
    const overlayBg = document.getElementById('fac-overlay-bg');
    const closeButtons = document.querySelectorAll('.fac-close-overlay, .fac-close-btn');
    
    // Close overlay when clicking on background
    if (overlayBg) {
        overlayBg.addEventListener('click', function() {
            closeAllOverlays();
        });
    }
    
    // Close overlay when clicking on close buttons
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            closeAllOverlays();
        });
    });
    
    // Close overlay with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAllOverlays();
        }
    });
}

// Setup Form Interactions
function setupFormInteractions() {
    // Profile edit functionality
    const editDetailsBtn = document.querySelector('.fac-edit-details-btn');
    const saveChangesBtn = document.querySelector('.fac-save-changes-btn');
    const profileInputs = document.querySelectorAll('#fac-profile-overlay input');
    
    if (editDetailsBtn) {
        editDetailsBtn.addEventListener('click', function() {
            profileInputs.forEach(input => {
                input.removeAttribute('readonly');
                input.style.backgroundColor = 'white';
            });
            
            editDetailsBtn.style.display = 'none';
            saveChangesBtn.style.display = 'inline-block';
        });
    }
    
    if (saveChangesBtn) {
        saveChangesBtn.addEventListener('click', function() {
            profileInputs.forEach(input => {
                input.setAttribute('readonly', 'true');
                input.style.backgroundColor = '#f9f9f9';
            });
            
            saveChangesBtn.style.display = 'none';
            editDetailsBtn.style.display = 'inline-block';
            
            showNotification('Profile updated successfully!', 'success');
        });
    }
    
    // File upload functionality
    const gradeFileInput = document.getElementById('fac-grade-file');
    const fileNameSpan = document.querySelector('.fac-file-name');
    
    if (gradeFileInput && fileNameSpan) {
        gradeFileInput.addEventListener('change', function() {
            if (this.files.length > 0) {
                fileNameSpan.textContent = this.files[0].name;
            } else {
                fileNameSpan.textContent = 'No file chosen';
            }
        });
    }
    
    // Upload button functionality
    const uploadBtn = document.querySelector('.fac-upload-btn');
    if (uploadBtn) {
        uploadBtn.addEventListener('click', function() {
            if (gradeFileInput.files.length > 0) {
                showNotification('Grades uploaded successfully!', 'success');
            } else {
                showNotification('Please select a file to upload', 'error');
            }
        });
    }
    
    // Add student button functionality
    const addStudentBtn = document.querySelector('.fac-add-student-btn');
    if (addStudentBtn) {
        addStudentBtn.addEventListener('click', function() {
            showNotification('Add student functionality would open a form in a real application', 'info');
        });
    }
    
    // Remove student button functionality
    const removeBtns = document.querySelectorAll('.fac-remove-btn');
    removeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const studentRow = this.closest('tr');
            if (studentRow && confirm('Are you sure you want to remove this student?')) {
                studentRow.remove();
                showNotification('Student removed successfully', 'success');
            }
        });
    });
    
    // New assignment button functionality
    const newAssignmentBtn = document.querySelector('.fac-new-assignment-btn');
    if (newAssignmentBtn) {
        newAssignmentBtn.addEventListener('click', function() {
            showNotification('Create new assignment form would open in a real application', 'info');
        });
    }
    
    // View assignment submissions
    const viewBtns = document.querySelectorAll('.fac-view-btn');
    viewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            showNotification('View submissions functionality would open in a real application', 'info');
        });
    });
    
    // Edit assignment
    const editAssignmentBtns = document.querySelectorAll('.fac-edit-btn');
    editAssignmentBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            showNotification('Edit assignment form would open in a real application', 'info');
        });
    });
    
    // Submit attendance functionality
    const submitAttendanceBtn = document.querySelector('.fac-submit-btn');
    if (submitAttendanceBtn) {
        submitAttendanceBtn.addEventListener('click', function() {
            showNotification('Attendance submitted successfully!', 'success');
        });
    }
    
    // Send message functionality
    const sendBtn = document.querySelector('.fac-send-btn');
    const messageInput = document.getElementById('fac-message-text');
    
    if (sendBtn && messageInput) {
        sendBtn.addEventListener('click', sendMessage);
        messageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
}

// Open Overlay Function
function openOverlay(overlayId) {
    const overlay = document.getElementById(overlayId);
    const overlayBg = document.getElementById('fac-overlay-bg');
    
    if (overlay && overlayBg) {
        closeAllOverlays();
        overlayBg.style.display = 'block';
        overlay.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Close All Overlays Function
function closeAllOverlays() {
    const overlays = document.querySelectorAll('.fac-overlay-card');
    const overlayBg = document.getElementById('fac-overlay-bg');
    
    overlays.forEach(overlay => {
        overlay.style.display = 'none';
    });
    
    if (overlayBg) overlayBg.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Send Message Function
function sendMessage() {
    const messageInput = document.getElementById('fac-message-text');
    const messageThread = document.querySelector('.fac-message-thread');
    
    if (messageInput.value.trim() !== '') {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'fac-message sent';
        messageDiv.textContent = messageInput.value;
        
        messageThread.appendChild(messageDiv);
        messageInput.value = '';
        messageThread.scrollTop = messageThread.scrollHeight;
        
        // Simulate a reply after a short delay
        setTimeout(() => {
            const replyDiv = document.createElement('div');
            replyDiv.className = 'fac-message received';
            replyDiv.textContent = 'Thanks for your message. I\'ll get back to you soon.';
            
            messageThread.appendChild(replyDiv);
            messageThread.scrollTop = messageThread.scrollHeight;
        }, 1000);
    }
}

// Show Notification Function
function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.fac-toast');
    if (existingNotification) existingNotification.remove();
    
    const notification = document.createElement('div');
    notification.className = `fac-toast ${type}`;
    notification.textContent = message;
    
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.padding = '12px 20px';
    notification.style.borderRadius = '5px';
    notification.style.color = 'white';
    notification.style.fontWeight = '500';
    notification.style.zIndex = '3000';
    notification.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    notification.style.transition = 'all 0.3s ease';
    notification.style.opacity = '0';
    notification.style.transform = 'translateY(-20px)';
    
    switch(type) {
        case 'success': notification.style.backgroundColor = '#28a745'; break;
        case 'error': notification.style.backgroundColor = '#dc3545'; break;
        case 'warning': notification.style.backgroundColor = '#ffc107'; notification.style.color = '#212529'; break;
        default: notification.style.backgroundColor = '#0D8ABC';
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateY(0)';
    }, 10);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            if (notification.parentNode) notification.parentNode.removeChild(notification);
        }, 300);
    }, 3000);
}