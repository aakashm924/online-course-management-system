import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import Icon from "../components/Icon";
import Loader from "../components/Loader";
import api from "../services/api";

const clampPercent = (value) => Math.min(100, Math.max(0, Number(value) || 0));
const initial = (name) => (name || "?").trim().charAt(0).toUpperCase();
const formatRole = (role) =>
    role ? role.charAt(0) + role.slice(1).toLowerCase() : "";

function AdminDashboard() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const [selectedStudent, setSelectedStudent] = useState(null);
    const [studentCourses, setStudentCourses] = useState([]);

    const [courses, setCourses] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [courseStudents, setCourseStudents] = useState([]);

    const viewStudentCourses = async (studentId) => {
        try {
            const response = await api.get(
                `/api/admin/students/${studentId}/courses`
            );

            setSelectedStudent(response.data);
            setStudentCourses(response.data.courses);
        } catch (error) {
            console.error(error);
        }
    };

    const fetchUsers = async () => {
        try {
            const response = await api.get("/api/admin/users");
            setUsers(response.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const fetchCourses = async () => {
        try {
            const response = await api.get("/api/admin/courses");
            setCourses(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const viewCourseStudents = async (courseId) => {
        try {
            const response = await api.get(
                `/api/admin/courses/${courseId}/students`
            );

            setSelectedCourse(courseId);
            setCourseStudents(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchUsers();
        fetchCourses();
    }, []);

    const updateUserStatus = async (userId, active) => {
        try {
            const response = await api.put(
                `/api/admin/users/${userId}/status?active=${!active}`
            );

            setUsers((currentUsers) =>
                currentUsers.map((user) => (user.id === userId ? response.data : user))
            );
        } catch (error) {
            console.error(error);
        }
    };

    if (loading) {
        return (
            <main className="page">
                <div className="container">
                    <Loader text="Loading admin dashboard..." />
                </div>
            </main>
        );
    }

    const selectedCourseTitle = courses.find(
        (course) => course.id === selectedCourse
    )?.title;

    return (
        <main className="page">
            <div className="container">
                <div className="page-header">
                    <div>
                        <h1>Admin dashboard</h1>
                        <p>Manage users and platform activity.</p>
                    </div>
                </div>

                {/* Stats */}
                <div className="stat-grid">
                    <div className="stat" style={{ "--tint": "#8f80ff" }}>
                        <span className="stat-icon">
                            <Icon name="users" size={22} />
                        </span>
                        <div>
                            <strong className="stat-value">{users.length}</strong>
                            <span className="stat-label">Total users</span>
                        </div>
                    </div>

                    <div className="stat" style={{ "--tint": "#f0567a" }}>
                        <span className="stat-icon">
                            <Icon name="play" size={22} />
                        </span>
                        <div>
                            <strong className="stat-value">
                                {users.filter((user) => user.role === "STUDENT").length}
                            </strong>
                            <span className="stat-label">Students</span>
                        </div>
                    </div>

                    <div className="stat" style={{ "--tint": "#1fb6a6" }}>
                        <span className="stat-icon">
                            <Icon name="trending" size={22} />
                        </span>
                        <div>
                            <strong className="stat-value">
                                {users.filter((user) => user.role === "INSTRUCTOR").length}
                            </strong>
                            <span className="stat-label">Instructors</span>
                        </div>
                    </div>

                    <div className="stat" style={{ "--tint": "#f59e0b" }}>
                        <span className="stat-icon">
                            <Icon name="book" size={22} />
                        </span>
                        <div>
                            <strong className="stat-value">{courses.length}</strong>
                            <span className="stat-label">Courses</span>
                        </div>
                    </div>
                </div>

                {/* User management */}
                <section className="section">
                    <div className="section-head">
                        <h2>User management</h2>
                    </div>

                    <div className="table-wrap">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>User</th>
                                    <th>Role</th>
                                    <th>Status</th>
                                    <th>
                                        <span className="sr-only">Actions</span>
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {users.map((user) => (
                                    <tr key={user.id}>
                                        <td>
                                            <div className="user-cell">
                                                <span className="avatar">{initial(user.name)}</span>
                                                <div>
                                                    <strong>{user.name}</strong>
                                                    <span>{user.email}</span>
                                                </div>
                                            </div>
                                        </td>

                                        <td>
                                            <span className="badge badge-muted">
                                                {formatRole(user.role)}
                                            </span>
                                        </td>

                                        <td>
                                            <span
                                                className={`badge ${user.active ? "badge-success" : "badge-danger"
                                                    }`}
                                            >
                                                {user.active ? "Active" : "Inactive"}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="row-actions">
                                                {user.role === "STUDENT" && (
                                                    <button
                                                        type="button"
                                                        className="btn btn-outline btn-sm"
                                                        onClick={() => viewStudentCourses(user.id)}
                                                    >
                                                        View courses
                                                    </button>
                                                )}

                                                <button
                                                    type="button"
                                                    className={`btn btn-sm ${user.active ? "btn-danger" : "btn-success"
                                                        }`}
                                                    onClick={() =>
                                                        updateUserStatus(user.id, user.active)
                                                    }
                                                >
                                                    {user.active ? "Deactivate" : "Activate"}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Selected student */}
                {selectedStudent && (
                    <section className="panel">
                        <div className="panel-head">
                            <div>
                                <h2>{selectedStudent.studentName}</h2>
                                <p>{selectedStudent.email}</p>
                            </div>

                            <button
                                type="button"
                                className="btn btn-outline btn-sm"
                                onClick={() => {
                                    setSelectedStudent(null);
                                    setStudentCourses([]);
                                }}
                            >
                                Close
                            </button>
                        </div>

                        <h3>Enrolled courses</h3>

                        {studentCourses.length === 0 ? (
                            <EmptyState
                                icon="book"
                                title="No courses enrolled"
                                text="This student hasn't enrolled in any course yet."
                            />
                        ) : (
                            <div className="list">
                                {studentCourses.map((course) => {
                                    const progress = clampPercent(course.progress);

                                    return (
                                        <div className="list-row" key={course.courseId}>
                                            <div className="list-main">
                                                <h3>{course.title}</h3>
                                                <span
                                                    className={`badge ${course.completed ? "badge-success" : ""
                                                        }`}
                                                >
                                                    {course.completed ? "Completed" : "In progress"}
                                                </span>
                                            </div>

                                            <div className="list-side">
                                                <div className="progress-inline">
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

                                                <Link
                                                    to={`/courses/${course.courseId}`}
                                                    className="btn btn-primary btn-sm"
                                                >
                                                    View course
                                                </Link>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </section>
                )}

                {/* Course management */}
                <section className="section">
                    <div className="section-head">
                        <h2>Course management</h2>
                    </div>

                    {courses.length === 0 ? (
                        <EmptyState
                            icon="book"
                            title="No courses yet"
                            text="Courses created by instructors will appear here."
                        />
                    ) : (
                        <div className="list">
                            {courses.map((course) => (
                                <div className="list-row" key={course.id}>
                                    <div className="list-main">
                                        <h3>{course.title}</h3>
                                        <p className="clamp-2">{course.description}</p>
                                        <p>
                                            Instructor: {course.instructorName}{" "}
                                            <span
                                                className={`badge ${course.active ? "badge-success" : "badge-danger"
                                                    }`}
                                            >
                                                {course.active ? "Active" : "Inactive"}
                                            </span>
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        className="btn btn-outline btn-sm"
                                        onClick={() => viewCourseStudents(course.id)}
                                    >
                                        View students
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* Enrolled students */}
                {selectedCourse !== null && (
                    <section className="section">
                        <div className="section-head">
                            <div>
                                <h2>Enrolled students</h2>
                                {selectedCourseTitle && <p>{selectedCourseTitle}</p>}
                            </div>
                        </div>

                        {courseStudents.length === 0 ? (
                            <EmptyState
                                icon="users"
                                title="No students enrolled"
                                text="Nobody has enrolled in this course yet."
                            />
                        ) : (
                            <div className="list">
                                {courseStudents.map((student) => {
                                    const progress = clampPercent(student.progress);

                                    return (
                                        <div className="list-row" key={student.studentId}>
                                            <div className="list-lead">
                                                <span className="avatar">{initial(student.name)}</span>
                                                <div className="list-main">
                                                    <h3>{student.name}</h3>
                                                    <p>{student.email}</p>
                                                </div>
                                            </div>

                                            <div className="list-side">
                                                <span
                                                    className={`badge ${student.completed ? "badge-success" : ""
                                                        }`}
                                                >
                                                    {student.completed ? "Completed" : "In progress"}
                                                </span>

                                                <div className="progress-inline">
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
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </section>
                )}
            </div>
        </main>
    );
}

export default AdminDashboard;
