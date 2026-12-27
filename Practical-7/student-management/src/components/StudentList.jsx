import StudentCard from "./StudentCard";

function StudentList({ students, onSelectStudent }) {
  return (
    <section className="student-list" aria-label="Student Records">
      {students.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
          onViewDetails={onSelectStudent}
        />
      ))}
    </section>
  );
}

export default StudentList;