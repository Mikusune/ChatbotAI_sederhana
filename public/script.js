document.addEventListener('DOMContentLoaded', () => {
    const chatBox = document.getElementById('chat-box');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');

    // SVG icons for avatars
    const userAvatarSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;
    const botAvatarSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8V4H8"/><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 18v-2a3 3 0 0 0-3-3H9a3 3 0 0 0-3 3v2"/></svg>`;

    const sendMessage = async () => {
        const messageText = userInput.value.trim();
        if (messageText === '') return;

        addMessage(messageText, 'user');
        userInput.value = '';
        showTypingIndicator();

        try {
            const response = await fetch('/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ message: messageText }),
            });
            
            hideTypingIndicator();

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Something went wrong');
            }

            const data = await response.json();
            addMessage(data.message, 'bot');
        } catch (error) {
            hideTypingIndicator();
            console.error('Error:', error);
            addMessage(`Sorry, I encountered an error: ${error.message}`, 'bot');
        }
    };

    const addMessage = (text, sender) => {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', `${sender}-message`);

        const avatar = document.createElement('div');
        avatar.classList.add('avatar');
        avatar.innerHTML = sender === 'user' ? userAvatarSVG : botAvatarSVG;

        const messageContent = document.createElement('div');
        messageContent.classList.add('message-content');
        messageContent.textContent = text;

        messageElement.appendChild(avatar);
        messageElement.appendChild(messageContent);
        chatBox.appendChild(messageElement);
        scrollToBottom();
    };

    const showTypingIndicator = () => {
        let indicator = chatBox.querySelector('.typing-indicator');
        if (!indicator) {
            indicator = document.createElement('div');
            indicator.classList.add('message', 'bot-message', 'typing-indicator');
            indicator.innerHTML = `
                <div class="avatar">
                    ${botAvatarSVG}
                </div>
                <div class="message-content">
                    <span></span><span></span><span></span>
                </div>
            `;
            chatBox.appendChild(indicator);
            scrollToBottom();
        }
    };

    const hideTypingIndicator = () => {
        const indicator = chatBox.querySelector('.typing-indicator');
        if (indicator) {
            indicator.remove();
        }
    };

    const scrollToBottom = () => {
        chatBox.scrollTop = chatBox.scrollHeight;
    };

    sendBtn.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
});