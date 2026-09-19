package ocms.controller;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import ocms.dto.CoursePageResponse;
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
    public CoursePageResponse getAllCourses(
        @RequestParam(required = false) String search,
        @RequestParam(required = false) Boolean active,
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "5") int size
    ){
        Pageable pageable = PageRequest.of(page , size);
        return courseService.getAllCourses(search ,active, pageable);
    }
    @GetMapping("/{id}")
    public CourseResponse getCourseById(
        @PathVariable Long id ) {
        return courseService.getCourseById(id);
    }
}