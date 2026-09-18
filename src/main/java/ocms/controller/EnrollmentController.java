package ocms.controller;

import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import ocms.entity.Enrollment;
import ocms.service.EnrollmentService;
import ocms.dto.EnrollmentResponse;

@RestController
@RequestMapping("/api/student/enrollments")
public class EnrollmentController {

    private final EnrollmentService enrollmentService;

    public EnrollmentController(EnrollmentService enrollmentService) {
        this.enrollmentService = enrollmentService;
    }

    @PostMapping("/{courseId}")
    public EnrollmentResponse enrollCourse(
            @PathVariable Long courseId,
            Authentication authentication
    ) {

        String studentEmail = authentication.getName();

        return enrollmentService.enrollStudent(
                courseId,
                studentEmail
        );
    }

    @GetMapping
    public List<EnrollmentResponse> getMyEnrollments(Authentication authentication) {

        String studentEmail = authentication.getName();

        return enrollmentService.getStudentEnrollments(studentEmail);
    }

    @PutMapping("/{enrollmentId}/progress")
    public EnrollmentResponse updateProgress(
        @PathVariable Long enrollmentId,
        @RequestParam Integer progress,
        Authentication authentication
    ){
        String studentEmail = authentication.getName();

        return enrollmentService.updateProgress(
            enrollmentId,
            studentEmail,
            progress
        );
    }
}