package ocms.service;

import org.springframework.stereotype.Service;

import ocms.entity.Course;
import ocms.entity.Enrollment;
import ocms.entity.Lesson;
import ocms.entity.LessonProgress;
import ocms.entity.User;
import ocms.exception.ResourceNotFoundException;
import ocms.repository.EnrollmentRepository;
import ocms.repository.LessonProgressRepository;
import ocms.repository.LessonRepository;
import ocms.repository.UserRepository;

@Service
public class LessonProgressService {
    private final LessonProgressRepository lessonProgressRepository;
    private final UserRepository userRepository;
    private final LessonRepository lessonRepository;
    private final EnrollmentRepository enrollmentRepository;

    public LessonProgressService(
           LessonProgressRepository lessonProgressRepository,
            UserRepository userRepository,
            LessonRepository lessonRepository,
            EnrollmentRepository enrollmentRepository
    ) {
        this.lessonProgressRepository = lessonProgressRepository;
        this.userRepository = userRepository;
        this.lessonRepository = lessonRepository;
        this.enrollmentRepository = enrollmentRepository;
    }

    public LessonProgress markLessonCompleted(
            Long lessonId,
            String studentEmail
    ) {

        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        Lesson lesson = lessonRepository.findById(lessonId)
                .orElseThrow(() -> new ResourceNotFoundException("Lesson not found"));

        LessonProgress lessonProgress = lessonProgressRepository.findByStudentAndLesson(student , lesson)
                .orElseGet(() -> {
                    LessonProgress newProgress = new LessonProgress();

                    newProgress.setStudent(student);
                    newProgress.setLesson(lesson);

                    return newProgress;
                } );
        lessonProgress.setCompleted(true);

        lessonProgressRepository.save(lessonProgress);

        Course course = lesson.getCourse();

        Enrollment enrollment = enrollmentRepository
            .findByStudentAndCourse(student, course)
            .orElseThrow(() -> new ResourceNotFoundException(
                "Student is not enrolled in this course"
        ));

        long totalLessons = lessonRepository.countByCourse(course);

        long completedLessons = lessonProgressRepository
            .countByStudentAndLesson_CourseAndCompletedTrue(
                student,
                course
        );

        int progress = (int) ((completedLessons * 100) / totalLessons);

        enrollment.setProgress(progress);

        if (progress == 100) {
            enrollment.setCompleted(true);
        } else {
            enrollment.setCompleted(false);
        }

        enrollmentRepository.save(enrollment);

        return lessonProgress;
    }

}
