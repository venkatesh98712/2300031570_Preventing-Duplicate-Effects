// SafeCart Online User Presence & Heartbeat Tracker

let heartbeatInterval = null;

export const getSessionToken = () => {
  let token = localStorage.getItem('safecart_session_token');
  if (!token) {
    token = 'sess-' + Math.random().toString(36).substring(2, 10) + '-' + Date.now().toString(36);
    localStorage.setItem('safecart_session_token', token);
  }
  return token;
};

export const sendHeartbeat = async () => {
  try {
    const sessionToken = getSessionToken();
    const savedUser = localStorage.getItem('safecart_user');
    let userId = null;
    if (savedUser) {
      try {
        const u = JSON.parse(savedUser);
        userId = u.id || u.email;
      } catch (e) {}
    }

    const payload = {
      sessionToken,
      userId,
      path: window.location.pathname || '/',
      userAgent: navigator.userAgent
    };

    const res = await fetch('/api/users/heartbeat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      const data = await res.json();
      if (data.sessionToken) {
        localStorage.setItem('safecart_session_token', data.sessionToken);
      }
      return data;
    }
  } catch (err) {
    // Silent fail in offline or dev mode
  }
  return null;
};

export const startHeartbeatService = (intervalMs = 25000) => {
  if (heartbeatInterval) return;
  // Send immediate initial heartbeat
  sendHeartbeat();
  heartbeatInterval = setInterval(sendHeartbeat, intervalMs);

  // Send heartbeat on page focus
  window.addEventListener('focus', sendHeartbeat);
};

export const stopHeartbeatService = () => {
  if (heartbeatInterval) {
    clearInterval(heartbeatInterval);
    heartbeatInterval = null;
  }
  window.removeEventListener('focus', sendHeartbeat);
};
