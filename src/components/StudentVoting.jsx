import { useState } from "react";
import { students } from "../data/studentData";
import CandidateCard from "./CandidateCard";
import VoteBar from "./VoteBar";
import VoteSummary from "./VoteSummary";

const candidates = students.slice(0, 2);
const initialVotes = Object.fromEntries(candidates.map((student) => [student.id, 0]));

function StudentVoting() {
  const [votes, setVotes] = useState(initialVotes);

  const total = Object.values(votes).reduce((sum, count) => sum + count, 0);
  const topScore = Math.max(...Object.values(votes));
  const leaders = candidates.filter((student) => votes[student.id] === topScore);
  const hasSingleLeader = total > 0 && leaders.length === 1;

  function handleVote(id) {
    setVotes((prev) => ({ ...prev, [id]: prev[id] + 1 }));
  }

  function handleUnvote(id) {
    setVotes((prev) => ({ ...prev, [id]: Math.max(0, prev[id] - 1) }));
  }

  function handleReset() {
    setVotes(initialVotes);
  }

  return (
    <section className="voting-app">
      <header className="voting-header">
        <span className="voting-eyebrow">TP6 · BAB 04</span>
        <h2>Student Voting</h2>
        <p>Pilih kandidat favoritmu. Setiap klik Vote menambah satu suara.</p>
      </header>

      <div className="candidate-grid">
        {candidates.map((student) => (
          <CandidateCard
            key={student.id}
            student={student}
            votes={votes[student.id]}
            isLeading={hasSingleLeader && leaders[0].id === student.id}
            onVote={handleVote}
            onUnvote={handleUnvote}
          />
        ))}
      </div>

      <VoteBar votesA={votes[candidates[0].id]} votesB={votes[candidates[1].id]} />
      <VoteSummary total={total} leaders={total === 0 ? [] : leaders} onReset={handleReset} />
    </section>
  );
}

export default StudentVoting;
