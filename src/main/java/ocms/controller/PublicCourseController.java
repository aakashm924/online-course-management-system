package ocms.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import ocms.dto.CourseResponse;
import ocms.service.CourseService;

@RestController
@RequestMapping("/api/courses")
public class PublicCourseController {

    private final CourseService courseService;

    public PublicCourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    @GetMapping
    public List<CourseResponse> getAllCourses() {
        return courseService.getAllCourses();
    }
    @GetMapping("/{id}")
    public CourseResponse getCourseById(
        @PathVariable Long id ) {
        return courseService.getCourseById(id);
    }
}