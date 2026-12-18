async function sendMessage() {
    const input = document.getElementById('messageInput');
    const text = input.value.trim();
    if (text === '') {
        alert('Please write a message first!');
        return;
    }

    // Save locally
    messages.push({ text: text });
    localStorage.setItem('anonymousMessages', JSON.stringify(messages));
    renderMessages();

    const formData = new FormData();
    formData.append('message', text);

    await fetch('https://formsubmit.co/caraanargem@gmail.com', {
        method: 'POST',
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
    });

    input.value = '';
    alert('Your anonymous message has been sent!');
}

document.getElementById('anonymousForm').addEventListener('submit', function(e) {
    e.preventDefault();
    sendMessage();
});
