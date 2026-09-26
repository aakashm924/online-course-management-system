import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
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
                const response = await api.get(
                    `/api/courses/${courseId}/lessons`
                );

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
                const response = await api.get(
                    "/api/student/enrollments"
                );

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

    // Mark course as completed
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
        return <h2>Loading lesson...</h2>;
    }

    if (!lesson) {
        return <h2>Lesson not found.</h2>;
    }

    const currentIndex = lessons.findIndex(
        (item) => item.id === Number(lessonId)
    );

    const previousLesson = lessons[currentIndex - 1];
    const nextLesson = lessons[currentIndex + 1];

    return (
        <main className="dashboard-page">

            <div className="dashboard-header">
                <div>
                    <p>LESSON {lesson.lessonOrder}</p>
                    <h1>{lesson.title}</h1>
                </div>
            </div>

            <section className="dashboard-section">
                <h2>Lesson Content</h2>

                <p>{lesson.content}</p>
            </section>

            <section className="dashboard-section">

                <button
                    disabled={!previousLesson}
                    onClick={() =>
                        navigate(
                            `/courses/${courseId}/lessons/${previousLesson.id}`
                        )
                    }
                >
                    ← Previous Lesson
                </button>

                <button
                    disabled={!nextLesson}
                    onClick={() =>
                        navigate(
                            `/courses/${courseId}/lessons/${nextLesson.id}`
                        )
                    }
                >
                    Next Lesson →
                </button>

                {!statusLoading && (
                    <button
                        onClick={markLessonComplete}
                        disabled={lessonCompleted || progressUpdating}
                    >
                        {lessonCompleted
                            ? "✓ Lesson Completed"
                            : progressUpdating
                                ? "Updating..."
                                : "✓ Mark Lesson Complete"}
                    </button>
                )}

            </section>

        </main>
    );
}

export default LessonDetails;