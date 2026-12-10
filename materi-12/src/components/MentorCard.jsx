// Function component dengan className dan style untuk variasi kartu.
export default function MentorCard({ mentor, className = '', style }) {
  return (
    <article
      className={`mentor-card ${className}`.trim()}
      style={style}
      data-testid="mentor-card"
    >
      <div className="mentor-avatar" aria-hidden="true">
        {mentor.inisial}
      </div>

      <div className="mentor-body">
        <div className="mentor-heading">
          <h3>{mentor.nama}</h3>
          <span className="mentor-topik">{mentor.topik}</span>
        </div>
        <p className="mentor-bio">{mentor.bio}</p>

        <dl className="mentor-meta">
          <div>
            <dt>Sesi</dt>
            <dd>{mentor.sesi}</dd>
          </div>
          <div>
            <dt>Rating</dt>
            <dd>{mentor.rating}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
