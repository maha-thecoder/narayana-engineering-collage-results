import "./StudentResult.css";
import { useEffect, useState } from "react";
import ResultBlast from "./ResultBlast";
import { useLocation } from "react-router-dom";

const StudentResult = () => {
  const [showBlast, setShowBlast] = useState(false);

  // ⏱ Show blast AFTER 10 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowBlast(true);
    }, 6000); // 10 seconds

    return () => clearTimeout(timer);
  }, []);

  const location = useLocation();
const rollNoFromLogin = location.state?.rollno || "N/A";

  const resultData = {
    rollNo: rollNoFromLogin,
    year: "1st Year",
    semester: "1st Semester",
    subjects: [
      { subjectName: "LAC", midMarks: 18, semMarks: 62, gpa: 8 },
      { subjectName: "I.P", midMarks: 25, semMarks: 70, gpa: 9 },
      { subjectName: "I.P LAB", midMarks: 19, semMarks: 65, gpa: 9 },
      { subjectName: "Chemistry", midMarks: 20, semMarks: 68, gpa: 9 },
      { subjectName: "Chemistry Lab", midMarks: 16, semMarks: 70, gpa: 9 },
      { subjectName: "Engineering Workshop", midMarks: 16, semMarks: 68, gpa: 8 },
      { subjectName: "C.E", midMarks: 26, semMarks: 58, gpa: 9 },
      { subjectName: "C.E LAB", midMarks: 26, semMarks: 68, gpa: 8 }
    ]
  };

  const totalCGPA =
    resultData.subjects.reduce((sum, sub) => sum + sub.gpa, 0) /
    resultData.subjects.length;

  return (
    <div className="result-page">
      <h2>Narayana Engineering College (Autonomous)</h2>
      <h3>Student Result</h3>

      <div className="student-info">
        <p><strong>Roll No:</strong> {resultData.rollNo}</p>
        <p><strong>Year:</strong> {resultData.year}</p>
        <p><strong>Semester:</strong> {resultData.semester}</p>
      </div>

      <table className="result-table">
        <thead>
          <tr>
            <th>S.No</th>
            <th>Subject Name</th>
            <th>Mid Marks</th>
            <th>Sem Marks</th>
            <th>GPA</th>
          </tr>
        </thead>
        <tbody>
          {resultData.subjects.map((sub, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{sub.subjectName}</td>
              <td>{sub.midMarks}</td>
              <td>{sub.semMarks}</td>
              <td>{sub.gpa}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="cgpa">
        <strong>Total CGPA:</strong> {totalCGPA.toFixed(2)}
      </div>

      {/* 💥 BLAST OVERLAY AFTER 10s */}
      {showBlast && <ResultBlast onClose={() => setShowBlast(false)} />}
    </div>
  );
};

export default StudentResult;
