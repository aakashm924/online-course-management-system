import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import Icon from "../components/Icon";
import Loader from "../components/Loader";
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
            <p>Manage your courses and students.</p>
          </div>

          <button
            type="button"
            className={`btn ${showCreateForm ? "btn-outline" : "btn-primary"}`}
            onClick={() => setShowCreateForm(!showCreateForm)}
          >
            {showCreateForm ? (
              "Cancel"
            ) : (
              <>
                <Icon name="plus" size={18} /> Create course
              </>
            )}
          </button>
        </div>

        <div className="stat-grid">
          <div className="stat" style={{ "--tint": "#8f80ff" }}>
            <span className="stat-icon">
              <Icon name="book" size={22} />
            </span>
            <div>
              <strong className="stat-value">{dashboard.totalCourses}</strong>
              <span className="stat-label">Total courses</span>
            </div>
          </div>

          <div className="stat" style={{ "--tint": "#1fb6a6" }}>
            <span className="stat-icon">
              <Icon name="users" size={22} />
            </span>
            <div>
              <strong className="stat-value">{dashboard.totalStudents}</strong>
              <span className="stat-label">Total students</span>
            </div>
          </div>
        </div>

        {showCreateForm && (
          <div className="card form-card">
            <h3>Create new course</h3>

            <form onSubmit={handleCreateCourse}>
              <input
                type="text"
                placeholder="Course title"
                aria-label="Course title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                required
              />

              <textarea
                placeholder="Course description"
                aria-label="Course description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                required
              />

              <div className="form-actions">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={creating}
                >
                  {creating ? "Creating..." : "Create course"}
                </button>
              </div>
            </form>
          </div>
        )}

        <section>
          <div className="section-head">
            <h2>My courses</h2>
          </div>

          {dashboard.courses.length === 0 ? (
            <EmptyState
              icon="book"
              title="No courses yet"
              text="Create your first course and start adding lessons."
            >
              {!showCreateForm && (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setShowCreateForm(true)}
                >
                  Create course
                </button>
              )}
            </EmptyState>
          ) : (
            <div className="course-grid">
              {dashboard.courses.map((course) => (
                <article className="card item-card" key={course.courseId}>
                  {editingCourse?.courseId === course.courseId ? (
                    <form className="inline-form" onSubmit={handleUpdateCourse}>
                      <h3>Edit course</h3>

                      <input
                        type="text"
                        aria-label="Course title"
                        value={editTitle}
                        onChange={(event) => setEditTitle(event.target.value)}
                        required
                      />

                      <textarea
                        aria-label="Course description"
                        value={editDescription}
                        onChange={(event) =>
                          setEditDescription(event.target.value)
                        }
                        required
                      />

                      <div className="form-actions">
                        <button
                          type="submit"
                          className="btn btn-primary btn-sm"
                          disabled={updating}
                        >
                          {updating ? "Updating..." : "Save changes"}
                        </button>

                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => setEditingCourse(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  ) : (
                    <>
                      <div className="item-meta">
                        <span
                          className={`badge ${course.active ? "badge-success" : "badge-danger"
                            }`}
                        >
                          {course.active ? "Active" : "Inactive"}
                        </span>

                        <span className="meta-inline">
                          <Icon name="users" size={16} />
                          {course.totalStudents} students
                        </span>
                      </div>

                      <div>
                        <h3>{course.title}</h3>
                        <p className="muted clamp-3">{course.description}</p>
                      </div>

                      <div className="item-actions">
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => {
                            setEditingCourse(course);
                            setEditTitle(course.title);
                            setEditDescription(course.description);
                          }}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className={`btn btn-sm ${course.active ? "btn-danger" : "btn-success"
                            }`}
                          onClick={() => handleToggleCourseStatus(course)}
                        >
                          {course.active ? "Deactivate" : "Activate"}
                        </button>

                        <Link
                          to={`/instructor/courses/${course.courseId}/lessons`}
                          className="btn btn-primary btn-sm"
                        >
                          Manage lessons
                        </Link>
                      </div>
                    </>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default InstructorDashboard;
