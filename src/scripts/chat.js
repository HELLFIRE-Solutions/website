import { contact } from '../config/site';

// What the chat really does (gtm-agent inbox): every message is stored in our
// own database in the EU, sorted by keyword rules, and answered with a fixed
// acknowledgement. No AI model reads it; a person follows up.
const GREETING = "Hi — this chat goes straight to the HELLFIRE inbox. Ask about the modules, contract specialists, or how an engagement starts, and add your email if you want a written answer. A person reads every message; the instant reply is only an automatic acknowledgement.";
const OFFLINE_FALLBACK = `I couldn't reach our inbox just now — please email ${contact.email} directly and a person will answer.`;
const INBOX_ENDPOINT = '/api/inbox';

const sessionId = (() => {
  try {
    return crypto.randomUUID();
  } catch {
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }
})();

const THEMES = {
  light: {
    user: { bg: '#141414', color: '#FAFAF8', border: 'none' },
    agent: { bg: 'rgba(255,255,255,0.7)', color: '#141414', border: '1px solid rgba(20,20,20,0.08)' },
  },
  dark: {
    user: { bg: '#F2B705', color: '#141414', border: 'none' },
    agent: { bg: 'rgba(250,250,248,0.1)', color: 'rgba(250,250,248,0.9)', border: 'none' },
  },
};

export function createChatController({ messagesEl, typingEl, inputEl, sendBtn, theme = 'light' }) {
  const palette = THEMES[theme];
  const state = {
    messages: [{ role: 'agent', text: GREETING }],
    typing: false,
  };

  function renderMessages() {
    messagesEl.innerHTML = '';
    for (const msg of state.messages) {
      const isUser = msg.role === 'user';
      const bubble = document.createElement('div');
      const style = isUser ? palette.user : palette.agent;
      bubble.className = 'chat-bubble';
      bubble.style.alignSelf = isUser ? 'flex-end' : 'flex-start';
      bubble.style.background = style.bg;
      bubble.style.color = style.color;
      bubble.style.border = style.border;
      bubble.textContent = msg.text;
      messagesEl.appendChild(bubble);
    }
    typingEl.style.display = state.typing ? 'block' : 'none';
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  async function send() {
    const text = inputEl.value.trim();
    if (!text || state.typing) return;
    state.messages.push({ role: 'user', text });
    inputEl.value = '';
    state.typing = true;
    sendBtn.disabled = true;
    renderMessages();

    let replyText = OFFLINE_FALLBACK;
    try {
      const res = await fetch(INBOX_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          page_path: window.location.pathname,
          session_id: sessionId,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data && typeof data.reply === 'string') {
          replyText = data.reply;
        }
      }
    } catch {
      // Network/backend unreachable — OFFLINE_FALLBACK already set, and
      // nothing here pretends the message was actually logged.
    }

    state.messages.push({ role: 'agent', text: replyText });
    state.typing = false;
    sendBtn.disabled = false;
    renderMessages();
    inputEl.focus();
  }

  sendBtn.addEventListener('click', send);
  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') send();
  });

  renderMessages();
}
