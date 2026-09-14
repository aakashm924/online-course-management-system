package ocms.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

import ocms.entity.LessonProgress;
import ocms.entity.Lesson;
import ocms.entity.Course;
import ocms.entity.User;

public interface LessonProgressRepository extends JpaRepository< LessonProgress , Long>{
    Optional<LessonProgress> findByStudentAndLesson(
        User student ,
        Lesson lesson
    );

    long countByStudentAndLesson_CourseAndCompletedTrue(
        User student,
        Course course
    );

}
