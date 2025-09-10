/**
 * Main JavaScript for FurShield Pet Care Web Application
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initAnimations();
    initNotifications();
    initFormValidation();
    initSliders();
    
    // Show welcome notification after a short delay
    setTimeout(() => {
        showNotification('Welcome to FurShield! Explore our services for your furry friends.', 'info');
    }, 2000);
});

/**
 * Navigation functionality
 */
function initNavigation() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navbar = document.querySelector('.navbar');
    const dropdowns = document.querySelectorAll('.dropdown');

    // Mobile menu toggle
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.querySelector('i').classList.toggle('fa-bars');
            menuToggle.querySelector('i').classList.toggle('fa-times');
        });
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navMenu && navMenu.classList.contains('active') && 
            !navMenu.contains(e.target) && 
            !menuToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            if (menuToggle.querySelector('i.fa-times')) {
                menuToggle.querySelector('i').classList.add('fa-bars');
                menuToggle.querySelector('i').classList.remove('fa-times');
            }
        }
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });

    // Handle dropdowns on mobile
    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('a');
        if (link && window.innerWidth <= 768) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                dropdown.classList.toggle('active');
            });
        }
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Adjust for navbar height
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add active class to current page in navigation
    const currentLocation = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentLocation || 
            (currentLocation.endsWith('/') && link.getAttribute('href') === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/**
 * Animation functionality
 */
function initAnimations() {
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    // Observe all elements with animation classes
    document.querySelectorAll(
        '.animated-text, .animated-image, .feature-card, .step, ' +
        '.testimonial-card, .scroll-animation, .staggered-animation'
    ).forEach(element => {
        observer.observe(element);
    });

    // Add scroll progress indicator
    const scrollProgress = document.createElement('div');
    scrollProgress.className = 'scroll-progress';
    document.body.appendChild(scrollProgress);

    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        scrollProgress.style.width = scrolled + '%';
    });

    // Add scroll down indicator if on home page
    if (window.location.pathname === '/' || 
        window.location.pathname.endsWith('index.html')) {
        const scrollDown = document.createElement('div');
        scrollDown.className = 'scroll-down';
        scrollDown.innerHTML = '<i class="fas fa-chevron-down"></i>';
        document.querySelector('.hero').appendChild(scrollDown);

        scrollDown.addEventListener('click', () => {
            window.scrollTo({
                top: window.innerHeight,
                behavior: 'smooth'
            });
        });
    }
}

/**
 * Notification system
 */
function initNotifications() {
    // Create notification container if it doesn't exist
    if (!document.getElementById('notification')) {
        const notificationDiv = document.createElement('div');
        notificationDiv.id = 'notification';
        notificationDiv.className = 'notification';
        notificationDiv.innerHTML = `
            <div class="notification-content">
                <i class="notification-icon"></i>
                <div class="notification-message"></div>
            </div>
            <button class="notification-close">&times;</button>
        `;
        document.body.appendChild(notificationDiv);
    }

    // Close button functionality
    const notificationClose = document.querySelector('.notification-close');
    if (notificationClose) {
        notificationClose.addEventListener('click', () => {
            hideNotification();
        });
    }
}

/**
 * Show notification
 * @param {string} message - The notification message
 * @param {string} type - Type of notification: 'info', 'success', 'warning', 'error'
 */
function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    if (!notification) return;

    const notificationIcon = notification.querySelector('.notification-icon');
    const notificationMessage = notification.querySelector('.notification-message');

    // Set icon based on type
    let iconClass = 'fas ';
    switch (type) {
        case 'success':
            iconClass += 'fa-check-circle';
            break;
        case 'warning':
            iconClass += 'fa-exclamation-triangle';
            break;
        case 'error':
            iconClass += 'fa-times-circle';
            break;
        default:
            iconClass += 'fa-info-circle';
    }

    notificationIcon.className = 'notification-icon ' + iconClass;
    notificationMessage.textContent = message;
    notification.className = 'notification show ' + type;

    // Auto hide after 5 seconds
    clearTimeout(window.notificationTimeout);
    window.notificationTimeout = setTimeout(() => {
        hideNotification();
    }, 5000);
}

