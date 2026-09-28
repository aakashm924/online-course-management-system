import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function InstructorDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [creating, setCreating] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [updating, setUpdating] = useState(false);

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

  const handleCreateCourse = async (event) => {
    event.preventDefault();

    try {
      setCreating(true);

      await api.post("/api/instructor/courses", {
        title,
        description,
      });

      setTitle("");
      setDescription("");
      setShowCreateForm(false);

      const response = await api.get("/api/instructor/dashboard");
      setDashboard(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setCreating(false);
    }
  };

  const handleUpdateCourse = async (event) => {
    event.preventDefault();

    try {
      setUpdating(true);

      await api.put(`/api/instructor/courses/${editingCourse.courseId}`, {
        title: editTitle,
        description: editDescription,
      });

      setEditingCourse(null);

      const response = await api.get("/api/instructor/dashboard");
      setDashboard(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setUpdating(false);
    }
  };

  const handleToggleCourseStatus = async (course) => {
    try {
      await api.put(
        `/api/instructor/courses/${course.courseId}/status?active=${!course.active}`
      );

      const response = await api.get("/api/instructor/dashboard");
      setDashboard(response.data);
    } catch (error) {
      console.error(error);
    }
  };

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

      <button onClick={() => setShowCreateForm(!showCreateForm)}>
        {showCreateForm ? "Cancel" : "+ Create Course"}
      </button>

      {showCreateForm && (
        <form onSubmit={handleCreateCourse}>
          <h3>Create New Course</h3>

          <input
            type="text"
            placeholder="Course title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />

          <textarea
            placeholder="Course description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            required
          />

          <button type="submit" disabled={creating}>
            {creating ? "Creating..." : "Create Course"}
          </button>
        </form>
      )}

      <section className="dashboard-section">
        <h2>My Courses</h2>

        <div className="courses-grid">
          {dashboard.courses.map((course) => (
            <div className="course-card" key={course.courseId}>

              {editingCourse?.courseId === course.courseId ? (
                <form onSubmit={handleUpdateCourse}>
                  <h3>Edit Course</h3>

                  <input
                    type="text"
                    value={editTitle}
                    onChange={(event) => setEditTitle(event.target.value)}
                    required
                  />

                  <textarea
                    value={editDescription}
                    onChange={(event) => setEditDescription(event.target.value)}
                    required
                  />

                  <button type="submit" disabled={updating}>
                    {updating ? "Updating..." : "Save Changes"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setEditingCourse(null)}
                  >
                    Cancel
                  </button>
                </form>

              ) : (

                <div className="course-content">
                  <h3>{course.title}</h3>

                  <p className="course-instructor">
                    {course.description}
                  </p>

                  <div className="course-actions">
                    <div className="course-meta">
                      <span>👥 {course.totalStudents} Students</span>

                      <span className={course.active ? "status-active" : "status-inactive"}>
                        {course.active ? "Active" : "Inactive"}
                      </span>
                    </div>

                    <div className="course-buttons">
                      <button
                        className="edit-btn"
                        onClick={() => {
                          setEditingCourse(course);
                          setEditTitle(course.title);
                          setEditDescription(course.description);
                        }}
                      >
                        Edit
                      </button>

                      <button
                        className={course.active ? "deactivate-btn" : "activate-btn"}
                        onClick={() => handleToggleCourseStatus(course)}
                      >
                        {course.active ? "Deactivate" : "Activate"}
                      </button>

                      <Link
                        to={`/instructor/courses/${course.courseId}/lessons`}
                        className="manage-lessons-btn"
                      >
                        Manage Lessons
                      </Link>
                    </div>
                  </div>
                </div>

              )}

            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default InstructorDashboard;