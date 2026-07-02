export default function FeedbackCard({ author, role, message }) {
  return (
    <div className="feedback-card">
      <p className="feedback-message">“{message}”</p>
      <p className="feedback-author">{author}</p>
      <p className="feedback-role">{role}</p>
    </div>
  );
}
