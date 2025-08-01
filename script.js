// Application State
let isLoggedIn = false;
let currentUser = null;
let chatbotVisible = false;
let theme = localStorage.getItem('theme') || 'light';

// Classification History (LocalStorage)
let classificationHistory = JSON.parse(localStorage.getItem('classificationHistory')) || [];

// Sample app data for suggestions and classification
const appDatabase = {
    // Video Streaming
    'youtube': { category: 'Video Streaming', baseDataPerHour: 1500, priority: 'High', latency: 'Medium', networkType: '4G/WiFi/5G' },
    'netflix': { category: 'Video Streaming', baseDataPerHour: 2000, priority: 'High', latency: 'Medium', networkType: '4G/WiFi/5G' },
    'amazon prime': { category: 'Video Streaming', baseDataPerHour: 1800, priority: 'High', latency: 'Medium', networkType: '4G/WiFi/5G' },
    'disney+': { category: 'Video Streaming', baseDataPerHour: 1600, priority: 'High', latency: 'Medium', networkType: '4G/WiFi/5G' },
    'hulu': { category: 'Video Streaming', baseDataPerHour: 1700, priority: 'High', latency: 'Medium', networkType: '4G/WiFi/5G' },
    'twitch': { category: 'Live Streaming', baseDataPerHour: 1400, priority: 'High', latency: 'Low', networkType: '4G/WiFi/5G' },
    
    // Gaming
    'pubg': { category: 'Gaming', baseDataPerHour: 50, priority: 'Critical', latency: 'Very Low', networkType: '5G/WiFi' },
    'fortnite': { category: 'Gaming', baseDataPerHour: 60, priority: 'Critical', latency: 'Very Low', networkType: '5G/WiFi' },
    'call of duty': { category: 'Gaming', baseDataPerHour: 55, priority: 'Critical', latency: 'Very Low', networkType: '5G/WiFi' },
    'valorant': { category: 'Gaming', baseDataPerHour: 45, priority: 'Critical', latency: 'Very Low', networkType: '5G/WiFi' },
    'league of legends': { category: 'Gaming', baseDataPerHour: 40, priority: 'Critical', latency: 'Very Low', networkType: '5G/WiFi' },
    'minecraft': { category: 'Gaming', baseDataPerHour: 30, priority: 'Medium', latency: 'Low', networkType: '4G/WiFi' },
    
    // Social Media
    'instagram': { category: 'Social Media', baseDataPerHour: 300, priority: 'Medium', latency: 'Low', networkType: '4G/WiFi' },
    'facebook': { category: 'Social Media', baseDataPerHour: 250, priority: 'Medium', latency: 'Low', networkType: '4G/WiFi' },
    'twitter': { category: 'Social Media', baseDataPerHour: 200, priority: 'Medium', latency: 'Low', networkType: '4G/WiFi' },
    'tiktok': { category: 'Social Media', baseDataPerHour: 400, priority: 'Medium', latency: 'Low', networkType: '4G/WiFi' },
    'snapchat': { category: 'Social Media', baseDataPerHour: 350, priority: 'Medium', latency: 'Low', networkType: '4G/WiFi' },
    'linkedin': { category: 'Social Media', baseDataPerHour: 150, priority: 'Low', latency: 'Medium', networkType: '4G/WiFi' },
    
    // Messaging
    'whatsapp': { category: 'Messaging', baseDataPerHour: 20, priority: 'High', latency: 'Low', networkType: '4G/WiFi' },
    'telegram': { category: 'Messaging', baseDataPerHour: 25, priority: 'High', latency: 'Low', networkType: '4G/WiFi' },
    'signal': { category: 'Messaging', baseDataPerHour: 15, priority: 'High', latency: 'Low', networkType: '4G/WiFi' },
    'discord': { category: 'Messaging', baseDataPerHour: 80, priority: 'High', latency: 'Low', networkType: '4G/WiFi' },
    'slack': { category: 'Messaging', baseDataPerHour: 30, priority: 'High', latency: 'Low', networkType: '4G/WiFi' },
    
    // Music Streaming
    'spotify': { category: 'Music Streaming', baseDataPerHour: 150, priority: 'Medium', latency: 'Medium', networkType: '4G/WiFi' },
    'apple music': { category: 'Music Streaming', baseDataPerHour: 160, priority: 'Medium', latency: 'Medium', networkType: '4G/WiFi' },
    'amazon music': { category: 'Music Streaming', baseDataPerHour: 140, priority: 'Medium', latency: 'Medium', networkType: '4G/WiFi' },
    'youtube music': { category: 'Music Streaming', baseDataPerHour: 130, priority: 'Medium', latency: 'Medium', networkType: '4G/WiFi' },
    
    // Video Conferencing
    'zoom': { category: 'Video Conferencing', baseDataPerHour: 600, priority: 'High', latency: 'Low', networkType: '4G/WiFi/5G' },
    'microsoft teams': { category: 'Video Conferencing', baseDataPerHour: 650, priority: 'High', latency: 'Low', networkType: '4G/WiFi/5G' },
    'google meet': { category: 'Video Conferencing', baseDataPerHour: 580, priority: 'High', latency: 'Low', networkType: '4G/WiFi/5G' },
    'skype': { category: 'Video Conferencing', baseDataPerHour: 500, priority: 'High', latency: 'Low', networkType: '4G/WiFi/5G' },
    
    // Web Browsers
    'chrome': { category: 'Web Browser', baseDataPerHour: 100, priority: 'Medium', latency: 'Medium', networkType: '4G/WiFi' },
    'safari': { category: 'Web Browser', baseDataPerHour: 90, priority: 'Medium', latency: 'Medium', networkType: '4G/WiFi' },
    'firefox': { category: 'Web Browser', baseDataPerHour: 95, priority: 'Medium', latency: 'Medium', networkType: '4G/WiFi' },
    'edge': { category: 'Web Browser', baseDataPerHour: 85, priority: 'Medium', latency: 'Medium', networkType: '4G/WiFi' }
};

