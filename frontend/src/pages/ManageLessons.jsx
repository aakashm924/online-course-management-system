import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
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
                const response = await api.get(
                    `/api/courses/${courseId}/lessons`
                );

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

            const response = await api.get(
                `/api/courses/${courseId}/lessons`
            );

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

            await api.put(
                `/api/courses/${courseId}/lessons/${editingLesson.id}`,
                {
                    title: editTitle,
                    content: editContent,
                    lessonOrder: Number(editOrder),
                }
            );

            setEditingLesson(null);

            const response = await api.get(
                `/api/courses/${courseId}/lessons`
            );

            setLessons(response.data);
        } catch (error) {
            console.error(error);
        } finally {
            setUpdating(false);
        }
    };

    const handleDeleteLesson = async (lessonId) => {
        try {
            await api.delete(`/api/courses/${courseId}/lessons/${lessonId}`);

            const response = await api.get(
                `/api/courses/${courseId}/lessons`
            );

            setLessons(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    if (loading) {
        return <h2>Loading lessons...</h2>;
    }

    return (
        <main className="dashboard-page">
            <div className="dashboard-header">
                <div>
                    <p>LESSON MANAGEMENT</p>
                    <h1>Manage Lessons</h1>
                    <span>Course ID: {courseId}</span>
                </div>
            </div>
            <button onClick={() => setShowCreateForm(!showCreateForm)}>
                {showCreateForm ? "Cancel" : "+ Add Lesson"}
            </button>

            {showCreateForm && (
                <form onSubmit={handleCreateLesson}>
                    <h3>Create New Lesson</h3>

                    <input
                        type="text"
                        placeholder="Lesson title"
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                        required
                    />

                    <textarea
                        placeholder="Lesson content"
                        value={content}
                        onChange={(event) => setContent(event.target.value)}
                        required
                    />

                    <input
                        type="number"
                        placeholder="Lesson order"
                        value={lessonOrder}
                        onChange={(event) => setLessonOrder(event.target.value)}
                        min="1"
                        required
                    />

                    <button type="submit" disabled={creating}>
                        {creating ? "Creating..." : "Create Lesson"}
                    </button>
                </form>
            )}
            <section className="dashboard-section">
                <h2>Course Lessons</h2>

                {lessons.length === 0 ? (
                    <p>No lessons available.</p>
                ) : (
                    lessons.map((lesson) => (
                        <div className="dashboard-course" key={lesson.id}>

                            {editingLesson?.id === lesson.id ? (
                                <form onSubmit={handleUpdateLesson}>
                                    <h3>Edit Lesson</h3>

                                    <input
                                        type="text"
                                        value={editTitle}
                                        onChange={(event) => setEditTitle(event.target.value)}
                                        required
                                    />

                                    <textarea
                                        value={editContent}
                                        onChange={(event) => setEditContent(event.target.value)}
                                        required
                                    />

                                    <input
                                        type="number"
                                        value={editOrder}
                                        onChange={(event) => setEditOrder(event.target.value)}
                                        min="1"
                                        required
                                    />

                                    <button type="submit" disabled={updating}>
                                        {updating ? "Updating..." : "Save Changes"}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setEditingLesson(null)}
                                    >
                                        Cancel
                                    </button>
                                </form>
                            ) : (
                                <div>
                                    <h3>
                                        {lesson.lessonOrder}. {lesson.title}
                                    </h3>

                                    <p>{lesson.content}</p>

                                    <button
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
                                        onClick={() => handleDeleteLesson(lesson.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            )}

                        </div>
                    ))
                )}

            </section>
        </main>
    );
}

export default ManageLessons;