/**
 * Hide notification
 */
function hideNotification() {
    const notification = document.getElementById('notification');
    if (!notification) return;

    notification.classList.add('hide');
    setTimeout(() => {
        notification.classList.remove('show', 'hide', 'success', 'warning', 'error', 'info');
    }, 500);
}

/**
 * Form validation
 */
function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, textarea, select');
        
        // Add floating label functionality
        inputs.forEach(input => {
            if (input.type !== 'checkbox' && input.type !== 'radio' && input.type !== 'submit') {
                // Create wrapper if not exists
                if (!input.parentElement.classList.contains('form-field')) {
                    const wrapper = document.createElement('div');
                    wrapper.className = 'form-field';
                    input.parentNode.insertBefore(wrapper, input);
                    wrapper.appendChild(input);
                    
                    // Add label if not exists
                    if (!input.previousElementSibling || !input.previousElementSibling.tagName === 'LABEL') {
                        const label = document.createElement('label');
                        label.setAttribute('for', input.id || '');
                        label.textContent = input.placeholder || input.name || 'Field';
                        wrapper.insertBefore(label, input);
                    }
                }
                
                // Handle focus and blur events for floating label effect
                input.addEventListener('focus', () => {
                    input.parentElement.classList.add('focused');
                });
                
                input.addEventListener('blur', () => {
                    if (input.value === '') {
                        input.parentElement.classList.remove('focused');
                    }
                });
                
                // Set initial state if input has value
                if (input.value !== '') {
                    input.parentElement.classList.add('focused');
                }
            }
        });
        
        // Form submission validation
        form.addEventListener('submit', function(e) {
            let isValid = true;
            
            inputs.forEach(input => {
                if (input.hasAttribute('required') && !input.value.trim()) {
                    isValid = false;
                    showInputError(input, 'This field is required');
                } else if (input.type === 'email' && input.value && !validateEmail(input.value)) {
                    isValid = false;
                    showInputError(input, 'Please enter a valid email address');
                } else if (input.type === 'password' && input.dataset.minLength && 
                           input.value.length < parseInt(input.dataset.minLength)) {
                    isValid = false;
                    showInputError(input, `Password must be at least ${input.dataset.minLength} characters`);
                } else if (input.dataset.match && 
                           document.getElementById(input.dataset.match) && 
                           input.value !== document.getElementById(input.dataset.match).value) {
                    isValid = false;
                    showInputError(input, 'Fields do not match');
                } else {
                    clearInputError(input);
                }
            });
            
            if (!isValid) {
                e.preventDefault();
                showNotification('Please correct the errors in the form', 'error');
            } else if (form.dataset.demo) {
                // For demo purposes, prevent actual submission and show success message
                e.preventDefault();
                showNotification('Form submitted successfully!', 'success');
                
                // Reset form after successful submission
                setTimeout(() => {
                    form.reset();
                    inputs.forEach(input => {
                        if (input.parentElement.classList.contains('form-field')) {
                            input.parentElement.classList.remove('focused');
                        }
                    });
                }, 1000);
            }
        });
    });
}

/**
 * Show input error message
 * @param {HTMLElement} input - The input element
 * @param {string} message - Error message
 */
function showInputError(input, message) {
    const formField = input.parentElement;
    formField.classList.add('error');
    
    // Create or update error message
    let errorElement = formField.querySelector('.error-message');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        formField.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
    
    // Add shake animation
    formField.classList.add('shake');
    setTimeout(() => {
        formField.classList.remove('shake');
    }, 500);
}

/**
 * Clear input error
 * @param {HTMLElement} input - The input element
 */
function clearInputError(input) {
    const formField = input.parentElement;
    formField.classList.remove('error');
    
    const errorElement = formField.querySelector('.error-message');
    if (errorElement) {
        errorElement.remove();
    }
}

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - Is valid email
 */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/**
 * Initialize sliders and carousels
 */
