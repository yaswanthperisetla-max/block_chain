import React, { useState } from 'react';

const candidates = ["Alice", "Bob", "Charlie"];

function Dashboard() {
  const [selectedCandidate, setSelectedCandidate] = useState('');
  const [voteSubmitted, setVoteSubmitted] = useState(false);

  const handleVote = () => {
    if (selectedCandidate) {
      // Here you would integrate Web3/ethers to submit vote to smart contract
      console.log("Voted for:", selectedCandidate);
      setVoteSubmitted(true);
    } else {
      alert("Select a candidate to vote!");
    }
  };

  return (
    <div className="dashboard-container">
      <h1>Voting Dashboard</h1>
      {!voteSubmitted ? (
        <div>
          {candidates.map((candidate) => (
            <div key={candidate}>
              <input
                type="radio"
                name="candidate"
                value={candidate}
                onChange={(e) => setSelectedCandidate(e.target.value)}
              />
              <label>{candidate}</label>
            </div>
          ))}
          <button onClick={handleVote}>Submit Vote</button>
        </div>
      ) : (
        <h2>✅ Your vote has been submitted!</h2>
      )}
    </div>
  );
}

export default Dashboard;
