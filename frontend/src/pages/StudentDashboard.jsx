import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import Icon from "../components/Icon";
import Loader from "../components/Loader";
import api from "../services/api";

const clampPercent = (value) => Math.min(100, Math.max(0, Number(value) || 0));

function StudentDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await api.get("/api/student/dashboard");
        setDashboard(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <main className="page">
        <div className="container">
          <Loader text="Loading your dashboard..." />
        </div>
      </main>
    );
  }

  if (!dashboard) {
    return (
      <main className="page">
        <div className="container">
          <EmptyState
            icon="clock"
            title="Unable to load dashboard"
            text="Please refresh the page or log in again."
          />
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Welcome back 👋</h1>
            <p>Continue your learning journey.</p>
          </div>

          <Link to="/courses" className="btn btn-primary">
            <Icon name="plus" size={18} /> Find new courses
          </Link>
        </div>

        <div className="stat-grid">
          <div className="stat" style={{ "--tint": "#8f80ff" }}>
            <span className="stat-icon">
              <Icon name="book" size={22} />
            </span>
            <div>
              <strong className="stat-value">{dashboard.totalCourses}</strong>
              <span className="stat-label">Enrolled courses</span>
            </div>
          </div>

          <div className="stat" style={{ "--tint": "#1fb6a6" }}>
            <span className="stat-icon">
              <Icon name="checkCircle" size={22} />
            </span>
            <div>
              <strong className="stat-value">
                {dashboard.completedCourses}
              </strong>
              <span className="stat-label">Completed</span>
            </div>
          </div>

          <div className="stat" style={{ "--tint": "#f59e0b" }}>
            <span className="stat-icon">
              <Icon name="clock" size={22} />
            </span>
            <div>
              <strong className="stat-value">
                {dashboard.inProgressCourses}
              </strong>
              <span className="stat-label">In progress</span>
            </div>
          </div>
        </div>

        <section>
          <div className="section-head">
            <h2>My courses</h2>
          </div>

          {dashboard.courses.length === 0 ? (
            <EmptyState
              icon="book"
              title="You haven't enrolled in any course yet"
              text="Browse the catalog and enroll in your first course."
            >
              <Link to="/courses" className="btn btn-primary">
                Browse courses
              </Link>
            </EmptyState>
          ) : (
            <div className="course-grid">
              {dashboard.courses.map((course) => {
                const progress = clampPercent(course.progress);
                const done = progress >= 100;

                return (
                  <article
                    className="card item-card"
                    key={course.courseId}
                  >
                    <div className="item-meta">
                      <span
                        className={`badge ${done ? "badge-success" : ""}`}
                      >
                        {done ? "Completed" : "In progress"}
                      </span>
                    </div>

                    <div>
                      <h3>{course.title}</h3>
                      <p className="muted">By {course.instructorName}</p>
                    </div>

                    <div>
                      <div className="progress-row">
                        <span>Progress</span>
                        <strong>{progress}%</strong>
                      </div>
                      <div className="progress">
                        <div
                          className="progress-bar"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>

                    <div className="item-actions">
                      <Link
                        to={`/courses/${course.courseId}`}
                        className="btn btn-primary btn-block"
                      >
                        {done ? "Review course" : "Continue learning"}
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default StudentDashboard;
