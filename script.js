// Course Data
const coursesData = [
    {
        id: 1,
        title: 'Complete Web Development Bootcamp',
        description: 'Master web development from scratch with HTML, CSS, JavaScript, React, and Node.js',
        category: 'programming',
        image: 'https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwyfHxvbmxpbmUlMjBsZWFybmluZ3xlbnwwfHx8fDE3NjIyNzMzNjF8MA&ixlib=rb-4.1.0&q=85',
        instructor: 'Sarah Johnson',
        students: 12450,
        rating: 4.8,
        reviews: 2340,
        duration: '40 hours',
        price: 49.99,
        originalPrice: 199.99,
        progress: 45
    },
    {
        id: 2,
        title: 'UI/UX Design Masterclass',
        description: 'Learn user interface and user experience design principles with hands-on projects',
        category: 'design',
        image: 'https://images.unsplash.com/photo-1610484826967-09c5720778c7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBsZWFybmluZ3xlbnwwfHx8fDE3NjIyNzMzNjF8MA&ixlib=rb-4.1.0&q=85',
        instructor: 'Michael Chen',
        students: 8920,
        rating: 4.9,
        reviews: 1850,
        duration: '32 hours',
        price: 39.99,
        originalPrice: 149.99,
        progress: 0
    },
    {
        id: 3,
        title: 'Digital Marketing Strategy',
        description: 'Build effective marketing campaigns across social media, SEO, and content marketing',
        category: 'marketing',
        image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwzfHxvbmxpbmUlMjBsZWFybmluZ3xlbnwwfHx8fDE3NjIyNzMzNjF8MA&ixlib=rb-4.1.0&q=85',
        instructor: 'Emily Rodriguez',
        students: 15300,
        rating: 4.7,
        reviews: 3100,
        duration: '28 hours',
        price: 44.99,
        originalPrice: 169.99,
        progress: 75
    },
    {
        id: 4,
        title: 'Python for Data Science',
        description: 'Learn Python programming and data analysis with pandas, numpy, and matplotlib',
        category: 'programming',
        image: 'https://images.unsplash.com/photo-1597933471507-1ca5765185d8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHw0fHxvbmxpbmUlMjBsZWFybmluZ3xlbnwwfHx8fDE3NjIyNzMzNjF8MA&ixlib=rb-4.1.0&q=85',
        instructor: 'David Thompson',
        students: 11200,
        rating: 4.8,
        reviews: 2670,
        duration: '36 hours',
        price: 54.99,
        originalPrice: 189.99,
        progress: 60
    },
    {
        id: 5,
        title: 'Business Strategy & Management',
        description: 'Master business fundamentals, strategy, and leadership skills for career growth',
        category: 'business',
        image: 'https://images.pexels.com/photos/5303547/pexels-photo-5303547.jpeg',
        instructor: 'David Thompson',
        students: 9850,
        rating: 4.6,
        reviews: 1980,
        duration: '24 hours',
        price: 42.99,
        originalPrice: 159.99,
        progress: 0
    },
    {
        id: 6,
        title: 'Mobile App Development with React Native',
        description: 'Build cross-platform mobile applications for iOS and Android with React Native',
        category: 'programming',
        image: 'https://images.unsplash.com/photo-1758270704534-fd9715bffc0e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHRlY2hub2xvZ3l8ZW58MHx8fHwxNzYyMjczMzY4fDA&ixlib=rb-4.1.0&q=85',
        instructor: 'Sarah Johnson',
        students: 7600,
        rating: 4.7,
        reviews: 1420,
        duration: '38 hours',
        price: 49.99,
        originalPrice: 179.99,
        progress: 30
    },
    {
        id: 7,
        title: 'Graphic Design Fundamentals',
        description: 'Master Adobe Photoshop, Illustrator, and design principles for visual communication',
        category: 'design',
        image: 'https://images.unsplash.com/photo-1758270704522-f091f8064a81?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwzfHxzdHVkZW50cyUyMHRlY2hub2xvZ3l8ZW58MHx8fHwxNzYyMjczMzY4fDA&ixlib=rb-4.1.0&q=85',
        instructor: 'Michael Chen',
        students: 10500,
        rating: 4.8,
        reviews: 2210,
        duration: '30 hours',
        price: 39.99,
        originalPrice: 149.99,
        progress: 0
    },
    {
        id: 8,
        title: 'SEO & Content Marketing Mastery',
        description: 'Boost website traffic with advanced SEO techniques and content strategy',
        category: 'marketing',
        image: 'https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg',
        instructor: 'Emily Rodriguez',
        students: 13400,
        rating: 4.9,
        reviews: 2890,
        duration: '26 hours',
        price: 44.99,
        originalPrice: 169.99,
        progress: 100
    },
    {
        id: 9,
        title: 'Financial Analysis & Investment',
        description: 'Learn financial modeling, investment analysis, and portfolio management',
        category: 'business',
        image: 'https://images.pexels.com/photos/5088181/pexels-photo-5088181.jpeg',
        instructor: 'David Thompson',
        students: 6780,
        rating: 4.7,
        reviews: 1340,
        duration: '32 hours',
        price: 59.99,
        originalPrice: 199.99,
        progress: 0
    }
];

