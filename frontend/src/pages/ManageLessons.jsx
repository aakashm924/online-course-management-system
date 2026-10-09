import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import Icon from "../components/Icon";
import Loader from "../components/Loader";
import api from "../services/api";

function ManageLessons() {
    const { courseId } = useParams();

    const [lessons, setLessons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [lessonOrder, setLessonOrder] = useState("");
    const [creating, setCreating] = useState(false);
    const [editingLesson, setEditingLesson] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [editContent, setEditContent] = useState("");
    const [editOrder, setEditOrder] = useState("");
    const [updating, setUpdating] = useState(false);

    useEffect(() => {
        const fetchLessons = async () => {
            try {
                const response = await api.get(`/api/courses/${courseId}/lessons`);

                setLessons(response.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchLessons();
    }, [courseId]);

    const handleCreateLesson = async (event) => {
        event.preventDefault();

        try {
            setCreating(true);

            await api.post(`/api/courses/${courseId}/lessons`, {
                title,
                content,
                lessonOrder: Number(lessonOrder),
            });

            setTitle("");
            setContent("");
            setLessonOrder("");
            setShowCreateForm(false);

            const response = await api.get(`/api/courses/${courseId}/lessons`);

            setLessons(response.data);
        } catch (error) {
            console.error(error);
        } finally {
            setCreating(false);
        }
    };

    const handleUpdateLesson = async (event) => {
        event.preventDefault();

        try {
            setUpdating(true);

            await api.put(`/api/courses/${courseId}/lessons/${editingLesson.id}`, {
                title: editTitle,
                content: editContent,
                lessonOrder: Number(editOrder),
            });

            setEditingLesson(null);

            const response = await api.get(`/api/courses/${courseId}/lessons`);

            setLessons(response.data);
        } catch (error) {
            console.error(error);
        } finally {
            setUpdating(false);
        }
    };

    const handleDeleteLesson = async (lessonId) => {
        if (!window.confirm("Delete this lesson? This can't be undone.")) {
            return;
        }

        try {
            await api.delete(`/api/courses/${courseId}/lessons/${lessonId}`);

            const response = await api.get(`/api/courses/${courseId}/lessons`);

            setLessons(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    if (loading) {
        return (
            <main className="page">
                <div className="container">
                    <Loader text="Loading lessons..." />
                </div>
            </main>
        );
    }

    return (
        <main className="page">
            <div className="container">
                <Link to="/instructor" className="crumb">
                    <Icon name="arrowLeft" size={16} /> Back to dashboard
                </Link>

                <div className="page-header">
                    <div>
                        <h1>Manage lessons</h1>
                        <p>Course ID: {courseId}</p>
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
                                <Icon name="plus" size={18} /> Add lesson
                            </>
                        )}
                    </button>
                </div>

                {showCreateForm && (
                    <div className="card form-card">
                        <h3>Create new lesson</h3>

                        <form onSubmit={handleCreateLesson}>
                            <input
                                type="text"
                                placeholder="Lesson title"
                                aria-label="Lesson title"
                                value={title}
                                onChange={(event) => setTitle(event.target.value)}
                                required
                            />

                            <textarea
                                placeholder="Lesson content"
                                aria-label="Lesson content"
                                value={content}
                                onChange={(event) => setContent(event.target.value)}
                                required
                            />

                            <input
                                type="number"
                                placeholder="Lesson order (1, 2, 3...)"
                                aria-label="Lesson order"
                                value={lessonOrder}
                                onChange={(event) => setLessonOrder(event.target.value)}
                                min="1"
                                required
                            />

                            <div className="form-actions">
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    disabled={creating}
                                >
                                    {creating ? "Creating..." : "Create lesson"}
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                <section>
                    <div className="section-head">
                        <h2>Course lessons</h2>
                    </div>

                    {lessons.length === 0 ? (
                        <EmptyState
                            icon="play"
                            title="No lessons yet"
                            text="Add your first lesson to get this course started."
                        >
                            {!showCreateForm && (
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={() => setShowCreateForm(true)}
                                >
                                    Add lesson
                                </button>
                            )}
                        </EmptyState>
                    ) : (
                        <div className="list">
                            {lessons.map((lesson) => (
                                <div className="list-row" key={lesson.id}>
                                    {editingLesson?.id === lesson.id ? (
                                        <form
                                            className="inline-form"
                                            style={{ width: "100%" }}
                                            onSubmit={handleUpdateLesson}
                                        >
                                            <h3>Edit lesson</h3>

                                            <input
                                                type="text"
                                                aria-label="Lesson title"
                                                value={editTitle}
                                                onChange={(event) => setEditTitle(event.target.value)}
                                                required
                                            />

                                            <textarea
                                                aria-label="Lesson content"
                                                value={editContent}
                                                onChange={(event) => setEditContent(event.target.value)}
                                                required
                                            />

                                            <input
                                                type="number"
                                                aria-label="Lesson order"
                                                value={editOrder}
                                                onChange={(event) => setEditOrder(event.target.value)}
                                                min="1"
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
                                                    onClick={() => setEditingLesson(null)}
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        </form>
                                    ) : (
                                        <>
                                            <div className="list-lead">
                                                <span className="lesson-num">{lesson.lessonOrder}</span>
                                                <div className="list-main">
                                                    <h3>{lesson.title}</h3>
                                                    <p className="clamp-2">{lesson.content}</p>
                                                </div>
                                            </div>

                                            <div className="list-side">
                                                <button
                                                    type="button"
                                                    className="btn btn-outline btn-sm"
                                                    onClick={() => {
                                                        setEditingLesson(lesson);
                                                        setEditTitle(lesson.title);
                                                        setEditContent(lesson.content);
                                                        setEditOrder(lesson.lessonOrder);
                                                    }}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    type="button"
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() => handleDeleteLesson(lesson.id)}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}

export default ManageLessons;
