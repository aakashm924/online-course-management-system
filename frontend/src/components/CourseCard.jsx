import { Link } from "react-router-dom";

const tints = ["#7c6cff", "#f0567a", "#1fb6a6", "#f59e0b"];
const glyphs = ["📚", "💻", "🎨", "🚀"];

function CourseCard({ id, title, instructor, rating }) {
  const index = Number(id) % tints.length || 0;

  return (
    <article className="course-card" style={{ "--tint": tints[index] }}>
      <div className="course-thumb" aria-hidden="true">
        {glyphs[index]}
      </div>

      <div className="course-body">
        <h3 className="course-title clamp-2">{title}</h3>
        <p className="course-by">By {instructor}</p>

        <div className="course-foot">
          <span className="rating">
            <span className="rating-star">★</span> {rating}
          </span>

          <Link to={`/courses/${id}`} className="btn btn-primary btn-sm">
            View course
          </Link>
        </div>
      </div>
    </article>
  );
}

export default CourseCard;