// Initialize app on page load
document.addEventListener('DOMContentLoaded', function() {
    setupTheme();
    setupEventListeners();
    initializeChatbot();
    setupAppSuggestions();
    animateCounters();
    setupFormModes();
    loadHistoryFromStorage();
    updateHistoryStats();
    updateUsageChart();
});

// Theme Management
function setupTheme() {
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeIcon();
}

function toggleTheme() {
    theme = theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeIcon();
    localStorage.setItem('theme', theme);
}

function updateThemeIcon() {
    const themeToggle = document.querySelector('.theme-toggle i');
    if (themeToggle) {
        themeToggle.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

// Event Listeners Setup
function setupEventListeners() {
    // Modal close on outside click
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target.id);
        }
    });
    
    // Chat input enter key
    document.getElementById('chatInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // App name input for suggestions
    document.getElementById('appName').addEventListener('input', function() {
        showAppSuggestions(this.value);
    });
    
    // Hide suggestions when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('#appName') && !e.target.closest('#appSuggestions')) {
            document.getElementById('appSuggestions').style.display = 'none';
        }
    });
    
    // Password strength checker
    const signupPassword = document.getElementById('signupPassword');
    if (signupPassword) {
        signupPassword.addEventListener('input', function() {
            checkPasswordStrength(this.value);
        });
    }
}

// Form Mode Switching
function setupFormModes() {
    const modeButtons = document.querySelectorAll('.mode-btn');
    const advancedOptions = document.getElementById('advancedOptions');
    
    modeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const mode = this.getAttribute('data-mode');
            
            modeButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            if (advancedOptions) {
                advancedOptions.style.display = mode === 'advanced' ? 'block' : 'none';
            }
        });
    });
}

// Counter Animation
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    });
    
    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
    const target = parseFloat(element.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        if (target >= 1000000) {
            element.textContent = (current / 1000000).toFixed(1) + 'M+';
        } else if (target >= 1000) {
            element.textContent = (current / 1000).toFixed(1) + 'K+';
        } else {
            element.textContent = current.toFixed(target % 1 === 0 ? 0 : 1);
        }
    }, 16);
}

