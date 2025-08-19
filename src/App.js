import React, { useState } from 'react';
import { GoogleOAuthProvider, GoogleLogin, googleLogout } from '@react-oauth/google';
import { BACKEND, GOOGLE_CLIENT_ID } from './config';

export default function App() {
  const [user, setUser] = useState(null);

  const handleLoginSuccess = async (credentialResponse) => {
    try {
      const res = await fetch(`${BACKEND}/google-login/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ access_token: credentialResponse.credential }),
      });

      const data = await res.json();

      if (data.user) setUser(data.user);
    } catch (error) {
      console.error('Login failed', error);
    }
  };

  const handleLogout = () => {
    setUser(null);
    googleLogout();
  };

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>{user ? `Hello ${user.first_name || user.username || user.name}` : 'Hello Guest'}</h1>
        {!user ? (
          <GoogleLogin
            onSuccess={handleLoginSuccess}
            onError={() => console.log('Login Failed')}
            useOneTap={false} // disable One Tap
          />
        ) : (
          <button onClick={handleLogout} style={{ marginTop: '1rem', padding: '0.5rem 1rem' }}>
            Logout
          </button>
        )}
      </div>
    </GoogleOAuthProvider>
  );
}
