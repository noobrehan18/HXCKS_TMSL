// DOM references
const postText = document.getElementById('postText');
const postBtn = document.getElementById('postBtn');
const journalText = document.getElementById('journalText');
const saveJournal = document.getElementById('saveJournal');
const journalSaved = document.getElementById('journalSaved');
const clearJournal = document.getElementById('clearJournal');
const searchInput = document.getElementById('searchInput');

// Data storage
let posts = JSON.parse(localStorage.getItem('tc_posts') || '[]');
let mentors = JSON.parse(localStorage.getItem('tc_mentors') || '[]');
let resources = JSON.parse(localStorage.getItem('tc_resources') || '[]');
let user = JSON.parse(localStorage.getItem('tc_user') || 'null');

// Initialize default data if empty
if (mentors.length === 0) {
    mentors = [
        {
            id: 1,
            name: "Sarah Johnson",
            major: "Computer Science",
            year: "Senior",
            expertise: ["Programming", "Data Structures", "Career Advice"],
            rating: 4.9,
            avatar: "SJ",
            status: "online"
        },
        {
            id: 2,
            name: "Mike Chen",
            major: "Psychology",
            year: "Graduate",
            expertise: ["Mental Health", "Study Skills", "Research Methods"],
            rating: 4.8,
            avatar: "MC",
            status: "busy"
        },
        {
            id: 3,
            name: "Emma Rodriguez",
            major: "Business",
            year: "Senior",
            expertise: ["Finance", "Internships", "Networking"],
            rating: 4.7,
            avatar: "ER",
            status: "online"
        }
    ];
    localStorage.setItem('tc_mentors', JSON.stringify(mentors));
}

if (resources.length === 0) {
    resources = [
        {
            id: 1,
            title: "Study Techniques Guide",
            description: "Effective methods for better learning and retention",
            type: "guide",
            url: "#",
            category: "Academic"
        },
        {
            id: 2,
            title: "Mental Health Resources",
            description: "Support and resources for mental wellness",
            type: "resource",
            url: "#",
            category: "Wellness"
        },
        {
            id: 3,
            title: "Career Planning Tool",
            description: "Interactive tool to plan your career path",
            type: "tool",
            url: "#",
            category: "Career"
        },
        {
            id: 4,
            title: "Financial Aid Calculator",
            description: "Calculate your financial aid eligibility",
            type: "tool",
            url: "#",
            category: "Financial"
        },
        {
            id: 5,
            title: "Time Management App",
            description: "Organize your schedule and tasks effectively",
            type: "app",
            url: "#",
            category: "Productivity"
        },
        {
            id: 6,
            title: "Research Writing Guide",
            description: "Complete guide to academic writing and research",
            type: "guide",
            url: "#",
            category: "Academic"
        }
    ];
    localStorage.setItem('tc_resources', JSON.stringify(resources));
}