// App Suggestions Setup
function setupAppSuggestions() {
    const appNames = Object.keys(appDatabase);
    const suggestionsContainer = document.getElementById('appSuggestions');
    
    function showAppSuggestions(query) {
        if (!query) {
            suggestionsContainer.style.display = 'none';
            return;
        }
        
        const filteredApps = appNames.filter(app => 
            app.toLowerCase().includes(query.toLowerCase())
        );
        
        if (filteredApps.length === 0) {
            suggestionsContainer.style.display = 'none';
            return;
        }
        
        suggestionsContainer.innerHTML = filteredApps.slice(0, 5).map(app => `
            <div class="suggestion-item" onclick="selectApp('${app}')">${app}</div>
        `).join('');
        
        suggestionsContainer.style.display = 'block';
    }
    
    // Make function globally accessible
    window.showAppSuggestions = showAppSuggestions;
}

// Select app from suggestions
function selectApp(appName) {
    document.getElementById('appName').value = appName;
    document.getElementById('appSuggestions').style.display = 'none';
}

// Time preset functions
function setTime(hours) {
    document.getElementById('timeUsed').value = hours;
}

// Scroll to classifier
function scrollToClassifier() {
    document.getElementById('classifier').scrollIntoView({ behavior: 'smooth' });
}

// Traffic Classification Logic
function classifyTraffic() {
    const appName = document.getElementById('appName').value.trim().toLowerCase();
    const timeUsed = parseFloat(document.getElementById('timeUsed').value);
    
    // Validation
    if (!appName || !timeUsed || timeUsed <= 0) {
        showError('Please enter both app name and time used');
        return;
    }
    
    // Add loading state
    const classifyBtn = document.querySelector('.classify-btn');
    classifyBtn.classList.add('loading');
    classifyBtn.disabled = true;
    
    // Simulate AI processing delay
    setTimeout(() => {
        const results = performClassification(appName, timeUsed);
        displayResults(results);
        
        // Save to history
        saveToHistory(results);
        
        // Reset button
        classifyBtn.classList.remove('loading');
        classifyBtn.disabled = false;
        
        showSuccessMessage('Classification completed successfully!');
    }, 1500);
}

// Perform the actual classification
function performClassification(appName, timeUsed) {
    // Check if app exists in database
    let appData = appDatabase[appName];
    
    // If not found, try to match partially or use default classification
    if (!appData) {
        appData = classifyUnknownApp(appName);
    }
    
    // Calculate data usage based on time
    const baseDataUsage = appData.baseDataPerHour * timeUsed;
    
    // Add some variation based on usage patterns
    const variation = 0.8 + Math.random() * 0.4; // 80% to 120% variation
    const estimatedDataUsage = Math.round(baseDataUsage * variation);
    
    // Calculate Performance Score
    const priorityMultipliers = {
        'Critical': 3,
        'High': 2,
        'Medium': 1.5,
        'Low': 1
    };
    
    const score = Math.floor(estimatedDataUsage * priorityMultipliers[appData.priority]);
    
    return {
        appName: appName,
        category: appData.category,
        dataUsage: estimatedDataUsage,
        priority: appData.priority,
        latency: appData.latency,
        networkType: appData.networkType,
        timeUsed: timeUsed,
        score: score,
        timestamp: new Date().toISOString()
    };
}

// Classify unknown apps based on patterns
function classifyUnknownApp(appName) {
    const lowerApp = appName.toLowerCase();
    
    // Gaming patterns
    if (lowerApp.includes('game') || lowerApp.includes('play') || lowerApp.includes('battle')) {
        return { category: 'Gaming', baseDataPerHour: 50, priority: 'Critical', latency: 'Very Low', networkType: '5G/WiFi' };
    }
    
    // Video patterns
    if (lowerApp.includes('video') || lowerApp.includes('tv') || lowerApp.includes('stream')) {
        return { category: 'Video Streaming', baseDataPerHour: 1500, priority: 'High', latency: 'Medium', networkType: '4G/WiFi/5G' };
    }
    
    // Social patterns
    if (lowerApp.includes('social') || lowerApp.includes('chat') || lowerApp.includes('message')) {
        return { category: 'Social Media', baseDataPerHour: 300, priority: 'Medium', latency: 'Low', networkType: '4G/WiFi' };
    }
    
    // Music patterns
    if (lowerApp.includes('music') || lowerApp.includes('audio') || lowerApp.includes('radio')) {
        return { category: 'Music Streaming', baseDataPerHour: 150, priority: 'Medium', latency: 'Medium', networkType: '4G/WiFi' };
    }
    
    // Default classification
    return { category: 'General Application', baseDataPerHour: 100, priority: 'Medium', latency: 'Medium', networkType: '4G/WiFi' };
}

