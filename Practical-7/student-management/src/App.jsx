import { useState } from "react";
import Header from "./components/Header";
import StudentList from "./components/StudentList";
import StudentDetails from "./components/StudentDetails";
import Modal from "./components/Modal";
import { students } from "./data/students";
import "./App.css";

function App() {
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedStudent(null);
  };

  return (
    <div className="app">
      <Header totalStudents={students.length} />

      <main className="container">
        <StudentList
          students={students}
          onSelectStudent={handleOpenModal}
        />
      </main>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={selectedStudent ? `${selectedStudent.name} - Details` : "Student Details"}
      >
        <StudentDetails student={selectedStudent} onClose={handleCloseModal} />
      </Modal>
    </div>
  );
}

export default App;