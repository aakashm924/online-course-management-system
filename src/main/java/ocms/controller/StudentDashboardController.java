package ocms.controller;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import ocms.dto.StudentDashboardDTO;
import ocms.service.StudentDashboardService;

@RestController 
@RequestMapping("/api/student")
public class StudentDashboardController {
    private final StudentDashboardService studentDashboardService;

    public StudentDashboardController( StudentDashboardService studentDashboardService){
        this.studentDashboardService = studentDashboardService;
    }

    @GetMapping("/dashboard")
    public StudentDashboardDTO getDashboard(
        Authentication authentication
    ){
        String studentEmail = authentication.getName();

        return studentDashboardService.getStudentDashboard(studentEmail);
    }
}
