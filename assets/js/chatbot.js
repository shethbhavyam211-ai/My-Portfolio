/* ==========================================================================
   BHAVYA'S PORTFOLIO AI ASSISTANT
   Conversational Assistant for Bhavya Manish Sheth
   1st Year B.Tech CSE (AI & ML) Student
   Email: shethbhavyam211@gmail.com
   ========================================================================== */

(function initBhavyaChatbot() {
  const messagesContainer = document.getElementById('chatMessages');
  const chatInput = document.getElementById('chatInput');
  const chatForm = document.getElementById('chatForm');
  const quickChips = document.querySelectorAll('.chip');
  const audioToggleBtn = document.getElementById('audioToggleBtn');
  const resetChatBtn = document.getElementById('resetChatBtn');

  if (!messagesContainer || !chatInput || !chatForm) return;

  let audioEnabled = true;
  let audioCtx = null;

  function playTone(freq = 840, type = 'sine', duration = 0.08) {
    if (!audioEnabled) return;
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      const now = audioCtx.currentTime;
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.start(now);
      osc.stop(now + duration);
    } catch (e) {
      console.warn('Audio tone error:', e);
    }
  }

  if (audioToggleBtn) {
    audioToggleBtn.addEventListener('click', () => {
      audioEnabled = !audioEnabled;
      audioToggleBtn.textContent = audioEnabled ? '🔊 Sound: ON' : '🔇 Sound: OFF';
    });
  }

  const knowledgeBase = [
    {
      keywords: ['contact', 'email', 'reach', 'linkedin'],
      reply: 'Email [Bhavya](mailto:shethbhavyam211@gmail.com) or find his GitHub and LinkedIn on the [contact page](contact.html).'
    },
    {
      keywords: ['open source', 'open-source', 'contributions', 'pull request', 's&ai'],
      reply: 'The [S&AI contributions section](projects.html#contributions) lists Bhavya’s course work and links to the trackers.'
    },
    {
      keywords: ['project', 'website', 'build'],
      reply: 'Bhavya’s projects include a streetwear storefront, a computer quiz, a Cristiano Ronaldo tribute, a shopping cart experiment, LLM Pipeline Explorer, Perplexity Explorer and Groq Clone. Find the code and demos on the [projects page](projects.html).'
    },
    {
      keywords: ['skills', 'python', 'html', 'css'],
      reply: 'Bhavya uses HTML and CSS for websites and Python for tasks such as counting processes in system logs. See [skills and code samples](about.html#skills).'
    },
    {
      keywords: ['education', 'studying', 'degree', 'college', 'certificate', 'year'],
      reply: 'Bhavya is a first-year B.Tech student in Computer Science (AI & ML) at Newton School of Technology, ADYPU in Pune, in the 2026–2030 batch. See his [education and achievements](about.html#education).'
    },
    {
      keywords: ['hobbies', 'interests'],
      reply: 'Visit the [hobbies page](hobbies.html) for Bhavya’s interests and the interactive art canvas.'
    },
    {
      keywords: ['hello', 'hey', 'who', 'about', 'bhavya'],
      reply: 'Bhavya Manish Sheth is a first-year computer science student from Pune focusing on web development and open source. Read his [background](about.html).'
    }
  ];

  function getBotResponse(userText) {
    const text = userText.toLowerCase().trim();
    for (const item of knowledgeBase) {
      if (item.keywords.some((kw) => text.includes(kw))) {
        return item.reply;
      }
    }
    return `💡 Thanks for asking! I'm Bhavya's portfolio assistant. You can ask me about Bhavya's **education**, **web projects**, **skills**, **hobbies**, or reach out to him directly at **shethbhavyam211@gmail.com**.`;
  }

  function appendMessage(text, sender = 'bot') {
    const bubble = document.createElement('div');
    bubble.classList.add('chat-bubble', sender);

    let formatted = text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" style="text-decoration: underline; color: #81e9e6; font-weight:600;">$1</a>')
      .replace(/\n/g, '<br>');

    if (sender === 'bot') {
      bubble.innerHTML = formatted;
    } else {
      bubble.textContent = text;
    }
    messagesContainer.appendChild(bubble);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    if (sender === 'bot') {
      playTone(660, 'sine', 0.1);
    }
  }

  function showBotTyping(callback) {
    const typingBubble = document.createElement('div');
    typingBubble.classList.add('chat-bubble', 'bot');
    typingBubble.innerHTML = `<span style="opacity: 0.7; font-family: var(--font-mono); font-size: 0.8rem;">⚡ Bhavya-AI is thinking...</span>`;
    messagesContainer.appendChild(typingBubble);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    setTimeout(() => {
      typingBubble.remove();
      callback();
    }, 450);
  }

  function handleUserMessage(message) {
    if (!message) return;
    appendMessage(message, 'user');
    playTone(880, 'sine', 0.05);

    showBotTyping(() => {
      const reply = getBotResponse(message);
      appendMessage(reply, 'bot');
    });
  }

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = chatInput.value.trim();
    if (!val) return;
    chatInput.value = '';
    handleUserMessage(val);
  });

  quickChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const prompt = chip.getAttribute('data-prompt') || chip.textContent;
      handleUserMessage(prompt);
    });
  });

  if (resetChatBtn) {
    resetChatBtn.addEventListener('click', () => {
      messagesContainer.innerHTML = '';
      appendMessage(
        `👋 **Assistant Reset:** Hi! How can I help you learn more about **Bhavya Manish Sheth**?`,
        'bot'
      );
    });
  }

  if (messagesContainer.children.length === 0) {
    appendMessage(
      `👋 **Welcome!** I am the AI assistant for **Bhavya Manish Sheth** — 1st-Year CSE (AI & ML) student. Feel free to click any suggestion below or ask me about Bhavya's background, projects, or hobbies!`,
      'bot'
    );
  }
})();
