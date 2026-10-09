import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CourseCard from "../components/CourseCard";
import EmptyState from "../components/EmptyState";
import Icon from "../components/Icon";
import api from "../services/api";

const steps = [
  {
    title: "Find a course",
    text: "Browse active courses or search by topic to find what fits your goals.",
  },
  {
    title: "Enroll and start",
    text: "Enroll in one click and jump straight into the first lesson.",
  },
  {
    title: "Track your progress",
    text: "Mark lessons complete and watch your progress grow on your dashboard.",
  },
];

function Home() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = sessionStorage.getItem("token");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await api.get("/api/courses?active=true");
        setCourses(response.data.courses);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="pill">
              <Icon name="play" size={14} />
              Online learning platform
            </span>

            <h1>
              Learn Today.
              <br />
              <span>Build Tomorrow.</span>
            </h1>

            <p className="hero-lead">
              Learn from expert instructors, explore courses, and build skills
              that help you grow your career.
            </p>

            <div className="hero-actions">
              <Link to="/courses" className="btn btn-primary btn-lg">
                Explore courses
              </Link>

              <a href="#how-it-works" className="btn btn-outline btn-lg">
                How it works
              </a>
            </div>
          </div>

          {/* Decorative sample of the learning experience */}
          <div className="hero-visual" aria-hidden="true">
            <div className="progress-card">
              <div className="progress-card-head">
                <span className="course-glyph">💻</span>
                <div>
                  <strong>Intro to Web Development</strong>
                  <span>Lesson 3 of 5</span>
                </div>
              </div>

              <div className="progress-row">
                <span>Your progress</span>
                <strong>40%</strong>
              </div>
              <div className="progress">
                <div className="progress-bar" style={{ width: "40%" }} />
              </div>

              <ul className="mini-lessons">
                <li className="done">
                  <span className="tick">
                    <Icon name="check" size={13} />
                  </span>
                  HTML basics
                </li>
                <li className="done">
                  <span className="tick">
                    <Icon name="check" size={13} />
                  </span>
                  CSS layouts
                </li>
                <li className="current">
                  <span className="tick" />
                  JavaScript essentials
                </li>
                <li>
                  <span className="tick" />
                  React components
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Popular courses */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>Popular courses</h2>
              <p>Active courses you can join today.</p>
            </div>

            <Link to="/courses" className="btn btn-outline">
              View all courses <Icon name="arrowRight" size={18} />
            </Link>
          </div>

          {loading ? (
            <div className="course-grid">
              {[1, 2, 3].map((item) => (
                <div key={item} className="skeleton skeleton-card" />
              ))}
            </div>
          ) : courses.length === 0 ? (
            <EmptyState
              icon="book"
              title="No courses yet"
              text="New courses will show up here as soon as they are published."
            />
          ) : (
            <div className="course-grid">
              {courses.slice(0, 6).map((course) => (
                <CourseCard
                  key={course.id}
                  id={course.id}
                  title={course.title}
                  instructor={course.instructorName}
                  rating="4.8"
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Stats */}
      <section className="section">
        <div className="container stat-grid">
          <div className="stat" style={{ "--tint": "#8f80ff" }}>
            <div>
              <strong className="stat-value">500+</strong>
              <span className="stat-label">Courses</span>
            </div>
          </div>

          <div className="stat" style={{ "--tint": "#f0567a" }}>
            <div>
              <strong className="stat-value">100+</strong>
              <span className="stat-label">Instructors</span>
            </div>
          </div>

          <div className="stat" style={{ "--tint": "#1fb6a6" }}>
            <div>
              <strong className="stat-value">10K+</strong>
              <span className="stat-label">Students</span>
            </div>
          </div>

          <div className="stat" style={{ "--tint": "#f59e0b" }}>
            <div>
              <strong className="stat-value">4.8</strong>
              <span className="stat-label">Average rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section" id="how-it-works">
        <div className="container">
          <div className="section-head">
            <div>
              <h2>How it works</h2>
              <p>Three simple steps from curious to confident.</p>
            </div>
          </div>

          <div className="steps">
            {steps.map((step, index) => (
              <div className="step" key={step.title}>
                <span className="step-num">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action for visitors */}
      {!token && (
        <section className="section">
          <div className="container">
            <div className="cta-band">
              <div>
                <h2>Ready to start learning?</h2>
                <p>Create an account and enroll in your first course today.</p>
              </div>

              <Link to="/register" className="btn btn-lg">
                Create your account
              </Link>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

export default Home;