// DOM Elements
document.addEventListener('DOMContentLoaded', function() {
    // Initialize based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    if (currentPage === 'index.html' || currentPage === '') {
        initHomePage();
    } else if (currentPage === 'dashboard.html') {
        initDashboard();
    } else if (currentPage === 'course-detail.html') {
        initCourseDetail();
    } else if (currentPage === 'login.html') {
        initAuthPage();
    }

    // Mobile menu toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Home Page Initialization
function initHomePage() {
    renderCourses();
    setupCategoryFilter();
    setupScrollAnimations();
}

// Render Courses
function renderCourses(filter = 'all') {
    const coursesGrid = document.getElementById('coursesGrid');
    if (!coursesGrid) return;

    const filteredCourses = filter === 'all' 
        ? coursesData 
        : coursesData.filter(course => course.category === filter);

    coursesGrid.innerHTML = filteredCourses.map(course => `
        <div class="course-card" onclick="viewCourse(${course.id})">
            <img src="${course.image}" alt="${course.title}" class="course-image">
            <div class="course-content">
                <span class="course-category">${course.category}</span>
                <h3>${course.title}</h3>
                <p>${course.description}</p>
                <div class="course-meta">
                    <div class="meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                            <circle cx="9" cy="7" r="4"></circle>
                        </svg>
                        <span>${course.students.toLocaleString()} students</span>
                    </div>
                    <div class="meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        <span>${course.rating}</span>
                    </div>
                </div>
                <div class="course-footer">
                    <div>
                        <span class="course-price">$${course.price}</span>
                        <span class="course-price-old">$${course.originalPrice}</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    // Add animation to cards
    setTimeout(() => {
        document.querySelectorAll('.course-card').forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 50);
        });
    }, 10);
}

// Setup Category Filter
function setupCategoryFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active state
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter courses
            const category = this.getAttribute('data-category');
            renderCourses(category);
        });
    });
}

// View Course Detail
function viewCourse(courseId) {
    // Store course ID in localStorage
    localStorage.setItem('selectedCourseId', courseId);
    // Navigate to course detail page
    window.location.href = 'course-detail.html';
}

// Dashboard Initialization
function initDashboard() {
    renderContinueLearning();
    renderMyCourses();
    renderRecommendedCourses();
    setupDashboardTabs();
}

// Render Continue Learning Section
function renderContinueLearning() {
    const container = document.getElementById('continueLearning');
    if (!container) return;

    const inProgressCourses = coursesData.filter(c => c.progress > 0 && c.progress < 100).slice(0, 3);

    container.innerHTML = inProgressCourses.map(course => `
        <div class="course-list-item" onclick="viewCourse(${course.id})">
            <img src="${course.image}" alt="${course.title}" class="course-list-image">
            <div class="course-list-content">
                <h3>${course.title}</h3>
                <p>${course.instructor}</p>
                <div class="progress-item">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${course.progress}%"></div>
                    </div>
                    <span class="progress-text">${course.progress}% Complete</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Render My Courses
function renderMyCourses(filter = 'in-progress') {
    const container = document.getElementById('myCoursesGrid');
    if (!container) return;

    let filteredCourses;
    if (filter === 'in-progress') {
        filteredCourses = coursesData.filter(c => c.progress > 0 && c.progress < 100);
    } else {
        filteredCourses = coursesData.filter(c => c.progress === 100);
    }

    container.innerHTML = filteredCourses.map(course => `
        <div class="course-card" onclick="viewCourse(${course.id})">
            <img src="${course.image}" alt="${course.title}" class="course-image">
            <div class="course-content">
                <span class="course-category">${course.category}</span>
                <h3>${course.title}</h3>
                <p>${course.description}</p>
                ${course.progress < 100 ? `
                    <div class="progress-item">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${course.progress}%"></div>
                        </div>
                        <span class="progress-text">${course.progress}% Complete</span>
                    </div>
                ` : '<p style="color: var(--secondary-color); font-weight: 600;">✓ Completed</p>'}
            </div>
        </div>
    `).join('');
}

// Render Recommended Courses
function renderRecommendedCourses() {
    const container = document.getElementById('recommendedCourses');
    if (!container) return;

    const recommended = coursesData.filter(c => c.progress === 0).slice(0, 3);

    container.innerHTML = recommended.map(course => `
        <div class="course-card" onclick="viewCourse(${course.id})">
            <img src="${course.image}" alt="${course.title}" class="course-image">
            <div class="course-content">
                <span class="course-category">${course.category}</span>
                <h3>${course.title}</h3>
                <p>${course.description}</p>
                <div class="course-meta">
                    <div class="meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        <span>${course.rating}</span>
                    </div>
                </div>
                <div class="course-footer">
                    <div>
                        <span class="course-price">$${course.price}</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Setup Dashboard Tabs
function setupDashboardTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            tabButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const tab = this.getAttribute('data-tab');
            renderMyCourses(tab);
        });
    });
}

// Course Detail Initialization
function initCourseDetail() {
    const courseId = parseInt(localStorage.getItem('selectedCourseId')) || 1;
    const course = coursesData.find(c => c.id === courseId) || coursesData[0];

    // Update page content
    document.getElementById('courseBreadcrumb').textContent = course.title;
    document.getElementById('courseTitle').textContent = course.title;
    document.getElementById('courseDescription').textContent = course.description;
    document.getElementById('courseStudents').textContent = `${course.students.toLocaleString()} students`;
    document.getElementById('courseRating').textContent = `${course.rating} (${course.reviews.toLocaleString()} reviews)`;
    document.getElementById('courseDuration').textContent = course.duration;

    // Setup enroll button
    const enrollBtn = document.getElementById('enrollBtn');
    if (enrollBtn) {
        enrollBtn.addEventListener('click', () => {
            alert('Enrollment feature coming soon! Course will be added to your dashboard.');
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        });
    }

    // Setup sidebar enroll button
    const sidebarEnrollBtn = document.querySelector('.course-sidebar .btn-primary');
    if (sidebarEnrollBtn) {
        sidebarEnrollBtn.addEventListener('click', () => {
            alert('Enrollment feature coming soon! Course will be added to your dashboard.');
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        });
    }
}

// Auth Page Initialization
function initAuthPage() {
    const authTabs = document.querySelectorAll('.auth-tab');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    // Tab switching
    authTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            authTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            const tabName = this.getAttribute('data-tab');
            if (tabName === 'login') {
                loginForm.style.display = 'block';
                signupForm.style.display = 'none';
            } else {
                loginForm.style.display = 'none';
                signupForm.style.display = 'block';
            }
        });
    });

    // Login form submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        // Simple validation
        if (email && password) {
            alert('Login successful! Redirecting to dashboard...');
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        }
    });

    // Signup form submission
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }
        
        if (name && email && password) {
            alert('Account created successfully! Redirecting to dashboard...');
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        }
    });

    // Social login buttons
    document.querySelectorAll('.btn-social').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            alert('Social login coming soon!');
        });
    });
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    }
}

// Scroll Animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements
    document.querySelectorAll('.feature-card, .testimonial-card, .instructor-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Utility Functions
function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

function formatDuration(hours) {
    return `${hours} hours`;
}

// Add hover effects for course cards
document.addEventListener('mouseover', function(e) {
    if (e.target.closest('.course-card')) {
        const card = e.target.closest('.course-card');
        card.style.transform = 'translateY(-8px)';
    }
});

document.addEventListener('mouseout', function(e) {
    if (e.target.closest('.course-card')) {
        const card = e.target.closest('.course-card');
        card.style.transform = 'translateY(0)';
    }
});

// Loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

