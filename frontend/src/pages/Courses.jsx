import { useEffect, useState } from "react";
import CourseCard from "../components/CourseCard";
import EmptyState from "../components/EmptyState";
import Icon from "../components/Icon";
import api from "../services/api";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await api.get(
          `/api/courses?active=true&search=${encodeURIComponent(search)}`
        );

        setCourses(response.data.courses);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [search]);

  return (
    <main className="page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Explore courses</h1>
            <p>Find courses that match your goals and interests.</p>
          </div>
        </div>

        <div className="search">
          <Icon name="search" size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Search courses..."
            aria-label="Search courses"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        {loading ? (
          <div className="course-grid">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="skeleton skeleton-card" />
            ))}
          </div>
        ) : courses.length === 0 ? (
          <EmptyState
            icon="search"
            title={search ? "No courses found" : "No courses yet"}
            text={
              search
                ? `Nothing matches “${search}”. Try a different keyword.`
                : "Check back soon, new courses will appear here."
            }
          >
            {search && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setSearch("")}
              >
                Clear search
              </button>
            )}
          </EmptyState>
        ) : (
          <>
            <p className="results-meta">
              {courses.length} {courses.length === 1 ? "course" : "courses"}
              {search ? ` for “${search}”` : ""}
            </p>

            <div className="course-grid">
              {courses.map((course) => (
                <CourseCard
                  key={course.id}
                  id={course.id}
                  title={course.title}
                  instructor={course.instructorName}
                  rating="4.8"
                />
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}

export default Courses;