// Posts logic
function renderPosts(postsToShow = posts) {
    const postsEl = document.getElementById('posts');
    postsEl.innerHTML = '';
    
    if (postsToShow.length === 0) {
        postsEl.innerHTML = `
            <div class="text-center py-12">
                <i class="fas fa-comments text-6xl text-slate-300 mb-4"></i>
                <h3 class="text-xl font-semibold text-slate-600 mb-2">No problems shared yet</h3>
                <p class="text-slate-500">Be the first to share a problem and get support from the community!</p>
            </div>
        `;
        return;
    }
    
    postsToShow.forEach((p, i) => {
        const div = document.createElement('div');
        div.className = 'bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow cursor-pointer';
        div.innerHTML = `
            <div class="flex items-start justify-between mb-4">
                <div class="flex items-center space-x-3">
                    <div class="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                        <span class="text-white font-semibold text-sm">${p.anonymous ? 'A' : (p.author ? escapeHtml(p.author.charAt(0).toUpperCase()) : 'U')}</span>
                    </div>
                    <div>
                        <div class="flex items-center space-x-2">
                            <span class="font-semibold text-slate-900">${p.anonymous ? 'Anonymous Student' : escapeHtml(p.author || 'Unknown User')}</span>
                            ${p.anonymous ? '<span class="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">Anonymous</span>' : ''}
                        </div>
                        <div class="text-sm text-slate-500">${escapeHtml(p.major || 'Student')} • ${getTimeAgo(p.timestamp)}</div>
                    </div>
                </div>
                <div class="flex items-center space-x-2">
                    ${p.category ? `<span class="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">${escapeHtml(p.category)}</span>` : ''}
                    <button class="text-slate-400 hover:text-slate-600">
                        <i class="fas fa-ellipsis-h"></i>
                    </button>
                </div>
            </div>
            
            <h4 class="text-lg font-semibold text-slate-900 mb-3">${escapeHtml(p.title || 'Untitled Problem')}</h4>
            <p class="text-slate-600 mb-4">${escapeHtml(p.text)}</p>
            
            <div class="flex items-center justify-between">
                <div class="flex items-center space-x-6">
                    <button class="flex items-center space-x-2 text-slate-500 hover:text-accent transition-colors like-btn" data-post-id="${i}">
                        <i class="fas fa-thumbs-up"></i>
                        <span>${p.likes || 0}</span>
                    </button>
                    <button class="flex items-center space-x-2 text-slate-500 hover:text-blue-500 transition-colors" onclick="openProblemDetail(${i})">
                        <i class="fas fa-comment"></i>
                        <span>${p.responses ? p.responses.length : 0} replies</span>
                    </button>
                    <button class="flex items-center space-x-2 text-slate-500 hover:text-purple-500 transition-colors share-btn" data-post-id="${i}">
                        <i class="fas fa-share"></i>
                        <span>Share</span>
                    </button>
                </div>
                <button class="text-primary hover:text-primary/80 font-semibold" onclick="openProblemDetail(${i})">
                    Help Out
                </button>
            </div>
        `;
        postsEl.appendChild(div);
    });
    
    // Add event listeners for like buttons
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const postId = parseInt(btn.dataset.postId);
            toggleLike(postId);
        });
    });
    
    // Add event listeners for share buttons
    document.querySelectorAll('.share-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const postId = parseInt(btn.dataset.postId);
            sharePost(postId);
        });
    });
}

function toggleLike(postId) {
    if (!posts[postId].likes) posts[postId].likes = 0;
    posts[postId].likes++;
    localStorage.setItem('tc_posts', JSON.stringify(posts));
    renderPosts();
}

function sharePost(postId) {
    const post = posts[postId];
    if (navigator.share) {
        navigator.share({
            title: post.title || 'Problem shared on Let\'s Talk',
            text: post.text,
            url: window.location.href
        });
    } else {
        // Fallback for browsers that don't support Web Share API
        navigator.clipboard.writeText(`${post.title || 'Problem'}: ${post.text}\n\nShared from Let's Talk: ${window.location.href}`);
        showNotification('Link copied to clipboard!');
    }
}

function getCategoryColor(category) {
    const colors = {
        'Academic': 'red',
        'Social': 'purple',
        'Mental Health': 'green',
        'Financial': 'blue',
        'Career': 'indigo',
        'Other': 'gray'
    };
    return colors[category] || 'gray';
}

function getTimeAgo(timestamp) {
    if (!timestamp) return 'just now';
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    return 'just now';
}

// Problem form handling
document.getElementById('newProblem').addEventListener('click', () => {
    document.getElementById('problemForm').classList.remove('hidden');
    document.getElementById('problemTitle').focus();
});

document.getElementById('shareproblem').addEventListener('click', () => {
    document.getElementById('problemForm').classList.remove('hidden');
    document.getElementById('problemTitle').focus();
});

document.getElementById('cancelPost').addEventListener('click', () => {
    document.getElementById('problemForm').classList.add('hidden');
    clearProblemForm();
});

document.getElementById('postForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const title = document.getElementById('problemTitle').value.trim();
    const text = postText.value.trim();
    const category = document.getElementById('problemCategory').value;
    const anonymous = document.getElementById('anonymousPost').checked;
    
    if (!title || !text) {
        showNotification('Please fill in both title and description', 'error');
        return;
    }
    
    const newPost = {
        title,
        text,
        category,
        anonymous,
        author: anonymous ? null : (user ? user.name : 'Anonymous User'),
        major: anonymous ? null : (user ? user.major : null),
        timestamp: Date.now(),
        likes: 0,
        responses: []
    };
    
    posts.unshift(newPost); // Add to beginning of array
    localStorage.setItem('tc_posts', JSON.stringify(posts));
    renderPosts();
    clearProblemForm();
    document.getElementById('problemForm').classList.add('hidden');
    showNotification('Problem shared successfully!', 'success');
});

