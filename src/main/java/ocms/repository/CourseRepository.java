package ocms.repository;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import ocms.entity.Course;
import ocms.entity.User;


public interface CourseRepository extends JpaRepository<Course, Long> {
    List<Course> findByInstructor(User instructor);

    Page<Course> findByTitleContainingIgnoreCase(
        String title,
        Pageable pageable
    );

    Page<Course> findByActive(
        Boolean active,
        Pageable pageable
    );

    Page<Course> findByTitleContainingIgnoreCaseAndActive(
        String title,
        Boolean active,
        Pageable pageable
    );
}
