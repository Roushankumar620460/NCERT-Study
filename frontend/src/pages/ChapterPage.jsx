import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { subjects } from "../data/subjectsClass6";
import { mcqData } from "../data/mcqData";

function ChapterPage() {
  const { classNo, subject, chapterNo } = useParams();

  const subjectName = decodeURIComponent(subject || "");
  const chapterList = subjects[classNo]?.[subjectName] || [];

  const index = Number(chapterNo) - 1;
  const chapterName = chapterList[index];

  const [selectedAnswers, setSelectedAnswers] = useState({});

  // Current chapter ke MCQ
  const chapterQuestions =
    mcqData[classNo]?.[subjectName]?.[Number(chapterNo)] || [];

  if (!chapterName) {
    return (
      <div className="chapterNotFound">
        <h1>Chapter Not Found</h1>

        <Link to={`/class/${classNo}`} className="backButton">
          ← Back to Subject
        </Link>
      </div>
    );
  }

  const handleAnswer = (questionNo, answer) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [questionNo]: answer,
    });
  };

  return (
    <div className="proChapterPage">

      {/* HEADER */}
      <header className="proHeader">
        <div className="proLogo">
          📚 NCERT Study
        </div>

        <div className="proHeaderInfo">
          Class {classNo} • {subjectName}
        </div>
      </header>

      <div className="chapterLayout">

        {/* SIDEBAR */}
        <aside className="chapterSidebar">

          <Link
            to={`/class/${classNo}`}
            className="sidebarBack"
          >
            ← Back to {subjectName}
          </Link>

          <h3>📖 Chapters</h3>

          <div className="chapterList">
            {chapterList.map((chapter, i) => (
              <Link
                key={i}
                to={`/class/${classNo}/${encodeURIComponent(
                  subjectName
                )}/chapter/${i + 1}`}
                className={
                  i === index
                    ? "chapterItem active"
                    : "chapterItem"
                }
              >
                <span>{i + 1}</span>
                {chapter}
              </Link>
            ))}
          </div>

        </aside>

        {/* CONTENT */}
        <main className="chapterContent">

          <div className="breadcrumb">
            Home / Class {classNo} / {subjectName} / Chapter{" "}
            {chapterNo}
          </div>

          {/* CHAPTER HEADER */}
          <section className="chapterHero">

            <div className="chapterNumber">
              CHAPTER {chapterNo}
            </div>

            <h1>{chapterName}</h1>

            <p>
              Class {classNo} • {subjectName}
            </p>

          </section>

          {/* NCERT BOOK */}
          <section className="officialBook">

            <div className="bookIcon">
              📖
            </div>

            <div className="bookInfo">
              <h2>Read Official NCERT Book</h2>

              <p>
                Original NCERT book पढ़ने के लिए official
                NCERT website खोलें।
              </p>
            </div>

            <a
              href="https://ncert.nic.in/textbook.php"
              target="_blank"
              rel="noopener noreferrer"
              className="officialButton"
            >
              Open Book ↗
            </a>

          </section>

          {/* STUDY NOTES */}
          <section className="studyBook">

            <div className="sectionLabel">
              📚 STUDY NOTES
            </div>

            <h2>Chapter Overview</h2>

            <p>
              इस chapter के मुख्य concepts और important
              points यहाँ पढ़ें।
            </p>

            <div className="importantBox">

              <h3>⭐ Important Points</h3>

              <ul>
                <li>Chapter का मुख्य concept समझें।</li>
                <li>Important facts को याद रखें।</li>
                <li>मुख्य शब्द और definitions पढ़ें।</li>
                <li>Exam के लिए important points revise करें।</li>
              </ul>

            </div>

          </section>

          {/* MCQ */}
          <section className="mcqSection">

            <div className="sectionLabel">
              📝 ONLINE TEST
            </div>

            <h2>Chapter MCQ Test</h2>

            <p className="mcqIntro">
              सही option पर click करें।
            </p>

            {chapterQuestions.length > 0 ? (

              chapterQuestions.map((item, i) => {

                const questionNo = i + 1;
                const selected = selectedAnswers[questionNo];

                return (
                  <div
                    className="proMcq"
                    key={questionNo}
                  >

                    <div className="questionNumber">
                      Q{questionNo}
                    </div>

                    <div className="questionBody">

                      <h3>
                        {item.question}
                      </h3>

                      <div className="optionsGrid">

                        {["A", "B", "C", "D"].map(
                          (option) => {

                            let optionClass =
                              "proOption";

                            if (selected) {

                              if (
                                option === item.answer
                              ) {
                                optionClass +=
                                  " correctOption";
                              }

                              if (
                                option === selected &&
                                option !== item.answer
                              ) {
                                optionClass +=
                                  " wrongOption";
                              }
                            }

                            return (
                              <button
                                key={option}
                                className={optionClass}
                                onClick={() =>
                                  handleAnswer(
                                    questionNo,
                                    option
                                  )
                                }
                                disabled={!!selected}
                              >

                                <b>{option}</b>

                                <span>
                                  {item.options[option]}
                                </span>

                              </button>
                            );
                          }
                        )}

                      </div>

                      {/* RESULT */}
                      {selected && (

                        <div
                          className={
                            selected === item.answer
                              ? "resultBox correctResult"
                              : "resultBox wrongResult"
                          }
                        >

                          {selected === item.answer ? (
                            <>
                              ✅ सही उत्तर!
                              <br />

                              <strong>
                                Answer:{" "}
                                {item.answer}
                                {" - "}
                                {
                                  item.options[
                                    item.answer
                                  ]
                                }
                              </strong>
                            </>
                          ) : (
                            <>
                              ❌ गलत उत्तर!
                              <br />

                              <strong>
                                सही Answer:{" "}
                                {item.answer}
                                {" - "}
                                {
                                  item.options[
                                    item.answer
                                  ]
                                }
                              </strong>
                            </>
                          )}

                        </div>

                      )}

                    </div>

                  </div>
                );
              })

            ) : (

              <div className="importantBox">
                <h3>📚 MCQ जल्द आएंगे</h3>

                <p>
                  इस chapter के questions अभी
                  उपलब्ध नहीं हैं।
                </p>
              </div>

            )}

          </section>

          {/* PREVIOUS NEXT */}
          <div className="chapterPager">

            {index > 0 ? (
              <Link
                to={`/class/${classNo}/${encodeURIComponent(
                  subjectName
                )}/chapter/${index}`}
                className="pagerButton"
              >
                ← Previous
              </Link>
            ) : (
              <span />
            )}

            {index < chapterList.length - 1 ? (
              <Link
                to={`/class/${classNo}/${encodeURIComponent(
                  subjectName
                )}/chapter/${index + 2}`}
                className="pagerButton"
              >
                Next →
              </Link>
            ) : (
              <span />
            )}

          </div>

        </main>
      </div>

    </div>
  );
}

export default ChapterPage;