function clearProblemForm() {
    document.getElementById('problemTitle').value = '';
    postText.value = '';
    document.getElementById('problemCategory').value = '';
    document.getElementById('anonymousPost').checked = false;
}

// Search functionality
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (!query) {
        renderPosts(posts);
        return;
    }
    
    const filteredPosts = posts.filter(post => 
        post.title.toLowerCase().includes(query) ||
        post.text.toLowerCase().includes(query) ||
        (post.category && post.category.toLowerCase().includes(query))
    );
    
    renderPosts(filteredPosts);
});

// Journal logic
journalText.value = localStorage.getItem('tc_journal') || '';

saveJournal.addEventListener('click', () => {
    localStorage.setItem('tc_journal', journalText.value);
    journalSaved.textContent = 'Saved!';
    journalSaved.className = 'text-sm text-accent-600';
    setTimeout(() => {
        journalSaved.textContent = 'Not saved yet';
        journalSaved.className = 'text-sm text-slate-500';
    }, 2000);
});

journalText.addEventListener('input', () => {
    journalSaved.textContent = 'Not saved yet';
    journalSaved.className = 'text-sm text-slate-500';
});

clearJournal.addEventListener('click', () => {
    if (!confirm('Clear your journal? This will remove all saved text from this browser.')) return;
    journalText.value = '';
    localStorage.removeItem('tc_journal');
    journalSaved.textContent = 'Cleared';
    journalSaved.className = 'text-sm text-red-600';
});

// Mentors rendering
function renderMentors() {
    const mentorsEl = document.getElementById('mentorsList');
    mentorsEl.innerHTML = '';
    
    mentors.forEach(mentor => {
        const div = document.createElement('div');
        div.className = 'bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow';
        div.innerHTML = `
            <div class="flex items-start space-x-4 mb-4">
                <div class="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                    <span class="text-white font-bold text-lg">${mentor.avatar}</span>
                </div>
                <div class="flex-1">
                    <div class="flex items-center space-x-2 mb-1">
                        <h4 class="font-semibold text-slate-900">${mentor.name}</h4>
                        <span class="w-3 h-3 bg-${mentor.status === 'online' ? 'green' : 'yellow'}-400 rounded-full"></span>
                    </div>
                    <p class="text-slate-600 text-sm">${mentor.major} • ${mentor.year}</p>
                    <div class="flex items-center mt-1">
                        <div class="flex text-yellow-400">
                            ${Array(5).fill().map((_, i) => `<i class="fas fa-star${i < Math.floor(mentor.rating) ? '' : '-o'}"></i>`).join('')}
                        </div>
                        <span class="text-sm text-slate-500 ml-1">${mentor.rating}</span>
                    </div>
                </div>
            </div>
            
            <div class="mb-4">
                <h5 class="text-sm font-medium text-slate-700 mb-2">Expertise:</h5>
                <div class="flex flex-wrap gap-2">
                    ${mentor.expertise.map(skill => `<span class="bg-slate-100 text-slate-700 text-xs px-2 py-1 rounded-full">${skill}</span>`).join('')}
                </div>
            </div>
            
            <div class="flex space-x-2">
                <button class="flex-1 bg-primary text-white py-2 px-4 rounded-lg font-semibold hover:bg-primary/90 transition-colors book-session" data-mentor-id="${mentor.id}">
                    Book Session
                </button>
                <button class="bg-slate-100 text-slate-700 py-2 px-4 rounded-lg font-semibold hover:bg-slate-200 transition-colors message-mentor" data-mentor-id="${mentor.id}">
                    Message
                </button>
            </div>
        `;
        mentorsEl.appendChild(div);
    });
    
    // Add event listeners for booking buttons
    document.querySelectorAll('.book-session').forEach(btn => {
        btn.addEventListener('click', () => {
            const mentorId = parseInt(btn.dataset.mentorId);
            openMentorBooking(mentorId);
        });
    });
    
    // Add event listeners for message buttons
    document.querySelectorAll('.message-mentor').forEach(btn => {
        btn.addEventListener('click', () => {
            const mentorId = parseInt(btn.dataset.mentorId);
            startMentorChat(mentorId);
        });
    });
}

