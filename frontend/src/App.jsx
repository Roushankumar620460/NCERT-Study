import { Link, Routes, Route } from "react-router-dom";
import ClassPage from "./pages/ClassPage";
import ChapterPage from "./pages/ChapterPage";

function Home() {
  const classes = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <div className="homePage">

      {/* ================= HEADER ================= */}
      <header className="header">
        <div className="logo">📚 NCERT Study</div>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/classes">Classes 1-12</Link>
          <Link to="/mcq">MCQ</Link>
          <Link to="/questions">Important Questions</Link>
        </nav>
      </header>


      <main>

        {/* ================= HERO SECTION ================= */}
        <section className="heroSection">

          <div className="heroContent">

            <div className="heroBadge">
              📚 NCERT Study Portal
            </div>

            <h1>
              NCERT Study
              <br />
              <span>Class 1 to 12</span>
            </h1>

            <p>
              Class 1 to 12 NCERT Books, Chapter-wise MCQ और Important Questions
            </p>

            <div className="heroButtons">

              <Link
                to="/classes"
                className="heroBtn primaryBtn"
              >
                📚 Explore Classes
              </Link>

              <Link
                to="/mcq"
                className="heroBtn secondaryBtn"
              >
                📝 Practice MCQ
              </Link>

            </div>

          </div>


          <div className="heroBook">

            <div className="bookCard">

              <div className="bookEmoji">
                📖
              </div>

              <h3>
                NCERT
              </h3>

              <p>
                Study Smart
              </p>

            </div>

          </div>

        </section>


        {/* ================= FEATURES ================= */}
        <section className="featuresSection">

          <h2>
            Everything You Need to Study
          </h2>

          <p className="sectionSubtitle">
            पढ़ाई को आसान और बेहतर बनाने के लिए सभी जरूरी सामग्री
          </p>


          <div className="featureGrid">

            <div className="featureCard">

              <div className="featureIcon">
                📚
              </div>

              <h3>
                NCERT Books
              </h3>

              <p>
                Class 1 से 12 तक NCERT subjects और chapters आसानी से देखें।
              </p>

            </div>


            <div className="featureCard">

              <div className="featureIcon">
                📝
              </div>

              <h3>
                MCQ Questions
              </h3>

              <p>
                Chapter-wise important MCQ questions की practice करें।
              </p>

            </div>


            <div className="featureCard">

              <div className="featureIcon">
                ⭐
              </div>

              <h3>
                Important Questions
              </h3>

              <p>
                Exam preparation के लिए important questions पढ़ें।
              </p>

            </div>


            <div className="featureCard">

              <div className="featureIcon">
                🎯
              </div>

              <h3>
                Easy Learning
              </h3>

              <p>
                Simple और organized तरीके से अपनी पढ़ाई करें।
              </p>

            </div>

          </div>

        </section>


        {/* ================= CLASSES ================= */}
        <section className="classesSection">

          <h2>
            Select Your Class
          </h2>

          <p className="sectionSubtitle">
            अपनी class select करके पढ़ाई शुरू करें
          </p>


          <div className="homeClassGrid">

            {classes.map((classNo) => (

              <Link
                className="homeClassCard"
                to={`/class/${classNo}`}
                key={classNo}
              >

                <div className="classNumber">
                  {classNo}
                </div>

                <div>

                  <h3>
                    Class {classNo}
                  </h3>

                  <p>
                    Books & MCQ →
                  </p>

                </div>

              </Link>

            ))}

          </div>

        </section>


        {/* ================= CTA ================= */}
        <section className="ctaSection">

          <div>

            <h2>
              Ready to Start Learning? 🚀
            </h2>

            <p>
              अपनी class चुनें और आज से smart study शुरू करें।
            </p>

          </div>


          <Link
            to="/classes"
            className="ctaButton"
          >
            Start Learning →
          </Link>

        </section>


        {/* ================= ABOUT ME ================= */}
        <section className="aboutSection">

          <div className="aboutCard">


            {/* LEFT PROFILE */}
            <div className="aboutProfile">


              {/* PROFILE PHOTO */}
              <div
                className="profileAvatar"
                style={{
                  width: "180px",
                  height: "220px",
                  borderRadius: "18px",
                  overflow: "hidden",
                  margin: "0 auto 18px",
                  border: "5px solid #ffffff",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
                  background: "#eeeeee",
                  flexShrink: 0
                }}
              >

                <img
                  src="/profile.jpeg"
                  alt="Roushan Kumar"
                  style={{
                    width: "100%",
                    height: "100%",
                    display: "block",
                    objectFit: "contain",
                    objectPosition: "center",
                    background: "#eeeeee"
                  }}
                />

              </div>


              <h2>
                Roushan Kumar
              </h2>


              <p className="profileRole">
                BCA Graduate • Web Developer
              </p>


              <p className="profileLocation">
                📍 India
              </p>


              {/* SOCIAL BUTTONS */}
              <div className="profileSocial">


                <a
                  href="tel:6204608516"
                  className="socialButton"
                >
                  📞 Call
                </a>


                <a
                  href="mailto:Roushankumar46085@gmail.com"
                  className="socialButton"
                >
                  ✉️ Email
                </a>


                <a
                  href="https://github.com/Roushankumar620460"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="socialButton"
                >
                  🐙 GitHub
                </a>

              </div>

            </div>


            {/* RIGHT ABOUT CONTENT */}
            <div className="aboutContent">


              <span className="aboutBadge">
                👋 About Me
              </span>


              <h2>
                Building Better Learning Experiences
              </h2>


              <p className="aboutIntro">
                I'm Roushan Kumar, a BCA graduate and web developer.
                I created NCERT Study to provide students with easy-to-use
                NCERT books, chapter-wise MCQs and important questions
                for Class 1 to 12.
              </p>


              {/* CONTACT DETAILS */}
              <div className="contactDetails">


                <a
                  href="tel:6204608516"
                  className="contactItem"
                >

                  <span>
                    📞
                  </span>

                  <div>

                    <b>
                      Phone
                    </b>

                    <p>
                      6204608516
                    </p>

                  </div>

                </a>


                <a
                  href="mailto:Roushankumar46085@gmail.com"
                  className="contactItem"
                >

                  <span>
                    ✉️
                  </span>

                  <div>

                    <b>
                      Email
                    </b>

                    <p>
                      Roushankumar46085@gmail.com
                    </p>

                  </div>

                </a>


                <a
                  href="https://github.com/Roushankumar620460"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contactItem"
                >

                  <span>
                    🐙
                  </span>

                  <div>

                    <b>
                      GitHub
                    </b>

                    <p>
                      Roushankumar620460
                    </p>

                  </div>

                </a>


                <div className="contactItem">

                  <span>
                    🎓
                  </span>

                  <div>

                    <b>
                      Education
                    </b>

                    <p>
                      Bachelor of Computer Applications (BCA)
                    </p>

                  </div>

                </div>

              </div>


              {/* TECHNICAL SKILLS */}
              <div className="skillsBox">

                <h3>
                  💻 Technical Skills
                </h3>


                <div className="skillTags">

                  <span>
                    Java
                  </span>

                  <span>
                    C
                  </span>

                  <span>
                    C++
                  </span>

                  <span>
                    JavaScript
                  </span>

                  <span>
                    React
                  </span>

                  <span>
                    Node.js
                  </span>

                  <span>
                    Express.js
                  </span>

                  <span>
                    MongoDB
                  </span>

                  <span>
                    MySQL
                  </span>

                  <span>
                    Git
                  </span>

                  <span>
                    GitHub
                  </span>

                </div>

              </div>

            </div>

          </div>

        </section>

      </main>


      {/* ================= FOOTER ================= */}
      <footer>

        <p>
          © 2026 NCERT Study | Created by Roushan Kumar
        </p>

      </footer>

    </div>
  );
}


