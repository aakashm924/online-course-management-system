function CourseCard({ title, instructor, rating }) {
  return (
    <div className="course-card">
      <div className="course-image">📚</div>

      <div className="course-content">
        <h3>{title}</h3>
        <p className="course-instructor">{instructor}</p>

        <div className="course-bottom">
          <span>⭐ {rating}</span>
          <button>View Course</button>
        </div>
      </div>
    </div>
  );
}

export default CourseCard;