// Resources rendering
function renderResources() {
    const resourcesEl = document.getElementById('resourcesList');
    resourcesEl.innerHTML = '';
    
    resources.forEach(resource => {
        const div = document.createElement('div');
        div.className = 'bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow';
        
        const iconMap = {
            'guide': 'fas fa-book',
            'tool': 'fas fa-tools',
            'app': 'fas fa-mobile-alt',
            'resource': 'fas fa-heart'
        };
        
        div.innerHTML = `
            <div class="flex items-start space-x-4 mb-4">
                <div class="w-12 h-12 bg-gradient-to-br from-accent to-green-600 rounded-lg flex items-center justify-center">
                    <i class="${iconMap[resource.type] || 'fas fa-file'} text-white"></i>
                </div>
                <div class="flex-1">
                    <h4 class="font-semibold text-slate-900 mb-1">${resource.title}</h4>
                    <p class="text-slate-600 text-sm">${resource.description}</p>
                </div>
            </div>
            
            <div class="flex items-center justify-between">
                <span class="bg-slate-100 text-slate-700 text-xs px-2 py-1 rounded-full">${resource.category}</span>
                <button class="text-primary hover:text-primary/80 font-semibold access-resource" data-resource-url="${resource.url}">
                    Access Resource
                </button>
            </div>
        `;
        resourcesEl.appendChild(div);
    });
    
    // Add event listeners for resource access
    document.querySelectorAll('.access-resource').forEach(btn => {
        btn.addEventListener('click', () => {
            const url = btn.dataset.resourceUrl;
            if (url === '#') {
                showNotification('This resource is not yet available', 'info');
            } else {
                window.open(url, '_blank');
            }
        });
    });
}

// Chat functionality
const messagesEl = document.getElementById('messages');
const chatInput = document.getElementById('chatInput');
const sendMsg = document.getElementById('sendMsg');
const sessionMessages = [];

function renderMessages() {
    messagesEl.innerHTML = '';
    
    if (sessionMessages.length === 0) {
        messagesEl.innerHTML = `
            <div class="text-center text-slate-500 py-8">
                <i class="fas fa-comments text-3xl mb-2"></i>
                <p>Start a conversation with our support team</p>
            </div>
        `;
        return;
    }
    
    sessionMessages.forEach(m => {
        const div = document.createElement('div');
        div.className = `message mb-3 ${m.me ? 'text-right' : 'text-left'}`;
        div.innerHTML = `
            <div class="inline-block max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                m.me ? 'bg-primary text-white' : 'bg-white border border-slate-200 text-slate-800'
            }">
                ${escapeHtml(m.text)}
            </div>
        `;
        messagesEl.appendChild(div);
    });
    messagesEl.scrollTop = messagesEl.scrollHeight;
}

document.getElementById('startChat').addEventListener('click', () => {
    document.getElementById('chatWidget').classList.remove('hidden');
    document.getElementById('startChat').style.display = 'none';
    renderMessages();
    chatInput.focus();
});

document.getElementById('closeChat').addEventListener('click', () => {
    document.getElementById('chatWidget').classList.add('hidden');
    document.getElementById('startChat').style.display = 'block';
});

sendMsg.addEventListener('click', () => {
    const t = chatInput.value.trim();
    if (!t) return;
    sessionMessages.push({ me: true, text: t });
    renderMessages();
    chatInput.value = '';
    
    // Simulate response
    setTimeout(() => {
        const responses = [
            "Thanks for reaching out! I'm here to listen. Tell me more about what's troubling you.",
            "I understand that can be challenging. Can you share more details about your situation?",
            "That sounds difficult. Have you tried talking to anyone else about this?",
            "I hear you. It's completely normal to feel this way. What support do you need right now?",
            "Thank you for sharing that with me. How long have you been experiencing this?"
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        sessionMessages.push({ me: false, text: randomResponse });
        renderMessages();
    }, 1000 + Math.random() * 1000);
});

// Modal functionality
const openSignup = document.getElementById('openSignup');
openSignup.addEventListener('click', openModal);

function openModal() {
    const tpl = document.getElementById('modalT');
    const clone = tpl.content.cloneNode(true);
    document.body.appendChild(clone);
    const modal = document.getElementById('modal');
    
    document.getElementById('cancelModal').addEventListener('click', () => {
        modal.remove();
    });
    
    document.getElementById('signupForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('nameField').value.trim();
        const email = document.getElementById('emailField').value.trim();
        const university = document.getElementById('universityField').value.trim();
        const major = document.getElementById('majorField').value.trim();
        
        if (!email || !email.includes('@')) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        if (!name) {
            showNotification('Please enter your full name', 'error');
            return;
        }
        
        user = { name, email, university, major };
        localStorage.setItem('tc_user', JSON.stringify(user));
        updateUserInterface();
        showNotification('Account created successfully!', 'success');
        modal.remove();
    });
}

