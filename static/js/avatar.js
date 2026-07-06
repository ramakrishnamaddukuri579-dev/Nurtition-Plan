document.addEventListener('DOMContentLoaded', function() {
    const avatarCharacterContainer = document.getElementById('avatar-character-container');
    const avatarEmoji = document.getElementById('avatar-character-emoji');
    const chatBox = document.getElementById('avatar-chat-box');
    const closeBtn = document.getElementById('avatar-chat-close');
    const chatInput = document.getElementById('avatar-chat-input');
    const sendBtn = document.getElementById('avatar-chat-send');
    const messagesContainer = document.getElementById('avatar-chat-messages');

    // Toggle chat visibility
    avatarCharacterContainer.addEventListener('click', function() {
        if (chatBox.style.display === 'none' || chatBox.style.display === '') {
            chatBox.style.display = 'flex';
            chatInput.focus();
        } else {
            chatBox.style.display = 'none';
        }
    });

    closeBtn.addEventListener('click', function() {
        chatBox.style.display = 'none';
    });

    // Send message functions
    function appendMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('avatar-message');
        msgDiv.classList.add(sender === 'user' ? 'message-user' : 'message-bot');
        msgDiv.innerHTML = text; // Allow HTML from bot (e.g. <br>)
        messagesContainer.appendChild(msgDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function removeAnimations() {
        avatarEmoji.classList.remove('animate-wave');
        avatarEmoji.classList.remove('animate-present');
    }

    function handleGesture(gesture) {
        removeAnimations();
        if (gesture === 'wave') {
            avatarEmoji.classList.add('animate-wave');
            // Remove animation after a few seconds
            setTimeout(removeAnimations, 3000);
        } else if (gesture === 'present' || gesture === 'thumbs_up') {
            avatarEmoji.classList.add('animate-present');
            setTimeout(removeAnimations, 2000);
        }
    }

    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;

        appendMessage(message, 'user');
        chatInput.value = '';

        // API call to avatar/chat/
        fetch('/avatar/chat/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: message })
        })
        .then(response => response.json())
        .then(data => {
            appendMessage(data.text, 'bot');
            if (data.gesture) {
                handleGesture(data.gesture);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            appendMessage("Sorry, I'm having trouble connecting right now.", 'bot');
        });
    }

    sendBtn.addEventListener('click', sendMessage);

    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
});
