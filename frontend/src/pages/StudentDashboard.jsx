import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function StudentDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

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
    return <h2>Loading dashboard...</h2>;
  }

  if (!dashboard) {
    return <h2>Unable to load dashboard.</h2>;
  }

  return (
    <main className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <p>STUDENT DASHBOARD</p>
          <h1>Welcome back 👋</h1>
          <span>Continue your learning journey.</span>
        </div>
      </div>

      <div className="dashboard-stats">
        <div className="dashboard-stat">
          <h2>{dashboard.totalCourses}</h2>
          <p>Enrolled Courses</p>
        </div>

        <div className="dashboard-stat">
          <h2>{dashboard.completedCourses}</h2>
          <p>Completed Courses</p>
        </div>

        <div className="dashboard-stat">
          <h2>{dashboard.inProgressCourses}</h2>
          <p>In Progress</p>
        </div>
      </div>

      <section className="dashboard-section">
        <h2>My Courses</h2>

        {dashboard.courses.map((course) => (
          <div className="dashboard-course" key={course.courseId}>
            <div>
              <h3>{course.title}</h3>
              <p>
                {course.instructorName} · Progress: {course.progress}%
              </p>
            </div>

            <button
              onClick={() => navigate(`/courses/${course.courseId}`)}
            >
              Continue Learning
            </button>
          </div>
        ))}
      </section>
    </main>
  );
}

export default StudentDashboard;