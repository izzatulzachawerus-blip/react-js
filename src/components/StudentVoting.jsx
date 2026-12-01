
import { useState } from "react";
import { students } from "../assets/data/studentData";

import CandidateCard from "./CandidateCard";
import VoteBar from "./VoteBar";
import VoteSummary from "./VoteSummary";

// Mengambil dua siswa pertama
const candidates = students.slice(0, 2);

// Membuat nilai awal vote
const initialVotes = Object.fromEntries(
  candidates.map((student) => [student.id, 0])
);

function StudentVoting() {
  const [votes, setVotes] = useState(initialVotes);

  // Fungsi Vote
  function handleVote(id) {
    setVotes((prev) => ({
      ...prev,
      [id]: prev[id] + 1,
    }));
  }

  // Fungsi Undo
  function handleUnvote(id) {
    setVotes((prev) => ({
      ...prev,
      [id]: Math.max(0, prev[id] - 1),
    }));
  }

  // Fungsi Reset
  function handleReset() {
    setVotes(initialVotes);
  }

  // Menghitung total vote
  const total = Object.values(votes).reduce(
    (sum, vote) => sum + vote,
    0
  );

  // Mencari vote tertinggi
  const topScore = Math.max(...Object.values(votes));

  // Mencari kandidat dengan vote tertinggi
  const leaders = candidates.filter(
    (student) => votes[student.id] === topScore
  );

  return (
    <section className="voting">
      <div className="voting-header">
        <h2>🗳️ Student Voting App</h2>
        <p>Pilih kandidat favoritmu!</p>
      </div>

      <div className="voting-candidates">
        {candidates.map((student) => (
          <CandidateCard
            key={student.id}
            student={student}
            votes={votes[student.id]}
            isLeading={
              total > 0 &&
              leaders.length === 1 &&
              leaders[0].id === student.id
            }
            onVote={handleVote}
            onUnvote={handleUnvote}
          />
        ))}
      </div>

      <VoteBar
        votesA={votes[candidates[0].id]}
        votesB={votes[candidates[1].id]}
      />

      <VoteSummary
        total={total}
        leaders={leaders}
        onReset={handleReset}
      />
    </section>
  );
}

export default StudentVoting;
