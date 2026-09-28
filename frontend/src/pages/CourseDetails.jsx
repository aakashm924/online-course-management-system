import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";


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

            setReviews((currentReviews) => [
                ...currentReviews,
                response.data,
            ]);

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
        return <h2>Loading course...</h2>;
    }

    if (!course) {
        return <h2>{courseError || "Course not found."}</h2>;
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

            <section className="dashboard-section">
                <h2>Student Reviews</h2>

                {reviewsLoading ? (
                    <p>Loading reviews...</p>
                ) : reviews.length === 0 ? (
                    <p>No reviews yet.</p>
                ) : (
                    reviews.map((review) => (
                        <div className="dashboard-course" key={review.id}>
                            <div>
                                <h3>{"⭐".repeat(review.rating)}</h3>
                                <p>{review.comment}</p>
                                <small>
                                    {new Date(review.createdAt).toLocaleDateString()}
                                </small>
                            </div>
                        </div>
                    ))
                )}

                {sessionStorage.getItem("role") === "STUDENT" && (
                    <form onSubmit={handleReviewSubmit}>
                        <h3>Write a Review</h3>

                        <select
                            value={rating}
                            onChange={(event) => setRating(event.target.value)}
                        >
                            <option value="5">5 Stars</option>
                            <option value="4">4 Stars</option>
                            <option value="3">3 Stars</option>
                            <option value="2">2 Stars</option>
                            <option value="1">1 Star</option>
                        </select>

                        <textarea
                            placeholder="Write your review..."
                            value={comment}
                            onChange={(event) => setComment(event.target.value)}
                            required
                        />

                        <button type="submit" disabled={submittingReview}>
                            {submittingReview ? "Submitting..." : "Submit Review"}
                        </button>
                    </form>
                )}
            </section>
        </main>
    );
}

export default CourseDetails;