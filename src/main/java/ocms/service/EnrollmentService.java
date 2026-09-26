package ocms.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import ocms.dto.EnrollmentResponse;
import ocms.entity.Course;
import ocms.entity.Enrollment;
import ocms.entity.EnrollmentLesson;
import ocms.entity.Lesson;
import ocms.entity.User;
import ocms.exception.BadRequestException;
import ocms.exception.ResourceNotFoundException;
import ocms.repository.CourseRepository;
import ocms.repository.EnrollmentLessonRepository;
import ocms.repository.EnrollmentRepository;
import ocms.repository.LessonRepository;
import ocms.repository.UserRepository;


@Service
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final EnrollmentLessonRepository enrollmentLessonRepository;
    private final LessonRepository lessonRepository;

    public EnrollmentService(
            EnrollmentRepository enrollmentRepository,
            UserRepository userRepository,
            CourseRepository courseRepository,
            EnrollmentLessonRepository enrollmentLessonRepository,
            LessonRepository lessonRepository
    ) {
        this.enrollmentRepository = enrollmentRepository;
        this.userRepository = userRepository;
        this.courseRepository = courseRepository;
        this.enrollmentLessonRepository = enrollmentLessonRepository;
        this.lessonRepository = lessonRepository;
    }

    public EnrollmentResponse enrollStudent(
            Long courseId,
            String studentEmail
    ) {

        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found"));

        boolean alreadyEnrolled = enrollmentRepository
                .existsByStudentAndCourse(student, course);

        if (alreadyEnrolled) {
            throw new BadRequestException("Student already enrolled in this course");
        }

        Enrollment enrollment = new Enrollment();

        enrollment.setStudent(student);
        enrollment.setCourse(course);
        enrollment.setProgress(0);
        enrollment.setCompleted(false);

        Enrollment savedEnrollment = enrollmentRepository.save(enrollment);

        return new EnrollmentResponse(
                savedEnrollment.getId(),
                savedEnrollment.getCourse().getId(),
                savedEnrollment.getCourse().getTitle(),
                savedEnrollment.getProgress(),
                savedEnrollment.getCompleted()
        );
    }
    public List<EnrollmentResponse> getStudentEnrollments(String studentEmail) {

        User student = userRepository.findByEmail(studentEmail)
            .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        return enrollmentRepository.findByStudent(student)
                .stream()
                .map(enrollment -> new EnrollmentResponse(
                        enrollment.getId(),
                        enrollment.getCourse().getId(),
                        enrollment.getCourse().getTitle(),
                        enrollment.getProgress(),
                        enrollment.getCompleted()
                ))
                .toList();
    }

    public EnrollmentResponse updateProgress(
        Long enrollmentId,
        String studentEmail,
        Integer progress
    ){
        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        Enrollment enrollment = enrollmentRepository
                .findByIdAndStudent(enrollmentId , student)
                .orElseThrow(() -> new ResourceNotFoundException("Enrollment not found"));
        
        if(progress < 0 || progress > 100){
                throw new BadRequestException("progress must be between 0 to 100");
        }
        enrollment.setProgress(progress);

        if(progress == 100){
                enrollment.setCompleted(true);
        }
        else{
                enrollment.setCompleted(false);
        }

        Enrollment savedEnrollment = enrollmentRepository.save(enrollment);

        return new EnrollmentResponse(
                savedEnrollment.getId(),
                savedEnrollment.getCourse().getId(),
                savedEnrollment.getCourse().getTitle(),
                savedEnrollment.getProgress(),
                savedEnrollment.getCompleted()
        );
    }
    public EnrollmentResponse completeLesson(
        Long courseId,
        Long lessonId,
        String studentEmail
) {

    User student = userRepository.findByEmail(studentEmail)
            .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

    Course course = courseRepository.findById(courseId)
            .orElseThrow(() -> new ResourceNotFoundException("Course not found"));

    Enrollment enrollment = enrollmentRepository
            .findByStudentAndCourse(student, course)
            .orElseThrow(() -> new ResourceNotFoundException("Enrollment not found"));

    Lesson lesson = lessonRepository.findById(lessonId)
            .orElseThrow(() -> new ResourceNotFoundException("Lesson not found"));

    if (!lesson.getCourse().getId().equals(courseId)) {
        throw new BadRequestException("Lesson does not belong to this course");
    }

    Optional<EnrollmentLesson> existing =
        enrollmentLessonRepository.findByEnrollmentAndLesson(
                enrollment,
                lesson
        );

EnrollmentLesson enrollmentLesson;

if (existing.isPresent()) {
    enrollmentLesson = existing.get();
} else {
    enrollmentLesson = new EnrollmentLesson();
    enrollmentLesson.setEnrollment(enrollment);
    enrollmentLesson.setLesson(lesson);
}

if (!enrollmentLesson.getCompleted()) {
    enrollmentLesson.setCompleted(true);
    enrollmentLesson.setCompletedAt(LocalDateTime.now());
}

enrollmentLessonRepository.save(enrollmentLesson);

    long totalLessons = lessonRepository.countByCourse(course);

    long completedLessons =
            enrollmentLessonRepository.countByEnrollmentAndCompleted(
                    enrollment,
                    true
            );

    int progress = totalLessons == 0
            ? 0
            : (int) ((completedLessons * 100) / totalLessons);

    enrollment.setProgress(progress);
    enrollment.setCompleted(progress == 100);

    Enrollment savedEnrollment = enrollmentRepository.save(enrollment);

    return new EnrollmentResponse(
            savedEnrollment.getId(),
            savedEnrollment.getCourse().getId(),
            savedEnrollment.getCourse().getTitle(),
            savedEnrollment.getProgress(),
            savedEnrollment.getCompleted()
    );
}
public boolean isLessonCompleted(
        Long courseId,
        Long lessonId,
        String studentEmail
) {

    User student = userRepository.findByEmail(studentEmail)
            .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

    Course course = courseRepository.findById(courseId)
            .orElseThrow(() -> new ResourceNotFoundException("Course not found"));

    Enrollment enrollment = enrollmentRepository
            .findByStudentAndCourse(student, course)
            .orElseThrow(() -> new ResourceNotFoundException("Enrollment not found"));

    Lesson lesson = lessonRepository.findById(lessonId)
            .orElseThrow(() -> new ResourceNotFoundException("Lesson not found"));

    if (!lesson.getCourse().getId().equals(courseId)) {
        throw new BadRequestException("Lesson does not belong to this course");
    }

    return enrollmentLessonRepository
            .findByEnrollmentAndLesson(enrollment, lesson)
            .map(EnrollmentLesson::getCompleted)
            .orElse(false);
}

}