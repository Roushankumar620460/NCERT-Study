import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="homePage">

      {/* Hero Section */}
      <section className="heroSection">
        <div className="heroContent">
          <div className="heroBadge">📚 NCERT Study Portal</div>

          <h1>
            NCERT Study
            <br />
            <span>Class 1 to 12</span>
          </h1>

          <p>
            NCERT Books, Chapter-wise Notes, MCQ Questions
            और Important Questions एक ही जगह।
          </p>

          <div className="heroButtons">
            <Link to="/classes" className="heroBtn primaryBtn">
              📚 Explore Classes
            </Link>

            <Link to="/mcq" className="heroBtn secondaryBtn">
              📝 Practice MCQ
            </Link>
          </div>
        </div>

        <div className="heroBook">
          <div className="bookCard">
            <div className="bookEmoji">📖</div>
            <h3>NCERT</h3>
            <p>Study Smart</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="featuresSection">
        <h2>Everything You Need to Study</h2>
        <p className="sectionSubtitle">
          पढ़ाई को आसान और बेहतर बनाने के लिए सभी जरूरी सामग्री
        </p>

        <div className="featureGrid">

          <div className="featureCard">
            <div className="featureIcon">📚</div>
            <h3>NCERT Books</h3>
            <p>
              Class 1 से 12 तक NCERT subjects और chapters आसानी से देखें।
            </p>
          </div>

          <div className="featureCard">
            <div className="featureIcon">📝</div>
            <h3>MCQ Questions</h3>
            <p>
              Chapter-wise important MCQ questions की practice करें।
            </p>
          </div>

          <div className="featureCard">
            <div className="featureIcon">⭐</div>
            <h3>Important Questions</h3>
            <p>
              Exam preparation के लिए important questions पढ़ें।
            </p>
          </div>

          <div className="featureCard">
            <div className="featureIcon">🎯</div>
            <h3>Easy Learning</h3>
            <p>
              Simple और organized तरीके से अपनी पढ़ाई करें।
            </p>
          </div>

        </div>
      </section>

      {/* Classes */}
      <section className="classesSection">
        <h2>Choose Your Class</h2>
        <p className="sectionSubtitle">
          अपनी class select करके पढ़ाई शुरू करें
        </p>

        <div className="homeClassGrid">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((classNo) => (
            <Link
              key={classNo}
              to={`/class/${classNo}`}
              className="homeClassCard"
            >
              <div className="classNumber">{classNo}</div>
              <div>
                <h3>Class {classNo}</h3>
                <p>View Subjects →</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="ctaSection">
        <div>
          <h2>Ready to Start Learning? 🚀</h2>
          <p>
            अपनी class चुनें और आज से smart study शुरू करें।
          </p>
        </div>

        <Link to="/classes" className="ctaButton">
          Start Learning →
        </Link>
      </section>

    </div>
  );
}

export default Home;