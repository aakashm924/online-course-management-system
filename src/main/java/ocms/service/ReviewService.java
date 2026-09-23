package ocms.service;


import java.util.List;

import org.springframework.stereotype.Service;

import ocms.entity.Course;
import ocms.entity.Review;
import ocms.entity.User;
import ocms.exception.BadRequestException;
import ocms.exception.ResourceNotFoundException;
import ocms.exception.UnauthorizedException;
import ocms.repository.CourseRepository;
import ocms.repository.ReviewRepository;
import ocms.repository.UserRepository;
import ocms.dto.ReviewResponseDTO;


@Service
public class ReviewService {
    private final ReviewRepository reviewRepository;
    private final UserRepository userRepository;
    private final CourseRepository courseRepository;

    public ReviewService(
            ReviewRepository reviewRepository,
            UserRepository userRepository,
            CourseRepository courseRepository
    ) {
        this.reviewRepository = reviewRepository;
        this.userRepository = userRepository;
        this.courseRepository = courseRepository;
    }
    public ReviewResponseDTO createReview(
        Long courseId,
        String studentEmail,
        Integer rating,
        String comment
    ){
        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found"));

        boolean alreadyReviewed = reviewRepository
            .findByStudentAndCourse(student, course)
            .isPresent();

        if(alreadyReviewed){
            throw new BadRequestException(
                "You have already reviewed this course"
            );
        }
        if(rating < 1 || rating > 5){
            throw new BadRequestException(
                "Rating must be between 1 to 5"
            );
        }

        Review review = new Review();
        review.setStudent(student);
        review.setCourse(course);
        review.setRating(rating);
        review.setComment(comment);

        Review savedReview = reviewRepository.save(review);

        return new ReviewResponseDTO(
                savedReview.getId(),
                savedReview.getRating(),
                savedReview.getComment(),
                savedReview.getCreatedAt(),
                savedReview.getStudent().getId(),
                savedReview.getCourse().getId()
        );      
    }
    public List<ReviewResponseDTO> getCourseReviews(Long courseId) {

        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found "));

        List<Review> reviews = reviewRepository.findByCourse(course);

        return reviews.stream()
            .map(review -> new ReviewResponseDTO(
                review.getId(),
                review.getRating(),
                review.getComment(),
                review.getCreatedAt(),
                review.getStudent().getId(),
                review.getCourse().getId()
        ))
        .toList();
    }
    public ReviewResponseDTO updateReview(
        Long reviewId,
        String studentEmail,
        Integer rating,
        String comment
    ){
         User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new ResourceNotFoundException("Review not found"));

        if(!review.getStudent().getId().equals(student.getId())){
            throw new UnauthorizedException(
                "You are not authorized to update this review"
            );
        }
        if(rating<1 || rating > 5){
            throw new BadRequestException(
                "Rating must be between 1 to 5"
            );
        }
        review.setRating(rating);
        review.setComment(comment);

        Review updatedReview = reviewRepository.save(review);

        return new ReviewResponseDTO(
                updatedReview.getId(),
                updatedReview.getRating(),
                updatedReview.getComment(),
                updatedReview.getCreatedAt(),
                updatedReview.getStudent().getId(),
                updatedReview.getCourse().getId()
        );
    }
}