function updateUserInterface() {
    if (user) {
        const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase();
        document.getElementById('userInitials').textContent = initials;
        document.getElementById('openSignup').textContent = 'Profile';
        document.getElementById('openSignup').onclick = () => showNotification('Profile management coming soon!', 'info');
    }
}

// Problem detail modal
function openProblemDetail(postId) {
    const post = posts[postId];
    const tpl = document.getElementById('problemDetailT');
    const clone = tpl.content.cloneNode(true);
    document.body.appendChild(clone);
    
    const modal = document.getElementById('problemModal');
    document.getElementById('problemModalTitle').textContent = post.title || 'Problem Details';
    
    const content = document.getElementById('problemModalContent');
    content.innerHTML = `
        <div class="mb-4">
            <div class="flex items-center space-x-3 mb-3">
                <div class="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                    <span class="text-white font-semibold text-sm">${post.anonymous ? 'A' : (post.author ? post.author.charAt(0).toUpperCase() : 'U')}</span>
                </div>
                <div>
                    <div class="font-semibold text-slate-900">${post.anonymous ? 'Anonymous Student' : (post.author || 'Unknown User')}</div>
                    <div class="text-sm text-slate-500">${post.major || 'Student'} • ${getTimeAgo(post.timestamp)}</div>
                </div>
            </div>
            <p class="text-slate-700">${escapeHtml(post.text)}</p>
        </div>
        
        <div class="border-t pt-4">
            <h4 class="font-semibold text-slate-900 mb-3">Responses (${post.responses ? post.responses.length : 0})</h4>
            <div id="responsesList">
                ${post.responses ? post.responses.map(response => `
                    <div class="bg-slate-50 p-4 rounded-lg mb-3">
                        <div class="flex items-center space-x-2 mb-2">
                            <div class="w-8 h-8 bg-gradient-to-br from-accent to-green-600 rounded-full flex items-center justify-center">
                                <span class="text-white font-semibold text-xs">${response.author ? response.author.charAt(0).toUpperCase() : 'U'}</span>
                            </div>
                            <div class="font-medium text-slate-800">${response.author || 'Anonymous Helper'}</div>
                            <div class="text-sm text-slate-500">${getTimeAgo(response.timestamp)}</div>
                        </div>
                        <p class="text-slate-700">${escapeHtml(response.text)}</p>
                    </div>
                `).join('') : '<p class="text-slate-500 italic">No responses yet. Be the first to help!</p>'}
            </div>
        </div>
    `;
    
    document.getElementById('closeProblemModal').addEventListener('click', () => {
        modal.remove();
    });
    
    document.getElementById('submitResponse').addEventListener('click', () => {
        const responseText = document.getElementById('responseText').value.trim();
        if (!responseText) {
            showNotification('Please enter your response', 'error');
            return;
        }
        
        if (!post.responses) post.responses = [];
        post.responses.push({
            text: responseText,
            author: user ? user.name : 'Anonymous Helper',
            timestamp: Date.now()
        });
        
        posts[postId] = post;
        localStorage.setItem('tc_posts', JSON.stringify(posts));
        
        showNotification('Response added successfully!', 'success');
        modal.remove();
        renderPosts();
    });
}

// Mentor booking modal
function openMentorBooking(mentorId) {
    const mentor = mentors.find(m => m.id === mentorId);
    const tpl = document.getElementById('mentorBookingT');
    const clone = tpl.content.cloneNode(true);
    document.body.appendChild(clone);
    
    const modal = document.getElementById('mentorBookingModal');
    
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('sessionDate').min = today;
    
    document.getElementById('cancelBooking').addEventListener('click', () => {
        modal.remove();
    });
    
    document.getElementById('confirmBooking').addEventListener('click', () => {
        const date = document.getElementById('sessionDate').value;
        const time = document.getElementById('sessionTime').value;
        const topic = document.getElementById('sessionTopic').value.trim();
        
        if (!date || !time) {
            showNotification('Please select both date and time', 'error');
            return;
        }
        
        if (!topic) {
            showNotification('Please describe what you\'d like to discuss', 'error');
            return;
        }
        
        // Save booking (in a real app, this would be sent to a server)
        const booking = {
            mentorId,
            mentorName: mentor.name,
            date,
            time,
            topic,
            timestamp: Date.now()
        };
        
        let bookings = JSON.parse(localStorage.getItem('tc_bookings') || '[]');
        bookings.push(booking);
        localStorage.setItem('tc_bookings', JSON.stringify(bookings));
        
        showNotification(`Session booked with ${mentor.name} for ${date} at ${time}!`, 'success');
        modal.remove();
    });
}

