import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import Icon from "../components/Icon";
import Loader from "../components/Loader";
import api from "../services/api";

function LessonDetails() {
    const { courseId, lessonId } = useParams();
    const navigate = useNavigate();

    const [lesson, setLesson] = useState(null);
    const [lessons, setLessons] = useState([]);
    const [loading, setLoading] = useState(true);

    const [enrollment, setEnrollment] = useState(null);
    const [progressUpdating, setProgressUpdating] = useState(false);
    const [lessonCompleted, setLessonCompleted] = useState(false);
    const [statusLoading, setStatusLoading] = useState(true);

    // Fetch lessons
    useEffect(() => {
        const fetchLessons = async () => {
            try {
                const response = await api.get(`/api/courses/${courseId}/lessons`);

                const lessonList = response.data;
                setLessons(lessonList);

                const selectedLesson = lessonList.find(
                    (item) => item.id === Number(lessonId)
                );

                setLesson(selectedLesson);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchLessons();
    }, [courseId, lessonId]);

    // Fetch student's enrollment
    useEffect(() => {
        const fetchEnrollment = async () => {
            try {
                const response = await api.get("/api/student/enrollments");

                const currentEnrollment = response.data.find(
                    (item) => item.courseId === Number(courseId)
                );

                setEnrollment(currentEnrollment);
            } catch (error) {
                console.error(error);
            }
        };

        fetchEnrollment();
    }, [courseId]);

    useEffect(() => {
        const fetchLessonStatus = async () => {
            try {
                const response = await api.get(
                    `/api/student/enrollments/${courseId}/lessons/${lessonId}/status`
                );

                setLessonCompleted(response.data);
            } catch (error) {
                console.error(error);
            } finally {
                setStatusLoading(false);
            }
        };

        fetchLessonStatus();
    }, [courseId, lessonId]);

    // Mark lesson as completed
    const markLessonComplete = async () => {
        if (!enrollment) {
            return;
        }

        try {
            setProgressUpdating(true);

            const response = await api.post(
                `/api/student/enrollments/${courseId}/lessons/${lessonId}/complete`
            );

            setEnrollment(response.data);
            setLessonCompleted(true);
        } catch (error) {
            console.error(error);
        } finally {
            setProgressUpdating(false);
        }
    };

    if (loading) {
        return (
            <main className="page">
                <div className="container">
                    <Loader text="Loading lesson..." />
                </div>
            </main>
        );
    }

    if (!lesson) {
        return (
            <main className="page">
                <div className="container">
                    <EmptyState
                        icon="search"
                        title="Lesson not found"
                        text="This lesson doesn't exist or was removed."
                    >
                        <Link to={`/courses/${courseId}`} className="btn btn-primary">
                            Back to course
                        </Link>
                    </EmptyState>
                </div>
            </main>
        );
    }

    const currentIndex = lessons.findIndex(
        (item) => item.id === Number(lessonId)
    );

    const previousLesson = lessons[currentIndex - 1];
    const nextLesson = lessons[currentIndex + 1];

    const courseProgress =
        typeof enrollment?.progress === "number"
            ? Math.min(100, Math.max(0, enrollment.progress))
            : null;

    return (
        <main className="page">
            <div className="container">
                <Link to={`/courses/${courseId}`} className="crumb">
                    <Icon name="arrowLeft" size={16} /> Back to course
                </Link>

                <div className="lesson-layout">
                    {/* Lesson list */}
                    <aside className="card lesson-sidebar">
                        <h2>Course lessons</h2>

                        {courseProgress !== null && (
                            <div style={{ margin: "0 8px 16px" }}>
                                <div className="progress-row">
                                    <span>Your progress</span>
                                    <strong>{courseProgress}%</strong>
                                </div>
                                <div className="progress">
                                    <div
                                        className="progress-bar"
                                        style={{ width: `${courseProgress}%` }}
                                    />
                                </div>
                            </div>
                        )}

                        <nav aria-label="Lessons">
                            {lessons.map((item) => (
                                <Link
                                    key={item.id}
                                    to={`/courses/${courseId}/lessons/${item.id}`}
                                    className={`lesson-nav-item${item.id === lesson.id ? " active" : ""
                                        }`}
                                    aria-current={item.id === lesson.id ? "page" : undefined}
                                >
                                    <span className="lesson-num">{item.lessonOrder}</span>
                                    <span>{item.title}</span>
                                </Link>
                            ))}
                        </nav>
                    </aside>

                    {/* Lesson content */}
                    <article className="card lesson-content">
                        <span className="badge">
                            Lesson {currentIndex + 1} of {lessons.length}
                        </span>

                        <h1>{lesson.title}</h1>

                        <p className="prose">{lesson.content}</p>

                        <div className="lesson-actions">
                            <div className="group">
                                <button
                                    type="button"
                                    className="btn btn-outline"
                                    disabled={!previousLesson}
                                    onClick={() =>
                                        navigate(`/courses/${courseId}/lessons/${previousLesson.id}`)
                                    }
                                >
                                    <Icon name="arrowLeft" size={18} /> Previous
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-outline"
                                    disabled={!nextLesson}
                                    onClick={() =>
                                        navigate(`/courses/${courseId}/lessons/${nextLesson.id}`)
                                    }
                                >
                                    Next <Icon name="arrowRight" size={18} />
                                </button>
                            </div>

                            {!statusLoading && (
                                <button
                                    type="button"
                                    className={`btn ${lessonCompleted ? "btn-success" : "btn-primary"}`}
                                    onClick={markLessonComplete}
                                    disabled={lessonCompleted || progressUpdating}
                                >
                                    <Icon name="check" size={18} />
                                    {lessonCompleted
                                        ? "Lesson completed"
                                        : progressUpdating
                                            ? "Updating..."
                                            : "Mark lesson complete"}
                                </button>
                            )}
                        </div>
                    </article>
                </div>
            </div>
        </main>
    );
}

export default LessonDetails;
