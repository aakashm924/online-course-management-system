package ocms.controller;

import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import ocms.entity.Lesson;
import ocms.service.LessonService;
import ocms.dto.LessonResponseDTO;

@RestController
@RequestMapping("/api/courses")
public class LessonController {

    private final LessonService lessonService;

    public LessonController(LessonService lessonService) {
        this.lessonService = lessonService;
    }

    @PostMapping("/{courseId}/lessons")
    public LessonResponseDTO createLesson(
            @PathVariable Long courseId,
            @RequestBody Lesson lesson,
            Authentication authentication
    ) {

        String instructorEmail = authentication.getName();

        return lessonService.createLesson(
                courseId,
                lesson.getTitle(),
                lesson.getContent(),
                lesson.getLessonOrder(),
                instructorEmail
        );
    }

    @GetMapping("/{courseId}/lessons")
    public List<LessonResponseDTO> getCourseLessons(@PathVariable Long courseId) {

        return lessonService.getCourseLessons(courseId);
    }
    
    @PutMapping("/{courseId}/lessons/{lessonId}")
    public LessonResponseDTO updateLesson(
        @PathVariable Long courseId,
        @PathVariable Long lessonId,
        @RequestBody Lesson lesson,
        Authentication authentication
    ){
        String instructorEmail = authentication.getName();

        return lessonService.updateLesson(
            lessonId,
            lesson.getTitle(),
            lesson.getContent(),
            lesson.getLessonOrder(),
            instructorEmail
        );
    }

    @DeleteMapping("/{courseId}/lessons/{lessonId}")
    public void deleteLesson(
        @PathVariable Long courseId,
        @PathVariable Long lessonId,
        Authentication authentication
    ){
        String instructorEmail = authentication.getName();

        lessonService.deleteLesson(lessonId,instructorEmail);
    }
}
