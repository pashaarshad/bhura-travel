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
                addMessage('bot', `
                    <div class="chat-quick-replies">
                        <button class="chat-qr-btn" data-link="index.php">🛫 Find Flights</button>
                        <button class="chat-qr-btn" data-link="hotels.php">🏨 Book Hotels</button>
                        <button class="chat-qr-btn" data-link="cars.php">🚗 Rent a Car</button>
                        <button class="chat-qr-btn" data-link="tours.php">🏝️ Tour Packages</button>
                        <button class="chat-qr-btn" data-link="blog.php">📖 Travel Articles</button>
                    </div>
                `);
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
            // The bot now sends clean, formatting-safe HTML (buttons, links).
            // We directly assign it to innerHTML to render the elements properly.
            msgDiv.innerHTML = text;
        } else {
            // User input requires textContent to prevent XSS.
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

    // Handle Quick Reply Clicks
    chatMessages.addEventListener('click', (e) => {
        if (e.target.classList.contains('chat-qr-btn')) {
            const title = e.target.textContent;
            const link = e.target.getAttribute('data-link');
            
            // Fade out the buttons so they aren't spammed repeatedly
            const parent = e.target.closest('.chat-quick-replies');
            if (parent) {
                parent.style.pointerEvents = 'none';
                parent.style.opacity = '0.6';
                parent.style.transition = 'opacity 0.3s';
            }

            // Simulate user sending message
            addMessage('user', `I am looking for ${title}`);

            // Simulate bot response
            const typingIndicator = addTypingIndicator();
            setTimeout(() => {
                typingIndicator.remove();
                addMessage('bot', `Okay! You can click right here to get it: <br><br> <a href="${link}" style="display:inline-block; background:#00BCD4; color:white; padding:8px 16px; border-radius:8px; text-decoration:none; font-weight:600;">Go to ${title} ↗</a> <br><br> Thank you!`);
            }, 700);
        }
    });

});
