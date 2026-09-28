import { useEffect, useState } from "react";
import CourseCard from "../components/CourseCard";
import api from "../services/api";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await api.get(
          `/api/courses?active=true&search=${search}`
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
    <main className="courses-page">
      <div className="courses-page-header">
        <p>LEARN SOMETHING NEW</p>
        <h1>Explore Courses</h1>
        <span>Find courses that match your goals and interests.</span>
      </div>

      <div className="course-search">
        <input
          type="text"
          placeholder="🔍 Search courses..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="courses-grid">
        {loading ? (
          <h2>Loading courses...</h2>
        ) : (
          courses.map((course) => (
            <CourseCard
              key={course.id}
              id={course.id}
              title={course.title}
              instructor={course.instructorName}
              rating="4.8"
            />
          ))
        )}
      </div>
    </main>
  );
}

export default Courses;