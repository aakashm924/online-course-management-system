import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";


function CourseDetails() {
    const { id } = useParams();

    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [lessons, setLessons] = useState([]);
    const [lessonsLoading, setLessonsLoading] = useState(true);
    const [enrolling, setEnrolling] = useState(false);
    const [enrolled, setEnrolled] = useState(false);

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const response = await api.get(`/api/courses/${id}`);
                setCourse(response.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchCourse();
    }, [id]);

    useEffect(() => {
        const fetchLessons = async () => {
            try {
                const response = await api.get(`/api/courses/${id}/lessons`);
                setLessons(response.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLessonsLoading(false);
            }
        };

        fetchLessons();
    }, [id]);
    useEffect(() => {
        const checkEnrollment = async () => {
            const token = sessionStorage.getItem("token");
            const role = sessionStorage.getItem("role");

            if (!token || role !== "STUDENT") {
                return;
            }

            try {
                const response = await api.get("/api/student/enrollments");

                const isEnrolled = response.data.some(
                    (enrollment) => enrollment.courseId === Number(id)
                );

                setEnrolled(isEnrolled);
            } catch (error) {
                console.error(error);
            }
        };

        checkEnrollment();
    }, [id]);

    const handleEnroll = async () => {
        try {
            setEnrolling(true);

            await api.post(`/api/student/enrollments/${id}`);

            setEnrolled(true);
        } catch (error) {
            console.error(error);
        } finally {
            setEnrolling(false);
        }
    };

    if (loading) {
        return <h2>Loading course...</h2>;
    }

    if (!course) {
        return <h2>Course not found.</h2>;
    }

    return (
        <main className="dashboard-page">
            <div className="dashboard-header">
                <div>
                    <p>COURSE DETAILS</p>
                    <h1>{course.title}</h1>
                    <span>Instructor: {course.instructorName}</span>
                </div>
            </div>

            <section className="dashboard-section">
                <h2>About This Course</h2>

                <p>{course.description}</p>

                <p>
                    Instructor Email: {course.instructorEmail}
                </p>

                <p>
                    Status: {course.active ? "Active" : "Inactive"}
                </p>

                <div>
                    {!enrolled ? (
                        <button
                            onClick={handleEnroll}
                            disabled={enrolling}
                        >
                            {enrolling ? "Enrolling..." : "Enroll Now"}
                        </button>
                    ) : (
                        <p>✅ You are enrolled in this course.</p>
                    )}
                </div>
            </section>
            <section className="dashboard-section">
                <h2>Course Lessons</h2>

                {lessonsLoading ? (
                    <p>Loading lessons...</p>
                ) : lessons.length === 0 ? (
                    <p>No lessons available yet.</p>
                ) : (
                    lessons.map((lesson) => (
                        <Link
                            to={`/courses/${id}/lessons/${lesson.id}`}
                            className="dashboard-course"
                            key={lesson.id}
                        >
                            <div>
                                <h3>
                                    {lesson.lessonOrder}. {lesson.title}
                                </h3>
                                <p>{lesson.content}</p>
                            </div>
                        </Link>
                    ))
                )}
            </section>
        </main>
    );
}

export default CourseDetails;