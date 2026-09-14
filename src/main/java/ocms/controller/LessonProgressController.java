package ocms.controller;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import ocms.entity.LessonProgress;
import ocms.service.LessonProgressService;


@RestController
@RequestMapping("/api/lessons")

public class LessonProgressController {
    private final LessonProgressService lessonProgressService;

    public LessonProgressController(LessonProgressService lessonProgressService) {
        this.lessonProgressService = lessonProgressService;
    }

    @PostMapping("/{lessonId}/complete")
    public LessonProgress markLessonCompleted(
            @PathVariable Long lessonId,
            Authentication authentication
    ) {

        String studentEmail = authentication.getName();

        return lessonProgressService.markLessonCompleted(
                lessonId,
                studentEmail
        );
    }
}