function initSliders() {
    // Testimonial slider
    const testimonialSlider = document.querySelector('.testimonials-slider');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.testimonial-dots .dot');
    
    if (testimonialSlider && testimonialCards.length && dots.length) {
        let currentIndex = 0;
        let touchStartX = 0;
        let touchEndX = 0;
        
        // Function to show specific testimonial
        function showTestimonial(index) {
            if (index < 0) index = testimonialCards.length - 1;
            if (index >= testimonialCards.length) index = 0;
            
            testimonialSlider.scrollTo({
                left: testimonialCards[index].offsetLeft - testimonialSlider.offsetLeft,
                behavior: 'smooth'
            });
            
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
            
            currentIndex = index;
        }
        
        // Click on dots
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showTestimonial(index);
            });
        });
        
        // Touch events for mobile swipe
        testimonialSlider.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });
        
        testimonialSlider.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        });
        
        function handleSwipe() {
            const swipeThreshold = 50;
            if (touchEndX < touchStartX - swipeThreshold) {
                // Swipe left
                showTestimonial(currentIndex + 1);
            } else if (touchEndX > touchStartX + swipeThreshold) {
                // Swipe right
                showTestimonial(currentIndex - 1);
            }
        }
        
        // Auto-rotate testimonials
        setInterval(() => {
            showTestimonial(currentIndex + 1);
        }, 5000);
    }
}

/**
 * Dynamic content loading for single page application feel
 * @param {string} url - URL to load
 * @param {string} targetId - Target element ID to update
 */
function loadContent(url, targetId) {
    const target = document.getElementById(targetId);
    if (!target) return;
    
    // Show loading indicator
    target.innerHTML = '<div class="loading-container"><div class="loading"><div></div><div></div><div></div><div></div></div></div>';
    
    fetch(url)
        .then(response => response.text())
        .then(html => {
            // Create a temporary element to parse the HTML
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            
            // Extract the main content
            const content = doc.querySelector('main') || doc.querySelector('.main-content');
            
            if (content) {
                // Update the target with the new content
                target.innerHTML = content.innerHTML;
                
                // Update page title
                const title = doc.querySelector('title');
                if (title) {
                    document.title = title.textContent;
                }
                
                // Update URL without page reload
                history.pushState({}, document.title, url);
                
                // Reinitialize components for the new content
                initAnimations();
                initFormValidation();
                initSliders();
                
                // Scroll to top
                window.scrollTo(0, 0);
            } else {
                target.innerHTML = '<div class="error-message">Content could not be loaded</div>';
            }
        })
        .catch(error => {
            console.error('Error loading content:', error);
            target.innerHTML = '<div class="error-message">Error loading content</div>';
            showNotification('Failed to load content. Please try again.', 'error');
        });
}

/**
 * Toggle password visibility
 * @param {string} inputId - Password input ID
 * @param {string} toggleId - Toggle button ID
 */
function togglePasswordVisibility(inputId, toggleId) {
    const passwordInput = document.getElementById(inputId);
    const toggleButton = document.getElementById(toggleId);
    
    if (passwordInput && toggleButton) {
        toggleButton.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            // Toggle icon
            const icon = toggleButton.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-eye');
                icon.classList.toggle('fa-eye-slash');
            }
        });
    }
}

/**
 * Add to cart functionality
 * @param {number} productId - Product ID
 * @param {string} productName - Product name
 * @param {number} price - Product price
 */
function addToCart(productId, productName, price) {
    // Get current cart or initialize empty cart
    let cart = JSON.parse(localStorage.getItem('furshield_cart') || '[]');
    
    // Check if product already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: price,
            quantity: 1
        });
    }
    
    // Save updated cart
    localStorage.setItem('furshield_cart', JSON.stringify(cart));
    
    // Update cart count in UI
    updateCartCount();
    
    // Show notification
    showNotification(`${productName} added to cart!`, 'success');
    
    // Animate cart icon
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        cartIcon.classList.add('bounce');
        setTimeout(() => {
            cartIcon.classList.remove('bounce');
        }, 1000);
    }
}

