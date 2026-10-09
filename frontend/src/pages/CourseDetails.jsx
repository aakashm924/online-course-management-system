import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import Icon from "../components/Icon";
import Loader from "../components/Loader";
import api from "../services/api";

const initial = (name) => (name || "?").trim().charAt(0).toUpperCase();

const renderStars = (value) => {
    const count = Math.min(5, Math.max(0, Math.round(Number(value) || 0)));
    return "★".repeat(count) + "☆".repeat(5 - count);
};

function CourseDetails() {
    const { id } = useParams();

    const [course, setCourse] = useState(null);
    const [courseError, setCourseError] = useState("");
    const [loading, setLoading] = useState(true);
    const [lessons, setLessons] = useState([]);
    const [lessonsLoading, setLessonsLoading] = useState(true);
    const [enrolling, setEnrolling] = useState(false);
    const [enrolled, setEnrolled] = useState(false);
    const [reviews, setReviews] = useState([]);
    const [reviewsLoading, setReviewsLoading] = useState(true);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");
    const [submittingReview, setSubmittingReview] = useState(false);

    const token = sessionStorage.getItem("token");
    const role = sessionStorage.getItem("role");

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const response = await api.get(`/api/courses/${id}`);
                setCourse(response.data);
            } catch (error) {
                console.error("Course fetch error:", error);
                setCourseError(
                    error.response?.data?.message ||
                    `Failed to load course (HTTP ${error.response?.status || "unknown"})`
                );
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

    useEffect(() => {
        const fetchReviews = async () => {
            try {
                const response = await api.get(`/api/courses/${id}/reviews`);
                setReviews(response.data);
            } catch (error) {
                console.error(error);
            } finally {
                setReviewsLoading(false);
            }
        };

        fetchReviews();
    }, [id]);

    const handleReviewSubmit = async (event) => {
        event.preventDefault();

        try {
            setSubmittingReview(true);

            const response = await api.post(`/api/courses/${id}/reviews`, {
                rating: Number(rating),
                comment,
            });

            setReviews((currentReviews) => [...currentReviews, response.data]);

            setRating(5);
            setComment("");
        } catch (error) {
            console.error(error);
        } finally {
            setSubmittingReview(false);
        }
    };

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
        return (
            <main className="page">
                <div className="container">
                    <Loader text="Loading course..." />
                </div>
            </main>
        );
    }

    if (!course) {
        return (
            <main className="page">
                <div className="container">
                    <EmptyState
                        icon="search"
                        title="Course not available"
                        text={courseError || "Course not found."}
                    >
                        <Link to="/courses" className="btn btn-primary">
                            Browse courses
                        </Link>
                    </EmptyState>
                </div>
            </main>
        );
    }

    const averageRating = reviews.length
        ? (
            reviews.reduce((sum, review) => sum + review.rating, 0) /
            reviews.length
        ).toFixed(1)
        : null;

    return (
        <main className="page">
            <div className="container">
                <Link to="/courses" className="crumb">
                    <Icon name="arrowLeft" size={16} /> All courses
                </Link>

                <header className="course-hero">
                    <span
                        className={`badge ${course.active ? "badge-success" : "badge-danger"}`}
                    >
                        {course.active ? "Active" : "Inactive"}
                    </span>
                    <h1>{course.title}</h1>
                    <p className="by">Taught by {course.instructorName}</p>
                </header>

                <div className="detail-layout">
                    <div className="detail-main">
                        {/* About */}
                        <section>
                            <h2>About this course</h2>
                            <p className="prose">{course.description}</p>
                        </section>

                        {/* Lessons */}
                        <section>
                            <h2>Course lessons</h2>

                            {lessonsLoading ? (
                                <Loader text="Loading lessons..." />
                            ) : lessons.length === 0 ? (
                                <EmptyState
                                    icon="play"
                                    title="No lessons yet"
                                    text="The instructor hasn't added any lessons to this course."
                                />
                            ) : (
                                <div className="list">
                                    {lessons.map((lesson) => (
                                        <Link
                                            to={`/courses/${id}/lessons/${lesson.id}`}
                                            className="list-row"
                                            key={lesson.id}
                                        >
                                            <div className="list-lead">
                                                <span className="lesson-num">{lesson.lessonOrder}</span>
                                                <div className="list-main">
                                                    <h3>{lesson.title}</h3>
                                                    <p className="clamp-2">{lesson.content}</p>
                                                </div>
                                            </div>

                                            <Icon name="arrowRight" size={20} />
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </section>

                        {/* Reviews */}
                        <section>
                            <h2>Student reviews</h2>

                            {averageRating && (
                                <div className="rating-summary">
                                    <strong>{averageRating}</strong>
                                    <div>
                                        <span className="stars" aria-hidden="true">
                                            {renderStars(averageRating)}
                                        </span>
                                        <p className="muted">
                                            Based on {reviews.length}{" "}
                                            {reviews.length === 1 ? "review" : "reviews"}
                                        </p>
                                    </div>
                                </div>
                            )}

                            {reviewsLoading ? (
                                <Loader text="Loading reviews..." />
                            ) : reviews.length === 0 ? (
                                <EmptyState
                                    icon="trending"
                                    title="No reviews yet"
                                    text="Be the first to share your experience."
                                />
                            ) : (
                                <div className="list">
                                    {reviews.map((review) => (
                                        <div className="card review" key={review.id}>
                                            <div className="review-top">
                                                <span
                                                    className="stars"
                                                    role="img"
                                                    aria-label={`${review.rating} out of 5 stars`}
                                                >
                                                    {renderStars(review.rating)}
                                                </span>
                                                <time>
                                                    {new Date(review.createdAt).toLocaleDateString()}
                                                </time>
                                            </div>
                                            <p>{review.comment}</p>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {role === "STUDENT" && (
                                <div className="card form-card" style={{ marginTop: 24 }}>
                                    <h3>Write a review</h3>

                                    <form onSubmit={handleReviewSubmit}>
                                        <div>
                                            <span className="label" id="rating-label">
                                                Your rating
                                            </span>
                                            <div
                                                className="star-picker"
                                                role="radiogroup"
                                                aria-labelledby="rating-label"
                                            >
                                                {[1, 2, 3, 4, 5].map((value) => (
                                                    <button
                                                        type="button"
                                                        key={value}
                                                        className={`star-btn${value <= Number(rating) ? " on" : ""
                                                            }`}
                                                        onClick={() => setRating(value)}
                                                        role="radio"
                                                        aria-checked={value === Number(rating)}
                                                        aria-label={`${value} ${value === 1 ? "star" : "stars"
                                                            }`}
                                                    >
                                                        ★
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <textarea
                                            placeholder="Write your review..."
                                            aria-label="Your review"
                                            value={comment}
                                            onChange={(event) => setComment(event.target.value)}
                                            required
                                        />

                                        <div className="form-actions">
                                            <button
                                                type="submit"
                                                className="btn btn-primary"
                                                disabled={submittingReview}
                                            >
                                                {submittingReview ? "Submitting..." : "Submit review"}
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            )}
                        </section>
                    </div>

                    {/* Sticky sidebar */}
                    <aside className="card side-card">
                        {role === "STUDENT" ? (
                            enrolled ? (
                                <>
                                    <div className="enrolled-note">
                                        <Icon name="checkCircle" size={20} />
                                        You are enrolled in this course
                                    </div>

                                    {lessons.length > 0 && (
                                        <Link
                                            to={`/courses/${id}/lessons/${lessons[0].id}`}
                                            className="btn btn-primary btn-lg btn-block"
                                        >
                                            <Icon name="play" size={16} /> Start learning
                                        </Link>
                                    )}
                                </>
                            ) : (
                                <button
                                    type="button"
                                    className="btn btn-primary btn-lg btn-block"
                                    onClick={handleEnroll}
                                    disabled={enrolling}
                                >
                                    {enrolling ? "Enrolling..." : "Enroll now"}
                                </button>
                            )
                        ) : !token ? (
                            <Link to="/login" className="btn btn-primary btn-lg btn-block">
                                Log in to enroll
                            </Link>
                        ) : null}

                        <div className="side-row">
                            <span>Lessons</span>
                            <strong>{lessonsLoading ? "–" : lessons.length}</strong>
                        </div>

                        <div className="side-row">
                            <span>Rating</span>
                            <strong>
                                {averageRating ? `★ ${averageRating}` : "No reviews yet"}
                            </strong>
                        </div>

                        <div className="side-row">
                            <span>Status</span>
                            <strong>{course.active ? "Active" : "Inactive"}</strong>
                        </div>

                        <div className="divider" />

                        <div className="instructor-box">
                            <span className="avatar">{initial(course.instructorName)}</span>
                            <div>
                                <strong>{course.instructorName}</strong>
                                <span>{course.instructorEmail}</span>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    );
}

export default CourseDetails;
