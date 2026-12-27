function Header({ totalStudents }) {
  return (
    <header className="header">
      <h1>Student Academic Management System</h1>
      <p>Total Enrolled Students: {totalStudents}</p>
    </header>
  );
}

export default Header;