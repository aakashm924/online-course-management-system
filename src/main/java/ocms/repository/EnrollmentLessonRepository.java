package ocms.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import ocms.entity.Enrollment;
import ocms.entity.EnrollmentLesson;
import ocms.entity.Lesson;

public interface EnrollmentLessonRepository
        extends JpaRepository<EnrollmentLesson, Long> {

    Optional<EnrollmentLesson> findByEnrollmentAndLesson(
            Enrollment enrollment,
            Lesson lesson
    );

    List<EnrollmentLesson> findByEnrollment(
            Enrollment enrollment
    );

    long countByEnrollmentAndCompleted(
            Enrollment enrollment,
            Boolean completed
    );
}