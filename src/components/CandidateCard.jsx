
import StudentProfile from "./StudentProfile";

function CandidateCard({ student, votes, isLeading, onVote, onUnvote }) {
  return (
    <div className={`candidate ${isLeading ? "candidate-leading" : ""}`}>
      <StudentProfile
        name={student.name}
        grade={student.grade}
        role={student.role}
        skills={student.skills}
        avatar={student.avatar}
        isActive={student.isActive}
      />

      <div className="vote-count">
        {votes} <span>vote</span>
      </div>

      <div className="vote-actions">
        <button onClick={() => onVote(student.id)}>
          👍 Vote
        </button>

        <button
          onClick={() => onUnvote(student.id)}
          disabled={votes === 0}
        >
          − Undo
        </button>
      </div>
    </div>
  );
}

export default CandidateCard;
