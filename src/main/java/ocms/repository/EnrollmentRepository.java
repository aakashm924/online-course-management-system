package ocms.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import ocms.entity.Course;
import ocms.entity.Enrollment;
import ocms.entity.User;

public interface  EnrollmentRepository extends JpaRepository<Enrollment,Long>{
    boolean existsByStudentAndCourse(User student , Course course);
    List<Enrollment> findByStudent(User student);
    List<Enrollment> findByCourse(Course course);

    Optional<Enrollment> findByStudentAndCourse(User student , Course course);
    Optional<Enrollment> findByIdAndStudent(Long id , User student);

    Long countByCourse(Course course);
}
