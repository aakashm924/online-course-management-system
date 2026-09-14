package ocms.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

import ocms.entity.Course;
import ocms.entity.Lesson;

public interface LessonRepository extends JpaRepository< Lesson , Long>{
    List<Lesson> findByCourseOrderByLessonOrderAsc(Course course);

    long countByCourse(Course course);
}
