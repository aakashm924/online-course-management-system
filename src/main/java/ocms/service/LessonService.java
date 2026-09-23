package ocms.service;

import java.util.List;

import org.springframework.stereotype.Service;

import ocms.entity.Course;
import ocms.entity.Lesson;
import ocms.entity.User;
import ocms.exception.ResourceNotFoundException;
import ocms.exception.UnauthorizedException;
import ocms.repository.CourseRepository;
import ocms.repository.LessonRepository;
import ocms.dto.LessonResponseDTO;


@Service
public class LessonService {
    private final LessonRepository lessonRepository;
    private final CourseRepository courseRepository;

    public LessonService(
        LessonRepository lessonRepository,
        CourseRepository courseRepository
    ){
        this.courseRepository = courseRepository;
        this.lessonRepository = lessonRepository;
    }

    public LessonResponseDTO createLesson(
        Long courseId,
        String title,
        String content,
        Integer lessonOrder,
        String instructorEmail
    ){
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found "));

        User instructor = course.getInstructor();
        
        if(!instructor.getEmail().equals(instructorEmail)){
            throw new UnauthorizedException("You are not authorized to add lessons to this course");
        }

        Lesson lesson = new Lesson();

        lesson.setTitle(title);
        lesson.setContent(content);
        lesson.setLessonOrder(lessonOrder);
        lesson.setCourse(course);
        
        Lesson savedLesson = lessonRepository.save(lesson);

        return new LessonResponseDTO(
            savedLesson.getId(),
            savedLesson.getTitle(),
            savedLesson.getContent(),
            savedLesson.getLessonOrder(),
            savedLesson.getCourse().getId()
        );
    }
    public List<LessonResponseDTO> getCourseLessons(Long courseId) {

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found "));


        List<Lesson> lessons =
        lessonRepository.findByCourseOrderByLessonOrderAsc(course);

        return lessons.stream()
            .map(lesson -> new LessonResponseDTO(
                lesson.getId(),
                lesson.getTitle(),
                lesson.getContent(),
                lesson.getLessonOrder(),
                lesson.getCourse().getId()
            ))
                .toList();
    }
    public LessonResponseDTO updateLesson(
        Long lessonId,
        String title,
        String content,
        Integer lessonOrder,
        String instructorEmail
    ){
        Lesson lesson = lessonRepository.findById(lessonId)
            .orElseThrow(() -> new ResourceNotFoundException("Lesson not found"));

        Course course = lesson.getCourse();

        if(!course.getInstructor().getEmail().equals(instructorEmail)){
            throw new UnauthorizedException(
                "You are not authorized to update this lesson"
            );
        }
        lesson.setTitle(title);
        lesson.setContent(content);
        lesson.setLessonOrder(lessonOrder);

        Lesson updatedLesson = lessonRepository.save(lesson);

        return new LessonResponseDTO(
            updatedLesson.getId(),
            updatedLesson.getTitle(),
            updatedLesson.getContent(),
            updatedLesson.getLessonOrder(),
            updatedLesson.getCourse().getId()
        );
    }

    public void deleteLesson(
        Long lessonId,
        String instructorEmail
    ){
        Lesson lesson = lessonRepository.findById(lessonId)
            .orElseThrow(() -> new ResourceNotFoundException("Lesson not found"));

        Course course =lesson.getCourse();

        if(!course.getInstructor().getEmail().equals(instructorEmail)){
            throw new UnauthorizedException(
                "You are not authorized to delete this lesson"
            );
        }
        lessonRepository.delete(lesson);
    }
}