/**
 * Update cart count in UI
 */
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('furshield_cart') || '[]');
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
        cartCountElement.style.display = cartCount > 0 ? 'flex' : 'none';
    }
}

/**
 * Filter items in a grid layout
 * @param {string} filterValue - Value to filter by
 * @param {string} gridSelector - Grid container selector
 */
function filterItems(filterValue, gridSelector) {
    const items = document.querySelectorAll(`${gridSelector} .item`);
    
    items.forEach(item => {
        if (filterValue === 'all' || item.dataset.category === filterValue) {
            item.style.display = 'block';
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            }, 50);
        } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            setTimeout(() => {
                item.style.display = 'none';
            }, 300);
        }
    });
    
    // Update active filter button
    const filterButtons = document.querySelectorAll('.filter-button');
    filterButtons.forEach(button => {
        button.classList.toggle('active', button.dataset.filter === filterValue);
    });
}

/**
 * Initialize calendar for appointment booking
 * @param {string} containerId - Calendar container ID
 */
function initCalendar(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const date = new Date();
    const currentMonth = date.getMonth();
    const currentYear = date.getFullYear();
    
    renderCalendar(container, currentMonth, currentYear);
}

/**
 * Render calendar
 * @param {HTMLElement} container - Calendar container
 * @param {number} month - Month to render (0-11)
 * @param {number} year - Year to render
 */
function renderCalendar(container, month, year) {
    const date = new Date(year, month, 1);
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = date.getDay();
    const today = new Date();
    
    // Create calendar header
    let calendarHTML = `
        <div class="calendar-header">
            <button class="prev-month"><i class="fas fa-chevron-left"></i></button>
            <h3>${monthNames[month]} ${year}</h3>
            <button class="next-month"><i class="fas fa-chevron-right"></i></button>
        </div>
        <div class="calendar-days">
            <div class="day-name">Sun</div>
            <div class="day-name">Mon</div>
            <div class="day-name">Tue</div>
            <div class="day-name">Wed</div>
            <div class="day-name">Thu</div>
            <div class="day-name">Fri</div>
            <div class="day-name">Sat</div>
    `;
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
        calendarHTML += '<div class="day empty"></div>';
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const currentDate = new Date(year, month, day);
        const isToday = currentDate.getDate() === today.getDate() && 
                        currentDate.getMonth() === today.getMonth() && 
                        currentDate.getFullYear() === today.getFullYear();
        const isPast = currentDate < new Date(today.setHours(0, 0, 0, 0));
        const isWeekend = currentDate.getDay() === 0 || currentDate.getDay() === 6;
        
        let dayClass = 'day';
        if (isToday) dayClass += ' today';
        if (isPast) dayClass += ' past';
        if (isWeekend) dayClass += ' weekend';
        
        calendarHTML += `<div class="${dayClass}" data-date="${year}-${month+1}-${day}">${day}</div>`;
    }
    
    calendarHTML += '</div>';
    
    // Add time slots section
    calendarHTML += '<div class="time-slots"></div>';
    
    container.innerHTML = calendarHTML;
    
    // Add event listeners for navigation
    container.querySelector('.prev-month').addEventListener('click', () => {
        let newMonth = month - 1;
        let newYear = year;
        if (newMonth < 0) {
            newMonth = 11;
            newYear--;
        }
        renderCalendar(container, newMonth, newYear);
    });
    
    container.querySelector('.next-month').addEventListener('click', () => {
        let newMonth = month + 1;
        let newYear = year;
        if (newMonth > 11) {
            newMonth = 0;
            newYear++;
        }
        renderCalendar(container, newMonth, newYear);
    });
    
    // Add event listeners for day selection
    container.querySelectorAll('.day:not(.past):not(.empty)').forEach(day => {
        day.addEventListener('click', () => {
            container.querySelectorAll('.day').forEach(d => d.classList.remove('selected'));
            day.classList.add('selected');
            
            // Show time slots for selected day
            showTimeSlots(container, day.dataset.date);
        });
    });
}