/* ================= CLASSES PAGE ================= */

function Classes() {

  return (

    <div className="page">

      <h1>
        Classes 1 to 12
      </h1>

      <p>
        Select your class to continue.
      </p>


      <div className="classGrid">

        {Array.from(
          { length: 12 },
          (_, i) => i + 1
        ).map((classNo) => (

          <Link
            className="classCard"
            to={`/class/${classNo}`}
            key={classNo}
          >
            📖 Class {classNo}
          </Link>

        ))}

      </div>

    </div>

  );
}


/* ================= SIMPLE PAGE ================= */

function SimplePage({ title }) {

  return (

    <div className="page">

      <h1>
        {title}
      </h1>

      <p>
        यह section हम अगले steps में complete करेंगे।
      </p>


      <Link
        className="backButton"
        to="/"
      >
        ← Home पर जाएँ
      </Link>

    </div>

  );
}


/* ================= APP ================= */

function App() {

  return (

    <Routes>

      <Route
        path="/"
        element={<Home />}
      />


      <Route
        path="/classes"
        element={<Classes />}
      />


      <Route
        path="/mcq"
        element={
          <SimplePage title="MCQ Questions" />
        }
      />


      <Route
        path="/questions"
        element={
          <SimplePage title="Important Questions" />
        }
      />


      <Route
        path="/class/:classNo"
        element={<ClassPage />}
      />


      <Route
        path="/class/:classNo/:subject/chapter/:chapterNo"
        element={<ChapterPage />}
      />

    </Routes>

  );

}


export default App;