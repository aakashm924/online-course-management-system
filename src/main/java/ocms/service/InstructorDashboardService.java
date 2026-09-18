package ocms.service;

import java.util.List;

import org.springframework.stereotype.Service;

import ocms.dto.EnrolledStudentDTO;
import ocms.dto.InstructorCourseDTO;
import ocms.dto.InstructorDashboardDTO;
import ocms.entity.Course;
import ocms.entity.User;
import ocms.exception.ResourceNotFoundException;
import ocms.exception.UnauthorizedException;
import ocms.repository.CourseRepository;
import ocms.repository.EnrollmentRepository;
import ocms.repository.UserRepository;


@Service 
public class InstructorDashboardService {
    private final CourseRepository courseRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final UserRepository userRepository;

    public InstructorDashboardService(
        CourseRepository courseRepository,
        EnrollmentRepository enrollmentRepository,
        UserRepository userRepository
    ){
        this.courseRepository = courseRepository;
        this.enrollmentRepository = enrollmentRepository;
        this.userRepository = userRepository;
    }
    public InstructorDashboardDTO getInstructorDashboard(String instructorEmail) {

        User instructor = userRepository.findByEmail(instructorEmail)
            .orElseThrow(() -> new ResourceNotFoundException("Instructor not found"));

        List<Course> courses = courseRepository.findByInstructor(instructor);

         List<InstructorCourseDTO> courseDTOs = courses.stream()
            .map(course -> new InstructorCourseDTO(
                    course.getId(),
                    course.getTitle(),
                    course.getDescription(),
                    course.getActive(),
                    enrollmentRepository.countByCourse(course).intValue()
            ))
            .toList();

        int totalCourses = courses.size();

        int totalStudents = courseDTOs.stream()
            .mapToInt(InstructorCourseDTO::getTotalStudents)
            .sum();

        return new InstructorDashboardDTO(
            totalCourses,
            totalStudents,
            courseDTOs
        );

    }
    public List<EnrolledStudentDTO> getEnrolledStudent(
        Long courseId,
        String instructorEmail
    ){
        User instructor = userRepository.findByEmail(instructorEmail)
            .orElseThrow(() -> new ResourceNotFoundException("Instructor not found"));

        Course course = courseRepository.findById(courseId)
            .orElseThrow(() -> new ResourceNotFoundException("Course not found"));

        if(!course.getInstructor().getId().equals(instructor.getId())){
                throw new UnauthorizedException(
                        "You are not authorized to view students of this course"
                );
        }

        return enrollmentRepository.findByCourse(course)
            .stream()
            .map(enrollment -> new EnrolledStudentDTO(
                    enrollment.getStudent().getId(),
                    enrollment.getStudent().getName(),
                    enrollment.getStudent().getEmail(),
                    enrollment.getProgress(),
                    enrollment.getCompleted()
            ))
            .toList();
    }

}
