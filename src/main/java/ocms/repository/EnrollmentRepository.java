package ocms.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import ocms.entity.Enrollment;
import ocms.entity.User;
import ocms.entity.Course;
import java.util.List;
import java.util.Optional;

public interface  EnrollmentRepository extends JpaRepository<Enrollment,Long>{
    boolean existsByStudentAndCourse(User student , Course course);
    List<Enrollment> findByStudent(User student);

    Optional<Enrollment> findByStudentAndCourse(User student , Course course);
    Optional<Enrollment> findByIdAndStudent(Long id , User student);
}
