package ocms.repository;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import ocms.entity.Course;
import ocms.entity.User;


public interface CourseRepository extends JpaRepository<Course, Long> {
    List<Course> findByInstructor(User instructor);
}
