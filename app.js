const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const micBtn = document.getElementById('mic-btn');
const stopSpeechBtn = document.getElementById('stop-speech-btn');
const languageSelect = document.getElementById('language-select');
const welcomeMessage = document.getElementById('welcome-message');

// Multilingual Welcome Messages
const welcomeMessages = {
    'en-EN': 'Namaste! I am your farming assistant. Ask me about crops, weather, or pests. You can type or click the mic to speak.',
    'hi-IN': 'नमस्ते! मैं आपका कृषि सहायक हूं। फसलों, मौसम या कीटों के बारे में मुझसे पूछें। आप टाइप कर सकते हैं या माइक पर क्लिक करके बोल सकते हैं।',
    'mr-IN': 'नमस्कार! मी तुमचा शेतकरी सहायक आहे. पिके, हवामान किंवा कीटांबद्दल मला विचारा. तुम्ही टाइप करू शकता किंवा माइक वर क्लिक करून बोलू शकता.',
    'ta-IN': 'வணக்கம்! நான் உங்கள் விவசாய உதவியாளன். பயிர்கள், வானிலை அல்லது பூச்சிகள் பற்றி என்னிடம் கேளுங்கள். நீங்கள் தட்டச்சு செய்யலாமோ அல்லது மைக்கைக் கிளிக் செய்து பேசலாமோ.',
    'te-IN': 'namaste! nenu muddu varu agricultural assistant. pasalu, vari samayam, ela? pest control chetha adigalam. type chesukovachhu mic click chesi matladalam.',
    'gu-IN': 'નમસ્તે! હું તમારો ખેતી સહાયક છું. પાક, હવામાન કે જંતુઓ વિશે મને પ્રશ્ન કરો. તમે ટાઈપ કરી શકો છો અથવા માઈક પર ક્લિક કરીને બોલી શકો છો.',
    'kn-IN': 'ನಮಸ್ತೆ! ನಾನು ನಿಮ್ಮ ಕೃಷಿ ಸಹಾಯಕನಾಗಿದ್ದೇನೆ. ಬೆಳೆ, ಹವಾಮಾನ ಅಥವಾ ಕೀಟಗಳ ಬಗ್ಗೆ ನನಗೆ ಕೇಳಿ. ನೀವು ಟೈಪ್ ಮಾಡಬಹುದು ಅಥವಾ ಮೈಕ್ ಕ್ಲಿಕ್ ಮಾಡಿ ಮಾತಾಡಬಹುದು.',
    'bn-IN': 'নমস্কার! আমি আপনার কৃষি সহায়ক। ফসল, আবহাওয়া বা কীটপোকা সম্পর্কে জিজ্ঞাসা করুন। আপনি টাইপ করতে পারেন বা মাইকে ক্লিক করে কথা বলতে পারেন।',
    'ml-IN': 'നമസ്കാരം! ഞാന്‍ നിങ്ങളുടെ കാര്‍ഷിക സഹായിയാണ്. വിളകള്‍, കാലാവസ്ഥ അല്ലെങ്കില്‍ പുഴുക്കളെ കുറിച്ച് എന്നോട് ചോദിക്കുക. നിങ്ങള്‍ക്ക് ടൈപ്പ് ചെയ്യാനോ മൈക്കില്‍ ക്ലിക്ക് ചെയ്ത് സംസാരിക്കാനോ കഴിയും.'
};

// Placeholder text in different languages
const placeholderText = {
    'en-EN': 'Type your query here...',
    'hi-IN': 'અહીં તમારો પ્રશ્ન લખો...',
    'mr-IN': 'तुमचा प्रश्न इथे लिहा...',
    'ta-IN': 'உங்கள் கேள்வியை இங்கே தட்டச்சு செய்க...',
    'te-IN': 'niku pedda prasna ivvu...',
    'gu-IN': 'તમારો પ્રશ્ન અહીં લખો...',
    'kn-IN': 'ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ...',
    'bn-IN': 'আপনার প্রশ্ন এখানে লিখুন...',
    'ml-IN': 'നിങ്ങളുടെ ചോദ്യം ഇവിടെ ടൈപ്പ് ചെയ്യുക...'
};

// Speech Recognition Setup
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.continuous = false;
recognition.interimResults = true;
recognition.lang = 'en-EN';

// Text-to-Speech Synthesis
const synth = window.speechSynthesis;

