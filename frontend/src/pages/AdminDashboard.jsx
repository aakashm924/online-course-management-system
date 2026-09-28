import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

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
                currentUsers.map((user) =>
                    user.id === userId ? response.data : user
                )
            );
        } catch (error) {
            console.error(error);
        }
    };

    if (loading) {
        return <h2>Loading admin dashboard...</h2>;
    }

    return (
        <main className="dashboard-page">

            {/* Header */}
            <div className="dashboard-header">
                <div>
                    <p>ADMIN DASHBOARD</p>
                    <h1>Welcome back 👋</h1>
                    <span>Manage users and platform activity.</span>
                </div>
            </div>

            {/* Stats */}
            <div className="dashboard-stats">
                <div className="dashboard-stat">
                    <h2>{users.length}</h2>
                    <p>Total Users</p>
                </div>

                <div className="dashboard-stat">
                    <h2>
                        {users.filter(
                            (user) => user.role === "STUDENT"
                        ).length}
                    </h2>
                    <p>Students</p>
                </div>

                <div className="dashboard-stat">
                    <h2>
                        {users.filter(
                            (user) => user.role === "INSTRUCTOR"
                        ).length}
                    </h2>
                    <p>Instructors</p>
                </div>
            </div>

            {/* User Management */}
            <section className="dashboard-section">
                <h2>User Management</h2>

                <div className="admin-users">
                    {users.map((user) => (
                        <div
                            className="dashboard-course"
                            key={user.id}
                        >
                            <div>
                                <h3>{user.name}</h3>

                                <p>{user.email}</p>

                                <p>
                                    Role: {user.role} ·{" "}
                                    {user.active
                                        ? "Active"
                                        : "Inactive"}
                                </p>
                            </div>

                            <button
                                onClick={() =>
                                    updateUserStatus(
                                        user.id,
                                        user.active
                                    )
                                }
                            >
                                {user.active
                                    ? "Deactivate"
                                    : "Activate"}
                            </button>

                            {user.role === "STUDENT" && (
                                <button
                                    onClick={() =>
                                        viewStudentCourses(user.id)
                                    }
                                >
                                    View Courses
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            {/* Selected Student */}
            {selectedStudent && (
                <section className="dashboard-section selected-student-section">

                    <div className="selected-student-header">
                        <div>
                            <p>SELECTED STUDENT</p>

                            <h2>
                                {selectedStudent.studentName}
                            </h2>

                            <span>
                                {selectedStudent.email}
                            </span>
                        </div>

                        <button
                            className="close-student-btn"
                            onClick={() => {
                                setSelectedStudent(null);
                                setStudentCourses([]);
                            }}
                        >
                            Close
                        </button>
                    </div>

                    <h3>Enrolled Courses</h3>

                    {studentCourses.length === 0 ? (
                        <div className="empty-state">
                            <p>No courses enrolled.</p>
                        </div>
                    ) : (
                        <div className="student-course-list">

                            {studentCourses.map((course) => (
                                <div
                                    className="dashboard-course"
                                    key={course.courseId}
                                >
                                    <div>
                                        <h3>{course.title}</h3>

                                        <p>
                                            Progress:{" "}
                                            {course.progress}% ·{" "}
                                            {course.completed
                                                ? "Completed"
                                                : "In Progress"}
                                        </p>
                                    </div>

                                    <Link
                                        to={`/courses/${course.courseId}`}
                                        className="admin-course-link"
                                    >
                                        View Course
                                    </Link>
                                </div>
                            ))}

                        </div>
                    )}
                </section>
            )}

            {/* Course Management */}
            <section className="dashboard-section">
                <h2>Course Management</h2>

                {courses.map((course) => (
                    <div
                        className="dashboard-course"
                        key={course.id}
                    >
                        <div>
                            <h3>{course.title}</h3>

                            <p>{course.description}</p>

                            <p>
                                Instructor:{" "}
                                {course.instructorName} ·{" "}
                                {course.active
                                    ? "Active"
                                    : "Inactive"}
                            </p>
                        </div>

                        <button
                            onClick={() =>
                                viewCourseStudents(course.id)
                            }
                        >
                            View Students
                        </button>
                    </div>
                ))}
            </section>

            {/* Enrolled Students */}
            {selectedCourse && (
                <section className="dashboard-section">

                    <h2>Enrolled Students</h2>

                    {courseStudents.length === 0 ? (
                        <p>No students enrolled.</p>
                    ) : (
                        courseStudents.map((student) => (
                            <div
                                className="dashboard-course"
                                key={student.studentId}
                            >
                                <div>
                                    <h3>{student.name}</h3>

                                    <p>
                                        {student.email}
                                    </p>

                                    <p>
                                        Progress:{" "}
                                        {student.progress}% ·{" "}
                                        {student.completed
                                            ? "Completed"
                                            : "In Progress"}
                                    </p>
                                </div>
                            </div>
                        ))
                    )}

                </section>
            )}

        </main>
    );
}

export default AdminDashboard;