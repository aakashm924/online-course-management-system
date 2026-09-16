package ocms.controller;

import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import ocms.dto.EnrolledStudentDTO;
import ocms.dto.InstructorDashboardDTO;
import ocms.service.InstructorDashboardService;

@RestController 
@RequestMapping("/api/instructor")
public class InstructorDashboardController{

    private final InstructorDashboardService instructorDashboardService;

    public InstructorDashboardController(
        InstructorDashboardService instructorDashboardService
    ){
        this.instructorDashboardService = instructorDashboardService;
    }
    @GetMapping("/dashboard")
    public InstructorDashboardDTO getDahboard(
        Authentication authentication
    ){
        String instructorEmail = authentication.getName();

        return instructorDashboardService.getInstructorDashboard(instructorEmail);
    }

    @GetMapping("/courses/{courseId}/students")
    public List<EnrolledStudentDTO> getEnrolledStudents(
        @PathVariable Long courseId,
        Authentication authentication
    ){
        String instructorEmail = authentication.getName();

        return instructorDashboardService.getEnrolledStudent(courseId, instructorEmail);
    }
}