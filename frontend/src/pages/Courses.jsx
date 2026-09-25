import CourseCard from "../components/CourseCard";

function Courses() {
  return (
    <main className="courses-page">
      <div className="courses-page-header">
        <p>LEARN SOMETHING NEW</p>
        <h1>Explore Courses</h1>
        <span>Find courses that match your goals and interests.</span>
      </div>

      <div className="courses-grid">
        <CourseCard
          title="Java Programming"
          instructor="Aakash"
          rating="4.8"
        />

        <CourseCard
          title="Spring Boot Development"
          instructor="Expert Instructor"
          rating="4.9"
        />

        <CourseCard
          title="React for Beginners"
          instructor="Expert Instructor"
          rating="4.7"
        />

        <CourseCard
          title="Data Structures & Algorithms"
          instructor="Expert Instructor"
          rating="4.9"
        />

        <CourseCard
          title="Database Management"
          instructor="Expert Instructor"
          rating="4.6"
        />

        <CourseCard
          title="Full Stack Development"
          instructor="Expert Instructor"
          rating="4.8"
        />
      </div>
    </main>
  );
}

export default Courses;