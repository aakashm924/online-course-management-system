package ocms.controller;

import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import ocms.dto.CourseResponse;
import ocms.dto.CreateCourseRequest;
import ocms.service.CourseService;


@RestController
@RequestMapping("/api/instructor/courses")
public class CourseController {

    private final CourseService courseService;

    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    @PostMapping
    public CourseResponse createCourse(
            @RequestBody CreateCourseRequest request,
            Authentication authentication
    ) {

        String instructorEmail = authentication.getName();

        return courseService.createCourse(
                request,
                instructorEmail
        );
    }

    @GetMapping 
    public List<CourseResponse> getInstructorCourses(
        Authentication authentication
    ){
        String instructorEmail = authentication.getName();

        return courseService.getInstructorCourses(instructorEmail);
    }
}