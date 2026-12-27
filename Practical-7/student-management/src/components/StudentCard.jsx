function StudentCard({ student, onViewDetails }) {
  return (
    <article className="student-card">
      <h3>{student.name}</h3>
      <p><strong>Reg No:</strong> {student.registerNumber}</p>
      <p><strong>Department:</strong> {student.department}</p>
      <p><strong>CGPA:</strong> {student.cgpa}</p>
      <p>
        <strong>Status:</strong>{" "}
        <span className={`badge ${student.academicStatus.toLowerCase().replace(/\s+/g, "-")}`}>
          {student.academicStatus}
        </span>
      </p>
      <button
        type="button"
        className="btn-primary"
        onClick={() => onViewDetails(student)}
        aria-label={`View details for ${student.name}`}
      >
        View Details
      </button>
    </article>
  );
}

export default StudentCard;