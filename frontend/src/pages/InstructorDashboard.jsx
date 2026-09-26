import { useEffect, useState } from "react";
import api from "../services/api";

function InstructorDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await api.get("/api/instructor/dashboard");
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
          <p>INSTRUCTOR DASHBOARD</p>
          <h1>Welcome back 👋</h1>
          <span>Manage your courses and students.</span>
        </div>
      </div>

      <div className="dashboard-stats">
        <div className="dashboard-stat">
          <h2>{dashboard.totalCourses}</h2>
          <p>Total Courses</p>
        </div>

        <div className="dashboard-stat">
          <h2>{dashboard.totalStudents}</h2>
          <p>Total Students</p>
        </div>
      </div>

      <section className="dashboard-section">
        <h2>My Courses</h2>

        <div className="courses-grid">
          {dashboard.courses.map((course) => (
            <div className="course-card" key={course.courseId}>
              <div className="course-content">
                <h3>{course.title}</h3>

                <p className="course-instructor">
                  {course.description}
                </p>

                <div className="course-bottom">
                  <span>
                    👥 {course.totalStudents} Students
                  </span>

                  <span>
                    {course.active ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default InstructorDashboard;