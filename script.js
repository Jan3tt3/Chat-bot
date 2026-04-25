// Objeto de respuestas
const responses = {
    'hola': '¡Hola! ¿Cómo estás?',
    'adios': '¡Adiós! Que tengas un buen día.',
    'cómo estás': 'Estoy bien, gracias por preguntar.',
    'qué puedes hacer': 'Puedo responder a tus preguntas básicas.'
};

// Función para enviar mensaje
function sendMessage() {
    const input = document.getElementById('user-input');
    const message = input.value.toLowerCase().trim();

    if (message === '') return;

    addMessage(message, 'user');

    const response = getBotResponse(message);
    setTimeout(() => {
        addMessage(response, 'bot');
    }, 500);

    input.value = '';
}

// Agregar mensaje al chat
function addMessage(text, sender) {
    const chatBox = document.getElementById('chat-box');

    const messageElement = document.createElement('div');
    messageElement.classList.add('message', sender);
    messageElement.textContent = text;

    chatBox.appendChild(messageElement);

    chatBox.scrollTop = chatBox.scrollHeight;
}

// Generar respuesta del bot
function getBotResponse(message) {
    return responses[message] || "Lo siento, no entiendo esa pregunta.";
}