import { students } from "../data/studentData";
import StudentProfile from "./StudentProfile";

function StudentList() {
  return (
    <section className="student-list" aria-label="Daftar siswa">
      {students.map((student) => (
        <StudentProfile
          key={student.id}
          name={student.name}
          grade={student.grade}
          role={student.role}
          skills={student.skills}
          avatar={student.avatar}
          isActive={student.isActive}
        />
      ))}
    </section>
  );
}

export default StudentList;
