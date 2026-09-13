package ocms.service;

import org.springframework.stereotype.Service;

import ocms.repository.EnrollmentRepository;
import ocms.repository.UserRepository;
import ocms.repository.CourseRepository;
import ocms.entity.Enrollment;
import ocms.entity.User;
import ocms.entity.Course;
import java.util.List;

@Service
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final UserRepository userRepository;
    private final CourseRepository courseRepository;

    public EnrollmentService(
            EnrollmentRepository enrollmentRepository,
            UserRepository userRepository,
            CourseRepository courseRepository
    ) {
        this.enrollmentRepository = enrollmentRepository;
        this.userRepository = userRepository;
        this.courseRepository = courseRepository;
    }

    public Enrollment enrollStudent(
            Long courseId,
            String studentEmail
    ) {

        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        boolean alreadyEnrolled = enrollmentRepository
                .existsByStudentAndCourse(student, course);

        if (alreadyEnrolled) {
            throw new RuntimeException("Student already enrolled in this course");
        }

        Enrollment enrollment = new Enrollment();

        enrollment.setStudent(student);
        enrollment.setCourse(course);

        return enrollmentRepository.save(enrollment);
    }
    public List<Enrollment> getStudentEnrollments(String studentEmail) {

        User student = userRepository.findByEmail(studentEmail)
            .orElseThrow(() -> new RuntimeException("Student not found"));

        return enrollmentRepository.findByStudent(student);
    }

    public Enrollment updateProgress(
        Long enrollmentId,
        String studentEmail,
        Integer progress
    ){
        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new RuntimeException("Studnet not found "));

        Enrollment enrollment = enrollmentRepository
                .findByIdAndStudent(enrollmentId , student)
                .orElseThrow(() -> new RuntimeException("Enrollment not found "));
        
        if(progress < 0 || progress > 100){
                throw new RuntimeException("progress must be between 0 to 100");
        }
        enrollment.setProgress(progress);

        if(progress == 100){
                enrollment.setCompleted(true);
        }
        else{
                enrollment.setCompleted(false);
        }

        return enrollmentRepository.save(enrollment);
    }

}