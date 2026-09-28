import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CourseCard from "../components/CourseCard";
import api from "../services/api";

function Home() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await api.get("/api/courses?active=true");
        setCourses(response.data.courses);
      } catch (error) {
        console.error(error);
      }
    };

    fetchCourses();
  }, []);

  return (
    <main className="home">
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">ONLINE LEARNING PLATFORM</p>

          <h1>
            Learn Today.
            <br />
            <span>Build Tomorrow.</span>
          </h1>

          <p className="hero-description">
            Learn from expert instructors, explore courses, and build
            skills that help you grow your career.
          </p>

          <div className="hero-buttons">
            <Link to="/courses" className="primary-btn">
              Explore Courses
            </Link>

            <button className="secondary-btn">
              Learn More
            </button>
          </div>
        </div>

        <div className="hero-card">
          <div className="hero-icon">🎓</div>
          <h2>Start Learning</h2>
          <p>Discover courses designed for your career.</p>
        </div>
      </section>

      <section className="courses-section">
        <div className="section-heading">
          <p>EXPLORE</p>
          <h2>Popular Courses</h2>
        </div>

        <div className="courses-grid">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              id={course.id}
              title={course.title}
              instructor={course.instructorName}
              rating="4.8"
            />
          ))}
        </div>
      </section>

      <section className="stats">
        <div className="stat-card">
          <h2>500+</h2>
          <p>Courses</p>
        </div>

        <div className="stat-card">
          <h2>100+</h2>
          <p>Instructors</p>
        </div>

        <div className="stat-card">
          <h2>10K+</h2>
          <p>Students</p>
        </div>

        <div className="stat-card">
          <h2>4.8</h2>
          <p>Average Rating</p>
        </div>
      </section>
    </main>
  );
}

export default Home;