/**
 * Show time slots for selected date
 * @param {HTMLElement} container - Calendar container
 * @param {string} dateString - Selected date in YYYY-MM-DD format
 */
function showTimeSlots(container, dateString) {
    const timeSlotsContainer = container.querySelector('.time-slots');
    
    // Sample time slots (in a real app, these would come from a backend)
    const timeSlots = [
        '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
        '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
        '4:00 PM', '4:30 PM'
    ];
    
    // Randomly mark some slots as unavailable for demo purposes
    const unavailableSlots = [];
    for (let i = 0; i < 4; i++) {
        const randomIndex = Math.floor(Math.random() * timeSlots.length);
        if (!unavailableSlots.includes(randomIndex)) {
            unavailableSlots.push(randomIndex);
        }
    }
    
    let timeSlotsHTML = `<h4>Available Times for ${dateString}</h4><div class="slots-grid">`;
    
    timeSlots.forEach((slot, index) => {
        const isUnavailable = unavailableSlots.includes(index);
        timeSlotsHTML += `
            <div class="time-slot ${isUnavailable ? 'unavailable' : ''}" 
                 data-time="${slot}" data-date="${dateString}">
                ${slot}
            </div>
        `;
    });
    
    timeSlotsHTML += '</div>';
    timeSlotsContainer.innerHTML = timeSlotsHTML;
    
    // Add event listeners for time slot selection
    container.querySelectorAll('.time-slot:not(.unavailable)').forEach(slot => {
        slot.addEventListener('click', () => {
            container.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
            slot.classList.add('selected');
            
            // Show booking confirmation
            showBookingConfirmation(dateString, slot.dataset.time);
        });
    });
}

/**
 * Show booking confirmation modal
 * @param {string} date - Selected date
 * @param {string} time - Selected time
 */
function showBookingConfirmation(date, time) {
    // Create modal if it doesn't exist
    let modal = document.getElementById('booking-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'booking-modal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="modal-close">&times;</span>
                <h3>Confirm Appointment</h3>
                <div class="modal-body"></div>
                <div class="modal-footer">
                    <button class="btn btn-secondary modal-cancel">Cancel</button>
                    <button class="btn btn-primary modal-confirm">Confirm Booking</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        
        // Add event listeners for close buttons
        modal.querySelector('.modal-close').addEventListener('click', () => {
            modal.classList.remove('show');
        });
        
        modal.querySelector('.modal-cancel').addEventListener('click', () => {
            modal.classList.remove('show');
        });
        
        // Close when clicking outside the modal
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('show');
            }
        });
    }
    
    // Update modal content
    modal.querySelector('.modal-body').innerHTML = `
        <p>You are about to book an appointment on:</p>
        <p class="booking-details"><strong>Date:</strong> ${date}</p>
        <p class="booking-details"><strong>Time:</strong> ${time}</p>
        <div class="form-field">
            <label for="booking-notes">Notes (optional)</label>
            <textarea id="booking-notes" rows="3" placeholder="Any special requests or information for the veterinarian"></textarea>
        </div>
    `;
    
    // Add confirm button event listener
    modal.querySelector('.modal-confirm').addEventListener('click', () => {
        const notes = document.getElementById('booking-notes').value;
        
        // In a real app, this would send data to a backend
        // For demo, just show a success notification
        modal.classList.remove('show');
        showNotification('Appointment booked successfully!', 'success');
    });
    
    // Show modal
    modal.classList.add('show');
}

// Make functions available globally
window.showNotification = showNotification;
window.addToCart = addToCart;
window.filterItems = filterItems;
window.loadContent = loadContent;
window.togglePasswordVisibility = togglePasswordVisibility;
window.initCalendar = initCalendar;