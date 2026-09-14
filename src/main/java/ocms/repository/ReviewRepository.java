package ocms.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import ocms.entity.Course;
import ocms.entity.Review;
import ocms.entity.User;


public interface ReviewRepository extends JpaRepository< Review , Long>{
    List<Review> findByCourse(Course course);

    Optional<Review> findByStudentAndCourse(
        User student,
        Course course
    );
}
