import React, { useState } from 'react';

function Login({ onLogin }) {
  const [voterId, setVoterId] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic check for demo
    if (voterId.trim() !== '') {
      onLogin();
    } else {
      alert('Enter your Voter ID');
    }
  };

  return (
    <div className="login-container">
      <h1>Blockchain Voting Login</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Voter ID"
          value={voterId}
          onChange={(e) => setVoterId(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
