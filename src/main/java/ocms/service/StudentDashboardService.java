package ocms.service;


import java.util.List;

import org.springframework.stereotype.Service;

import ocms.dto.StudentCourseDTO;
import ocms.dto.StudentDTO;
import ocms.dto.StudentDashboardDTO;
import ocms.entity.Enrollment;
import ocms.entity.User;
import ocms.exception.ResourceNotFoundException;
import ocms.repository.EnrollmentRepository;
import ocms.repository.UserRepository;

@Service 
public class StudentDashboardService {

    private final EnrollmentRepository enrollmentRepository;
    private final UserRepository userRepository;

    public StudentDashboardService(
        EnrollmentRepository enrollmentRepository,
        UserRepository userRepository
    ){
        this.enrollmentRepository =enrollmentRepository;
        this.userRepository = userRepository;
    }

    public StudentDashboardDTO getStudentDashboard(String studentEmail){

        User student = userRepository.findByEmail(studentEmail)
            .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
        
        List<Enrollment> enrollments = enrollmentRepository.findByStudent(student);

        StudentDTO studentDTO = new StudentDTO(student.getId(),student.getName() ,student.getEmail());

        List<StudentCourseDTO> courses = enrollments.stream()
            .map(enrollment -> new StudentCourseDTO(
                enrollment.getCourse().getId(),
                enrollment.getCourse().getTitle(),
                enrollment.getCourse().getInstructor().getName(),
                enrollment.getProgress(),
                enrollment.getCompleted()
            )).toList();

        int totalCourses = enrollments.size();

        int completedCourses = (int) enrollments.stream()
            .filter(Enrollment::getCompleted)
            .count();

        int inProgressCourses = totalCourses - completedCourses;

        return new StudentDashboardDTO(
            studentDTO,
            totalCourses, 
            completedCourses, 
            inProgressCourses, 
            courses
        );
    }

}
