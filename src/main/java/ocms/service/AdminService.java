package ocms.service;

import java.util.List;

import org.springframework.stereotype.Service;

import ocms.dto.AdminUserInfoDTO;
import ocms.entity.User;
import ocms.repository.UserRepository;
import ocms.dto.AdminCourseInfoDTO;
import ocms.dto.StudentCourseInfoDTO;
import ocms.entity.Enrollment;
import ocms.repository.EnrollmentRepository;


@Service 
public class AdminService {
    private final UserRepository userRepository;
    private final EnrollmentRepository enrollmentRepository;

    public AdminService(
        UserRepository userRepository,
        EnrollmentRepository enrollmentRepository  
    ){
        this.userRepository = userRepository;
        this.enrollmentRepository = enrollmentRepository;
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
    public StudentCourseInfoDTO gStudentCourseInfo(String studentEmail){
        User student = userRepository.findByEmail(studentEmail)
            .orElseThrow(() -> new RuntimeException("Student not found"));

        List<Enrollment> enrollments = enrollmentRepository.findByStudent(student);

        List<AdminCourseInfoDTO> courses = enrollments.stream()
            .map(enrollment -> new AdminCourseInfoDTO(
                enrollment.getCourse().getId(),
                enrollment.getCourse().getTitle(),
                enrollment.getProgress(),
                enrollment.getCompleted()
            )).toList();

            return new StudentCourseInfoDTO(
                student.getId();
                student.getName();
                student.getEmail();
                courses
            );
    }
}