// Display classification results
function displayResults(results) {
    const resultsGrid = document.getElementById('resultsGrid');
    const performanceScore = document.getElementById('performanceScore');
    
    // Show performance score
    displayPerformanceScore(results.score);
    performanceScore.style.display = 'block';
    
    // Create result cards with animation
    const resultCards = [
        {
            icon: 'fas fa-tag',
            title: 'App Category',
            value: results.category,
            color: '#667eea'
        },
        {
            icon: 'fas fa-database',
            title: 'Estimated Data Used',
            value: `${results.dataUsage} MB`,
            color: '#764ba2'
        },
        {
            icon: 'fas fa-exclamation-triangle',
            title: 'Network Priority',
            value: results.priority,
            color: getPriorityColor(results.priority)
        },
        {
            icon: 'fas fa-clock',
            title: 'Latency Sensitivity',
            value: results.latency,
            color: '#28a745'
        },
        {
            icon: 'fas fa-wifi',
            title: 'Suggested Network',
            value: results.networkType,
            color: '#17a2b8'
        }
    ];
    
    resultsGrid.innerHTML = resultCards.map(card => `
        <div class="result-card animate-in">
            <div class="result-icon" style="background: ${card.color};">
                <i class="${card.icon}"></i>
            </div>
            <div class="result-content">
                <h4>${card.title}</h4>
                <p class="result-value">${card.value}</p>
            </div>
        </div>
    `).join('');
    
    // Add pulse animation to results container
    const resultsContainer = document.getElementById('resultsContainer');
    resultsContainer.classList.add('pulse');
    setTimeout(() => {
        resultsContainer.classList.remove('pulse');
    }, 1000);
}

// Display Performance Score
function displayPerformanceScore(score) {
    const scoreValue = document.getElementById('scoreValue');
    const scoreLabel = document.getElementById('scoreLabel');
    
    // Animate score counting up
    animateScoreCounter(scoreValue, score);
    
    // Determine score category and color
    let category, className;
    if (score < 500) {
        category = 'Light Load';
        className = 'light';
    } else if (score < 1500) {
        category = 'Medium Load';
        className = 'medium';
    } else {
        category = 'Heavy Load';
        className = 'heavy';
    }
    
    scoreLabel.textContent = category;
    scoreLabel.className = `score-label ${className}`;
}

