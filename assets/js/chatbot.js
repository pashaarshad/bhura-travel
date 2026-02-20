/**
 * Bhuraro AI Chatbot Frontend Logic
 */
document.addEventListener('DOMContentLoaded', () => {
    const chatToggle = document.getElementById('chat-toggle');
    const chatWindow = document.getElementById('chat-window');
    const chatClose = document.getElementById('chat-close');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');

    let history = [];

    // Toggle Chat Window
    chatToggle.addEventListener('click', () => {
        chatWindow.classList.toggle('active');
        if (chatWindow.classList.contains('active')) {
            chatInput.focus();
            if (chatMessages.children.length === 0) {
                addMessage('bot', 'Hello! How can I help you with your holiday plans today? ✈️');
            }
            scrollChat();
        }
    });

    chatClose.addEventListener('click', () => {
        chatWindow.classList.remove('active');
    });

    // Handle Form Submission
    chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const text = chatInput.value.trim();
        if (!text) return;

        chatInput.value = '';
        addMessage('user', text);

        const typingIndicator = addTypingIndicator();

        try {
            const response = await fetch('api/chatbot.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: text,
                    history: history
                })
            });

            const data = await response.json();
            typingIndicator.remove();

            if (data.reply) {
                addMessage('bot', data.reply);
                history.push({ type: 'user', text: text });
                history.push({ type: 'bot', text: data.reply });
                if (history.length > 20) history = history.slice(-20);
            } else {
                console.error('Chatbot API Error:', data);
                addMessage('bot', 'I apologize, but I am having trouble connecting to my brain right now.');
            }
        } catch (error) {
            typingIndicator.remove();
            addMessage('bot', 'Network error. Please check your connection.');
            console.error('Chatbot Fetch Error:', error);
        }
    });

    function addMessage(type, text) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message message-${type}`;

        if (type === 'bot') {
            // Escape HTML and then linkify URLs for the bot
            const escaped = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            const linkified = escaped.replace(/(https?:\/\/[^\s]+|[\w-]+\.php[^\s]*)/g, (url) => {
                const label = url.includes('.php') ? url.split('?')[0] : url;
                return `<a href="${url}" ${url.startsWith('http') ? 'target="_blank"' : ''}>${label}</a>`;
            });
            msgDiv.innerHTML = linkified;
        } else {
            msgDiv.textContent = text;
        }

        chatMessages.appendChild(msgDiv);
        scrollChat();
    }

    function addTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message message-bot typing';
        typingDiv.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
        chatMessages.appendChild(typingDiv);
        scrollChat();
        return typingDiv;
    }

    function scrollChat() {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
});
