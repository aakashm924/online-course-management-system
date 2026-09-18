package ocms.service;

import java.util.List;

import org.springframework.stereotype.Service;

import ocms.entity.Course;
import ocms.entity.Enrollment;
import ocms.entity.User;
import ocms.exception.BadRequestException;
import ocms.exception.ResourceNotFoundException;
import ocms.repository.CourseRepository;
import ocms.repository.EnrollmentRepository;
import ocms.repository.UserRepository;
import ocms.dto.EnrollmentResponse;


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

    public EnrollmentResponse enrollStudent(
            Long courseId,
            String studentEmail
    ) {

        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found"));

        boolean alreadyEnrolled = enrollmentRepository
                .existsByStudentAndCourse(student, course);

        if (alreadyEnrolled) {
            throw new BadRequestException("Student already enrolled in this course");
        }

        Enrollment enrollment = new Enrollment();

        enrollment.setStudent(student);
        enrollment.setCourse(course);
        enrollment.setProgress(0);
        enrollment.setCompleted(false);

        Enrollment savedEnrollment = enrollmentRepository.save(enrollment);

        return new EnrollmentResponse(
                savedEnrollment.getId(),
                savedEnrollment.getCourse().getId(),
                savedEnrollment.getCourse().getTitle(),
                savedEnrollment.getProgress(),
                savedEnrollment.getCompleted()
        );
    }
    public List<EnrollmentResponse> getStudentEnrollments(String studentEmail) {

        User student = userRepository.findByEmail(studentEmail)
            .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        return enrollmentRepository.findByStudent(student)
                .stream()
                .map(enrollment -> new EnrollmentResponse(
                        enrollment.getId(),
                        enrollment.getCourse().getId(),
                        enrollment.getCourse().getTitle(),
                        enrollment.getProgress(),
                        enrollment.getCompleted()
                ))
                .toList();
    }

    public EnrollmentResponse updateProgress(
        Long enrollmentId,
        String studentEmail,
        Integer progress
    ){
        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        Enrollment enrollment = enrollmentRepository
                .findByIdAndStudent(enrollmentId , student)
                .orElseThrow(() -> new ResourceNotFoundException("Enrollment not found"));
        
        if(progress < 0 || progress > 100){
                throw new BadRequestException("progress must be between 0 to 100");
        }
        enrollment.setProgress(progress);

        if(progress == 100){
                enrollment.setCompleted(true);
        }
        else{
                enrollment.setCompleted(false);
        }

        Enrollment savedEnrollment = enrollmentRepository.save(enrollment);

        return new EnrollmentResponse(
                savedEnrollment.getId(),
                savedEnrollment.getCourse().getId(),
                savedEnrollment.getCourse().getTitle(),
                savedEnrollment.getProgress(),
                savedEnrollment.getCompleted()
        );
    }

}