// Animate score counter
function animateScoreCounter(element, target) {
    const duration = 1000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Get priority color
function getPriorityColor(priority) {
    switch (priority.toLowerCase()) {
        case 'critical': return '#dc3545';
        case 'high': return '#fd7e14';
        case 'medium': return '#ffc107';
        case 'low': return '#28a745';
        default: return '#6c757d';
    }
}

// History Management Functions
function saveToHistory(results) {
    classificationHistory.unshift(results);
    
    // Keep only last 50 entries
    if (classificationHistory.length > 50) {
        classificationHistory = classificationHistory.slice(0, 50);
    }
    
    // Save to localStorage
    localStorage.setItem('classificationHistory', JSON.stringify(classificationHistory));
    
    // Update UI
    updateHistoryDisplay();
    updateHistoryStats();
    updateUsageChart();
}

function loadHistoryFromStorage() {
    updateHistoryDisplay();
}

function updateHistoryDisplay() {
    const historyTimeline = document.getElementById('historyTimeline');
    
    if (classificationHistory.length === 0) {
        historyTimeline.innerHTML = `
            <div class="no-history">
                <i class="fas fa-history"></i>
                <h3>No Classification History</h3>
                <p>Start analyzing apps to build your classification history</p>
            </div>
        `;
        return;
    }
    
    historyTimeline.innerHTML = classificationHistory.map(item => {
        const date = new Date(item.timestamp);
        const formattedDate = date.toLocaleDateString();
        const formattedTime = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        return `
            <div class="history-item">
                <div class="history-header">
                    <div class="history-app">
                        <i class="fas fa-mobile-alt" style="color: ${getPriorityColor(item.priority)};"></i>
                        ${item.appName}
                    </div>
                    <div class="history-timestamp">${formattedDate} at ${formattedTime}</div>
                </div>
                <div class="history-details">
                    <div class="history-detail">
                        <div class="history-detail-label">Category</div>
                        <div class="history-detail-value">${item.category}</div>
                    </div>
                    <div class="history-detail">
                        <div class="history-detail-label">Data Usage</div>
                        <div class="history-detail-value">${item.dataUsage} MB</div>
                    </div>
                    <div class="history-detail">
                        <div class="history-detail-label">Priority</div>
                        <div class="history-detail-value">${item.priority}</div>
                    </div>
                    <div class="history-detail">
                        <div class="history-detail-label">Load Score</div>
                        <div class="history-score">
                            <span style="color: ${getScoreColor(item.score)}; font-weight: bold;">${item.score}</span>
                            <span style="color: var(--text-muted); font-size: 0.8rem;">${getScoreCategory(item.score)}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function updateHistoryStats() {
    const totalClassifications = document.getElementById('totalClassifications');
    const totalDataUsage = document.getElementById('totalDataUsage');
    const averageScore = document.getElementById('averageScore');
    
    const total = classificationHistory.length;
    const totalData = classificationHistory.reduce((sum, item) => sum + item.dataUsage, 0);
    const avgScore = total > 0 ? Math.round(classificationHistory.reduce((sum, item) => sum + item.score, 0) / total) : 0;
    
    totalClassifications.textContent = total;
    totalDataUsage.textContent = `${totalData} MB`;
    averageScore.textContent = avgScore;
}

function clearHistory() {
    if (confirm('Are you sure you want to clear all classification history? This action cannot be undone.')) {
        classificationHistory = [];
        localStorage.removeItem('classificationHistory');
        updateHistoryDisplay();
        updateHistoryStats();
        updateUsageChart();
        showSuccessMessage('History cleared successfully!');
    }
}

function getScoreColor(score) {
    if (score < 500) return '#4caf50';
    if (score < 1500) return '#ff9800';
    return '#f44336';
}

function getScoreCategory(score) {
    if (score < 500) return 'Light';
    if (score < 1500) return 'Medium';
    return 'Heavy';
}

// Usage Chart Functions
function updateUsageChart() {
    const canvas = document.getElementById('usageChart');
    const noDataMessage = document.getElementById('noDataMessage');
    
    if (classificationHistory.length === 0) {
        canvas.style.display = 'none';
        noDataMessage.style.display = 'block';
        return;
    }
    
    canvas.style.display = 'block';
    noDataMessage.style.display = 'none';
    
    // Get last 10 classifications for the chart
    const recentData = classificationHistory.slice(0, 10).reverse();
    
    drawBarChart(canvas, recentData);
}

function drawBarChart(canvas, data) {
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Chart settings
    const padding = 60;
    const chartWidth = width - 2 * padding;
    const chartHeight = height - 2 * padding;
    const barWidth = chartWidth / data.length * 0.8;
    const barSpacing = chartWidth / data.length * 0.2;
    
    // Find max value for scaling
    const maxValue = Math.max(...data.map(item => item.dataUsage));
    const scale = chartHeight / maxValue;
    
    // Set styles
    ctx.font = '12px Inter, sans-serif';
    ctx.textAlign = 'center';
    
    // Draw bars
    data.forEach((item, index) => {
        const barHeight = item.dataUsage * scale;
        const x = padding + index * (barWidth + barSpacing);
        const y = height - padding - barHeight;
        
        // Create gradient for bar
        const gradient = ctx.createLinearGradient(0, y, 0, y + barHeight);
        gradient.addColorStop(0, '#667eea');
        gradient.addColorStop(1, '#764ba2');
        
        // Draw bar
        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth, barHeight);
        
        // Draw value on top of bar
        ctx.fillStyle = '#333';
        ctx.fillText(`${item.dataUsage}MB`, x + barWidth/2, y - 5);
        
        // Draw app name at bottom
        ctx.save();
        ctx.translate(x + barWidth/2, height - padding + 15);
        ctx.rotate(-Math.PI/4);
        ctx.fillText(item.appName, 0, 0);
        ctx.restore();
    });
    
    // Draw axes
    ctx.strokeStyle = '#ccc';
    ctx.lineWidth = 1;
    
    // Y-axis
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.stroke();
    
    // X-axis
    ctx.beginPath();
    ctx.moveTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();
    
    // Y-axis labels
    ctx.fillStyle = '#666';
    ctx.textAlign = 'right';
    for (let i = 0; i <= 5; i++) {
        const value = (maxValue / 5) * i;
        const y = height - padding - (chartHeight / 5) * i;
        ctx.fillText(`${Math.round(value)}MB`, padding - 10, y + 4);
    }
}

// Modal Functions
function showLoginModal() {
    document.getElementById('loginModal').style.display = 'block';
    closeModal('signupModal');
}

function showSignupModal() {
    document.getElementById('signupModal').style.display = 'block';
    closeModal('loginModal');
}

function showVideoModal() {
    document.getElementById('videoModal').style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Authentication Functions
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Simulate login process
    setTimeout(() => {
        isLoggedIn = true;
        currentUser = { email: email, name: email.split('@')[0] };
        
        closeModal('loginModal');
        showSuccessMessage('Login successful! Welcome back!');
        
        // Update UI for logged in user
        updateUIForLoggedInUser();
    }, 1000);
}

function handleSignup(event) {
    event.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    
    // Simulate signup process
    setTimeout(() => {
        isLoggedIn = true;
        currentUser = { email: email, name: name };
        
        closeModal('signupModal');
        showSuccessMessage('Account created successfully! Welcome to NetSort AI!');
        
        // Update UI for logged in user
        updateUIForLoggedInUser();
    }, 1000);
}

// Update UI for logged in user
function updateUIForLoggedInUser() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.innerHTML = `
        <span>Welcome, ${currentUser.name}!</span>
        <button class="nav-btn" onclick="logout()">Logout</button>
    `;
}

// Logout function
function logout() {
    isLoggedIn = false;
    currentUser = null;
    
    const navLinks = document.querySelector('.nav-links');
    navLinks.innerHTML = `
        <button class="nav-btn" onclick="showLoginModal()">Login</button>
        <button class="nav-btn primary" onclick="showSignupModal()">Sign Up</button>
    `;
    
    showSuccessMessage('Logged out successfully!');
}

// Password utilities
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.nextElementSibling;
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

function checkPasswordStrength(password) {
    const strengthBar = document.querySelector('.strength-fill');
    const strengthText = document.querySelector('.strength-text');
    
    let strength = 0;
    let text = 'Very Weak';
    let color = '#dc3545';
    
    if (password.length >= 8) strength += 20;
    if (/[a-z]/.test(password)) strength += 20;
    if (/[A-Z]/.test(password)) strength += 20;
    if (/[0-9]/.test(password)) strength += 20;
    if (/[^A-Za-z0-9]/.test(password)) strength += 20;
    
    if (strength >= 80) {
        text = 'Very Strong';
        color = '#28a745';
    } else if (strength >= 60) {
        text = 'Strong';
        color = '#ffc107';
    } else if (strength >= 40) {
        text = 'Medium';
        color = '#fd7e14';
    } else if (strength >= 20) {
        text = 'Weak';
        color = '#dc3545';
    }
    
    strengthBar.style.width = strength + '%';
    strengthBar.style.background = color;
    strengthText.textContent = text;
    strengthText.style.color = color;
}

// Success message display
function showSuccessMessage(message) {
    const successMessage = document.getElementById('successMessage');
    const successText = document.getElementById('successText');
    
    successText.textContent = message;
    successMessage.style.display = 'flex';
    
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 3000);
}

// Error message display
function showError(message) {
    // Create temporary error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'success-message';
    errorDiv.style.background = '#dc3545';
    errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i><span>${message}</span>`;
    
    document.body.appendChild(errorDiv);
    errorDiv.style.display = 'flex';
    
    setTimeout(() => {
        errorDiv.remove();
    }, 3000);
}

// Chatbot Functions
function initializeChatbot() {
    const chatMessages = document.getElementById('chatMessages');
    
    // Add welcome message
    const welcomeMessage = document.createElement('div');
    welcomeMessage.className = 'message bot-message';
    welcomeMessage.innerHTML = `
        <div class="message-content">
            <p>Hello! I'm your NetSort AI assistant. I can help you with:</p>
            <ul style="margin: 0.5rem 0; padding-left: 1rem;">
                <li>Understanding traffic classification</li>
                <li>Network optimization tips</li>
                <li>App data usage questions</li>
                <li>Technical support</li>
            </ul>
            <p>How can I assist you today?</p>
        </div>
    `;
    
    chatMessages.appendChild(welcomeMessage);
}

function toggleChat() {
    const chatContainer = document.getElementById('chatbotContainer');
    chatbotVisible = !chatbotVisible;
    
    if (chatbotVisible) {
        chatContainer.style.display = 'flex';
    } else {
        chatContainer.style.display = 'none';
    }
}

function clearChat() {
    const chatMessages = document.getElementById('chatMessages');
    chatMessages.innerHTML = '';
    initializeChatbot();
}

function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const message = chatInput.value.trim();
    
    if (!message) return;
    
    // Add user message
    addMessageToChat(message, 'user');
    
    // Clear input
    chatInput.value = '';
    
    // Simulate bot response
    setTimeout(() => {
        const botResponse = generateBotResponse(message);
        addMessageToChat(botResponse, 'bot');
    }, 1000);
}

function sendSuggestion(message) {
    document.getElementById('chatInput').value = message;
    sendMessage();
}

function addMessageToChat(message, sender) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    messageDiv.innerHTML = `
        <div class="message-content">
            <p>${message}</p>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateBotResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    // Predefined responses based on keywords
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
        return "Hello! I'm here to help you with NetSort AI. What would you like to know?";
    }
    
    if (lowerMessage.includes('classify') || lowerMessage.includes('classification')) {
        return "Our traffic classification system analyzes your app usage and provides insights about data consumption, network priority, and optimization recommendations. Try entering an app name and usage time above!";
    }
    
    if (lowerMessage.includes('data') || lowerMessage.includes('usage')) {
        return "Data usage varies by app type. Video streaming uses 1-2GB per hour, gaming uses 50-100MB per hour, and messaging apps use around 20-50MB per hour. Want to classify a specific app?";
    }
    
    if (lowerMessage.includes('network') || lowerMessage.includes('wifi') || lowerMessage.includes('5g')) {
        return "Different apps work best on different networks. Gaming and video calls need low latency (5G/WiFi), while streaming works well on 4G/WiFi. Social media is fine on any network.";
    }
    
    if (lowerMessage.includes('priority') || lowerMessage.includes('latency')) {
        return "Network priority depends on app type: Critical (gaming, video calls), High (streaming, messaging), Medium (social media, browsing), Low (file downloads, updates).";
    }
    
    if (lowerMessage.includes('score') || lowerMessage.includes('performance')) {
        return "The Network Load Score is calculated based on data usage and priority level. Green (0-500) = Light Load, Orange (500-1500) = Medium Load, Red (1500+) = Heavy Load. This helps you understand your network impact!";
    }
    
    if (lowerMessage.includes('history')) {
        return "Your classification history is stored locally on your device and shows all your past analyses. You can view timestamps, data usage, and performance scores. Use the 'Clear History' button to reset if needed.";
    }
    
    if (lowerMessage.includes('help') || lowerMessage.includes('support')) {
        return "I can help you with traffic classification, data usage estimates, network optimization, and understanding our AI system. What specific area would you like help with?";
    }
    
    // Default response
    return "I'm here to help with NetSort AI questions! You can ask me about traffic classification, data usage, network optimization, performance scores, or any technical questions about our platform.";
}

// Utility Functions
function formatBytes(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Add smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.feature-card, .result-card').forEach(el => {
    observer.observe(el);
});

// Add loading states and error handling
window.addEventListener('load', () => {
    // Hide any loading states
    document.body.classList.add('loaded');
});

// Handle form submissions with better UX
document.addEventListener('submit', (e) => {
    const submitBtn = e.target.querySelector('button[type="submit"]');
    if (submitBtn) {
        submitBtn.disabled = true;
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Loading...';
        
        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }, 2000);
    }
});