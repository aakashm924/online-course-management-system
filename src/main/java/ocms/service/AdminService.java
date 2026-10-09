package ocms.service;

import java.util.List;

import org.springframework.stereotype.Service;

import ocms.dto.AdminCourseInfoDTO;
import ocms.dto.AdminUserInfoDTO;
import ocms.dto.CourseResponse;
import ocms.dto.EnrolledStudentDTO;
import ocms.dto.StudentCourseInfoDTO;
import ocms.entity.Course;
import ocms.entity.Enrollment;
import ocms.entity.User;
import ocms.exception.ResourceNotFoundException;
import ocms.repository.CourseRepository;
import ocms.repository.EnrollmentRepository;
import ocms.repository.UserRepository;


@Service 
public class AdminService {
    private final UserRepository userRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final CourseRepository courseRepository;

    public AdminService(
        UserRepository userRepository,
        EnrollmentRepository enrollmentRepository,
        CourseRepository courseRepository 
    ){
        this.userRepository = userRepository;
        this.enrollmentRepository = enrollmentRepository;
        this.courseRepository = courseRepository;
    }
        
    public List<AdminUserInfoDTO> getAllUsers() {
        List<User> users = userRepository.findAll();
        List<AdminUserInfoDTO> usersInfo = users.stream()
            .map(user -> new AdminUserInfoDTO(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole(),
                user.getActive()
            )).toList();

        return usersInfo;
    }

    public List<CourseResponse> getAllCourses() {
    List<Course> courses = courseRepository.findAll();

    return courses.stream()
        .map(course -> {
            CourseResponse response = new CourseResponse();

            response.setId(course.getId());
            response.setTitle(course.getTitle());
            response.setDescription(course.getDescription());
            response.setInstructorName(course.getInstructor().getName());
            response.setInstructorEmail(course.getInstructor().getEmail());
            response.setActive(course.getActive());
            response.setCreatedAt(course.getCreatedAt());

            return response;
        })
        .toList();
    }

    public StudentCourseInfoDTO getStudentCourseInfo(Long studentId){
        User student = userRepository.findById(studentId)
            .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        List<Enrollment> enrollments = enrollmentRepository.findByStudent(student);

         List<AdminCourseInfoDTO> courses = enrollments.stream()
            .map(enrollment -> new AdminCourseInfoDTO(
                    enrollment.getCourse().getId(),
                    enrollment.getCourse().getTitle(),
                    enrollment.getProgress(),
                    enrollment.getCompleted()
            ))
            .toList();

        return new StudentCourseInfoDTO(
            student.getId(),
            student.getName(),
            student.getEmail(),
            courses
            );
    }
    public List<EnrolledStudentDTO> getCourseStudents(Long courseId) {

    Course course = courseRepository.findById(courseId)
            .orElseThrow(() -> new ResourceNotFoundException("Course not found"));

    List<Enrollment> enrollments =
            enrollmentRepository.findByCourse(course);

    return enrollments.stream()
            .map(enrollment -> new EnrolledStudentDTO(
                    enrollment.getStudent().getId(),
                    enrollment.getStudent().getName(),
                    enrollment.getStudent().getEmail(),
                    enrollment.getProgress(),
                    enrollment.getCompleted()
            ))
            .toList();
    }
    public AdminUserInfoDTO updateUserStatus(Long userId , Boolean active){
        
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException(
                "User not found "
            ));
        user.setActive(active);
        User updatedUser = userRepository.save(user);
        return new AdminUserInfoDTO(
            updatedUser.getId(),
            updatedUser.getName(),
            updatedUser.getEmail(),
            updatedUser.getRole(),
            updatedUser.getActive()
        );
    }
}
