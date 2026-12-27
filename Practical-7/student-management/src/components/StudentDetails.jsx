function StudentDetails({ student, onClose }) {
  if (!student) return null;

  return (
    <div className="student-details">
      <dl>
        <dt>Name</dt>
        <dd>{student.name}</dd>

        <dt>Register Number</dt>
        <dd>{student.registerNumber}</dd>

        <dt>Department</dt>
        <dd>{student.department}</dd>

        <dt>CGPA</dt>
        <dd>{student.cgpa} / 10</dd>

        <dt>Academic Status</dt>
        <dd>{student.academicStatus}</dd>
      </dl>
      <button type="button" className="btn-secondary" onClick={onClose}>
        Close
      </button>
    </div>
  );
}

export default StudentDetails;