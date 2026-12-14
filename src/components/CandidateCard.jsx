import StudentProfile from "./StudentProfile";

function CandidateCard({ student, votes, isLeading, onVote, onUnvote }) {
  return (
    <article className={`candidate-card ${isLeading ? "candidate-leading" : ""}`}>
      {isLeading && <span className="leading-label">★ Tertinggi</span>}
      <StudentProfile
        name={student.name}
        grade={student.grade}
        role={student.role}
        skills={student.skills}
        avatar={student.avatar}
        isActive={student.isActive}
      />
      <div className="candidate-votes">
        <span className="vote-number">{votes}</span>
        <span className="vote-caption">suara</span>
      </div>
      <div className="vote-actions">
        <button type="button" onClick={() => onVote(student.id)}>Vote</button>
        <button type="button" className="undo-button" onClick={() => onUnvote(student.id)} disabled={votes === 0}>
          Undo
        </button>
      </div>
    </article>
  );
}

export default CandidateCard;
