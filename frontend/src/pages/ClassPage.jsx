import { Link, useParams } from "react-router-dom";
import { classes } from "../data/classes";
import { subjects } from "../data/subjectsClass6";

function ClassPage() {
  const { classNo } = useParams();

  const selectedClass = classes.find(
    (item) => item.classNo === Number(classNo)
  );

  if (!selectedClass) {
    return (
      <div className="page">
        <h1>Class Not Found</h1>

        <Link className="backButton" to="/">
          ← Home
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>Class {selectedClass.classNo}</h1>

      <p>Select Subject</p>

      <div className="classGrid">
        {selectedClass.subjects.map((subject) => {
          const chapterList = subjects[classNo]?.[subject] || [];

          return (
            <div className="classCard" key={subject}>
              <span>📚</span>

              <h3>{subject}</h3>

              <p>Chapters & MCQ</p>

              <div style={{ marginTop: "15px" }}>
                {chapterList.length > 0 ? (
                  chapterList.map((chapter, index) => (
                    <Link
                      key={index}
                      to={`/class/${classNo}/${encodeURIComponent(
                        subject
                      )}/chapter/${index + 1}`}
                      style={{
                        display: "block",
                        padding: "10px",
                        margin: "6px 0",
                        background: "#f1f5f9",
                        borderRadius: "8px",
                        color: "#111827",
                        textDecoration: "none"
                      }}
                    >
                      📖 Chapter {index + 1}: {chapter}
                    </Link>
                  ))
                ) : (
                  <p>Chapters जल्द आएंगे...</p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <Link className="backButton" to="/">
        ← Home पर जाएँ
      </Link>
    </div>
  );
}

export default ClassPage;