// Event Listeners
sendBtn.addEventListener('click', handleSend);
userInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleSend(); });
micBtn.addEventListener('click', toggleMicrophone);
stopSpeechBtn.addEventListener('click', stopSpeaking);

// Language change handler for speech recognition and UI
languageSelect.addEventListener('change', () => {
    const lang = languageSelect.value;
    recognition.lang = lang;
    
    // Update welcome message
    if (welcomeMessage && welcomeMessages[lang]) {
        welcomeMessage.textContent = welcomeMessages[lang];
    }
    
    // Update placeholder
    if (placeholderText[lang]) {
        userInput.placeholder = placeholderText[lang];
    }
});

// Speech Recognition Event Handlers
recognition.onstart = () => {
    micBtn.classList.add('recording');
    userInput.placeholder = "Listening...";
};

recognition.onend = () => {
    micBtn.classList.remove('recording');
    userInput.placeholder = placeholderText[languageSelect.value] || "Type your query here...";
};

recognition.onerror = (event) => {
    console.error('Speech recognition error:', event.error);
    micBtn.classList.remove('recording');
    userInput.placeholder = placeholderText[languageSelect.value] || "Type your query here...";
    
    if (event.error === 'no-speech') {
        addMessage("No speech detected. Please try again.", 'bot-message');
    } else if (event.error === 'not-allowed') {
        addMessage("Microphone access denied. Please allow microphone permissions.", 'bot-message');
    } else {
        addMessage("Speech recognition error: " + event.error, 'bot-message');
    }
};

recognition.onresult = (event) => {
    const transcript = Array.from(event.results)
        .map(result => result[0])
        .map(result => result.transcript)
        .join('');
    
    if (event.results[0].isFinal) {
        userInput.value = transcript;
        handleSend();
    }
};

function toggleMicrophone() {
    if (micBtn.classList.contains('recording')) {
        recognition.stop();
    } else {
        try {
            recognition.start();
        } catch (e) {
            console.error('Recognition start error:', e);
        }
    }
}

function stopSpeaking() {
    synth.cancel();
    stopSpeechBtn.style.display = 'none';
}

async function handleSend() {
    const text = userInput.value.trim();
    const lang = languageSelect.value.split('-')[0];

    if (!text) return;

    addMessage(text, 'user-message');
    userInput.value = '';

    const loadingId = showLoading();

    try {
        const response = await fetch('http://127.0.0.1:5500/api/chat', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ message: text, lang: lang })
        });

        if (!response.ok) {
            throw new Error("Server error: " + response.status);
        }

        const data = await response.json();
        
        removeLoading(loadingId);
        
        if (data && data.reply) {
            addMessage(data.reply, 'bot-message');
            speakResponse(data.reply);
        } else {
            addMessage("Error: Invalid response from server.", 'bot-message');
        }
        
    } catch (error) {
        console.error('Error:', error);
        removeLoading(loadingId);
        addMessage("Error: Could not reach the server. Make sure app.py is running.", 'bot-message');
    }
}

function addMessage(text, className) {
    const div = document.createElement('div');
    div.className = "message " + className;
    div.innerText = text;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function showLoading() {
    const loadingDiv = document.createElement('div');
    loadingDiv.className = "message bot-message loading";
    loadingDiv.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Thinking...';
    loadingDiv.id = 'loading-' + Date.now();
    chatBox.appendChild(loadingDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
    return loadingDiv.id;
}

function removeLoading(loadingId) {
    const loadingElement = document.getElementById(loadingId);
    if (loadingElement) {
        loadingElement.remove();
    }
}

function speakResponse(text) {
    synth.cancel();
    
    const lang = languageSelect.value;
    const utterance = new SpeechSynthesisUtterance(text);
    
    utterance.lang = lang;
    utterance.rate = 0.9;
    utterance.pitch = 1;
    
    stopSpeechBtn.style.display = 'block';
    
    utterance.onend = function() {
        stopSpeechBtn.style.display = 'none';
    };
    
    utterance.onerror = function() {
        stopSpeechBtn.style.display = 'none';
    };
    
    const voices = synth.getVoices();
    const matchingVoice = voices.find(function(voice) {
        return voice.lang.startsWith(lang.split('-')[0]);
    });
    if (matchingVoice) {
        utterance.voice = matchingVoice;
    }
    
    synth.speak(utterance);
}

// Load voices for browsers that need it
if (synth.onvoiceschanged !== undefined) {
    synth.onvoiceschanged = function() {
        synth.getVoices();
    };
}
