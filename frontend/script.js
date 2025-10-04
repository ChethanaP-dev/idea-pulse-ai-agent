// Global variables
let isLoading = false;

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    
    // Add event listeners
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !isLoading) {
            // Add click animation to send button
            sendBtn.style.transform = 'scale(0.9)';
            setTimeout(() => {
                sendBtn.style.transform = '';
            }, 150);
            sendMessage();
        }
    });
    
    input.addEventListener('input', function() {
        // Enable/disable send button based on input
        const hasText = input.value.trim();
        sendBtn.disabled = !hasText || isLoading;
        
        // Add subtle animation when typing
        if (hasText) {
            input.style.transform = 'scale(1.01)';
            setTimeout(() => {
                input.style.transform = '';
            }, 200);
        }
    });
    
    // Add click animation to send button
    sendBtn.addEventListener('click', function() {
        if (!isLoading && input.value.trim()) {
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        }
    });
    
    // Initial state
    sendBtn.disabled = true;
    
    // Add entrance animation to the whole container
    const container = document.querySelector('.chat-container');
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    setTimeout(() => {
        container.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 100);
});

async function sendMessage() {
    if (isLoading) return;
    
    const input = document.getElementById("user-input");
    const message = input.value.trim();
    
    if (!message) return;

    // Add user message to chat
    addMessage("You", message, "user");
    input.value = "";
    
    // Show loading state
    setLoadingState(true);
    hideError();

    try {
        const response = await fetch("http://127.0.0.1:5000/chat", {
            method: "POST",
            headers: { 
                "Content-Type": "application/json" 
            },
            body: JSON.stringify({ message })
        });

        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || `HTTP error! status: ${response.status}`);
        }

        // Add bot response
        addMessage("Idea Pulse", data.reply, "bot");
        
    } catch (error) {
        console.error('Error:', error);
        showError(`Sorry, I'm having trouble right now. ${error.message}`);
    } finally {
        setLoadingState(false);
    }
}

function addMessage(sender, text, type) {
    const chatBox = document.getElementById("chat-box");
    
    // Remove welcome message if it exists
    const welcomeMessage = chatBox.querySelector('.welcome-message');
    if (welcomeMessage) {
        welcomeMessage.style.animation = 'fadeOut 0.3s ease-out forwards';
        setTimeout(() => welcomeMessage.remove(), 300);
    }
    
    const messageDiv = document.createElement("div");
    messageDiv.classList.add(`${type}-message`);
    
    const contentDiv = document.createElement("div");
    contentDiv.classList.add("message-content");
    
    if (type === "bot") {
        contentDiv.innerHTML = `<i class="fas fa-robot"></i><p>${escapeHtml(text)}</p>`;
    } else {
        contentDiv.innerHTML = `<p>${escapeHtml(text)}</p>`;
    }
    
    messageDiv.appendChild(contentDiv);
    chatBox.appendChild(messageDiv);
    
    // Add entrance animation
    messageDiv.style.opacity = '0';
    messageDiv.style.transform = 'translateY(30px) scale(0.9)';
    
    // Trigger animation
    setTimeout(() => {
        messageDiv.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        messageDiv.style.opacity = '1';
        messageDiv.style.transform = 'translateY(0) scale(1)';
    }, 50);
    
    // Smooth scroll to bottom with delay for animation
    setTimeout(() => {
        chatBox.scrollTo({
            top: chatBox.scrollHeight,
            behavior: 'smooth'
        });
    }, 200);
    
    // Add subtle pulse effect to new messages
    setTimeout(() => {
        contentDiv.style.animation = 'pulse 0.6s ease-out';
    }, 100);
}

function setLoadingState(loading) {
    isLoading = loading;
    const sendBtn = document.getElementById('send-btn');
    const typingIndicator = document.getElementById('typing-indicator');
    
    sendBtn.disabled = loading;
    
    if (loading) {
        typingIndicator.classList.remove('hidden');
    } else {
        typingIndicator.classList.add('hidden');
    }
}

function showError(message) {
    const errorDiv = document.getElementById('error-message');
    errorDiv.textContent = message;
    errorDiv.classList.remove('hidden');
    
    // Auto-hide error after 5 seconds
    setTimeout(() => {
        hideError();
    }, 5000);
}

function hideError() {
    const errorDiv = document.getElementById('error-message');
    errorDiv.classList.add('hidden');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Add some helpful keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K to focus input
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('user-input').focus();
    }
    
    // Escape to clear input
    if (e.key === 'Escape') {
        const input = document.getElementById('user-input');
        if (input.value) {
            input.value = '';
            input.focus();
        }
    }
});
