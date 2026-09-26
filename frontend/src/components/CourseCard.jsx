import { Link } from "react-router-dom";

function CourseCard({ id, title, instructor, rating }) {
  return (
    <div className="course-card">
      <div className="course-image">📚</div>

      <div className="course-content">
        <h3>{title}</h3>
        <p className="course-instructor">{instructor}</p>

        <div className="course-bottom">
          <span>⭐ {rating}</span>

          <Link to={`/courses/${id}`} className="course-button">
            View Course
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CourseCard;