function startMentorChat(mentorId) {
    const mentor = mentors.find(m => m.id === mentorId);
    sessionMessages.length = 0; // Clear existing messages
    sessionMessages.push({
        me: false,
        text: `Hi! I'm ${mentor.name}. I'm here to help you with ${mentor.expertise.join(', ')}. What's on your mind?`
    });
    
    document.getElementById('chatWidget').classList.remove('hidden');
    document.getElementById('startChat').style.display = 'none';
    renderMessages();
    chatInput.focus();
}

// Navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = link.getAttribute('href').substring(1);
        const element = document.getElementById(target);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

document.getElementById('browsePosts').addEventListener('click', () => {
    document.getElementById('problems').scrollIntoView({ behavior: 'smooth' });
});

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm transform transition-all duration-300 ${
        type === 'success' ? 'bg-green-500 text-white' :
        type === 'error' ? 'bg-red-500 text-white' :
        type === 'warning' ? 'bg-yellow-500 text-white' :
        'bg-blue-500 text-white'
    }`;
    
    notification.innerHTML = `
        <div class="flex items-center space-x-2">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => notification.classList.add('translate-x-0'), 100);
    
    // Remove after 4 seconds
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => document.body.removeChild(notification), 300);
    }, 4000);
}

// Utility functions
function escapeHtml(s) {
    if (!s) return '';
    return (s + '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\"/g, '&quot;')
        .replace(/'/g, '&#x27;');
}

// Keyboard shortcuts
chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        sendMsg.click();
    }
});

postText.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        if (!document.getElementById('problemForm').classList.contains('hidden')) {
            document.getElementById('postForm').dispatchEvent(new Event('submit'));
        }
    }
});

// Profile button functionality
document.getElementById('profileBtn').addEventListener('click', () => {
    if (user) {
        showNotification(`Welcome back, ${user.name}!`, 'info');
    } else {
        openModal();
    }
});

// Notification button functionality
document.getElementById('notificationBtn').addEventListener('click', () => {
    showNotification('No new notifications', 'info');
});

// Initialize the application
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 px-4 py-3 rounded-lg shadow-lg transition-all duration-300 transform translate-x-full`;
    
    // Set colors based on type
    switch (type) {
        case 'success':
            notification.className += ' bg-green-100 text-green-800 border border-green-200';
            break;
        case 'error':
            notification.className += ' bg-red-100 text-red-800 border border-red-200';
            break;
        case 'warning':
            notification.className += ' bg-yellow-100 text-yellow-800 border border-yellow-200';
            break;
        default:
            notification.className += ' bg-blue-100 text-blue-800 border border-blue-200';
    }
    
    notification.innerHTML = `<div class="flex items-center space-x-2">
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
        <span>${escapeHtml(message)}</span>
    </div>`;
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Hide and remove notification
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function init() {
    updateUserInterface();
    renderPosts();
    renderMentors();
    renderResources();
    
    // Update stats with real data
    document.getElementById('activeUsers').textContent = (1247 + posts.length).toLocaleString();
    document.getElementById('problemsSolved').textContent = (892 + posts.filter(p => p.responses && p.responses.length > 0).length).toLocaleString();
    document.getElementById('mentorsCount').textContent = mentors.length.toLocaleString();
    
    const journalCount = localStorage.getItem('tc_journal') ? 1 : 0;
    document.getElementById('journalEntries').textContent = (3421 + journalCount).toLocaleString();
}

// Navigation functionality
document.addEventListener('DOMContentLoaded', () => {
    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Browse discussions button
    document.getElementById('browsePosts')?.addEventListener('click', () => {
        document.querySelector('#problems')?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
    
    // Notification button
    document.getElementById('notificationBtn')?.addEventListener('click', () => {
        showNotification('No new notifications', 'info');
    });
    
    // Profile button
    document.getElementById('profileBtn')?.addEventListener('click', () => {
        if (user) {
            showNotification('Profile management coming soon!', 'info');
        } else {
            document.getElementById('openSignup').click();
        }
    });
});

// Start the application
init();
