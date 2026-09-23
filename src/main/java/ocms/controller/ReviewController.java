package ocms.controller;

import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import ocms.entity.Review;
import ocms.service.ReviewService;
import ocms.dto.ReviewResponseDTO;

@RestController
@RequestMapping("/api/courses")
public class ReviewController {
    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    @PostMapping("/{courseId}/reviews")
    public  ReviewResponseDTO createReview(
            @PathVariable Long courseId,
            @RequestBody Review review,
            Authentication authentication
    ) {

        String studentEmail = authentication.getName();

        return reviewService.createReview(
                courseId,
                studentEmail,
                review.getRating(),
                review.getComment()   
        );
    }
    
    @GetMapping("/{courseId}/reviews")
    public List<ReviewResponseDTO> getCourseReviews(@PathVariable Long courseId) {

        return reviewService.getCourseReviews(courseId);
    }

    @PutMapping("/reviews/{reviewId}")
    public ReviewResponseDTO updateReview( 
        @PathVariable Long reviewId,
        @RequestBody Review review,
        Authentication authentication
        ) {

            String studentEmail = authentication.getName();

            return reviewService.updateReview(
                reviewId,
                studentEmail,
                review.getRating(),
            review.getComment()
        );
    }
}
