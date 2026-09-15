package ocms.service;

import java.util.List;

import org.springframework.stereotype.Service;

import ocms.dto.InstructorCourseDTO;
import ocms.dto.InstructorDashboardDTO;
import ocms.entity.Course;
import ocms.entity.User;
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
            .orElseThrow(() -> new RuntimeException("Instructor not found"));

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

}
