package ocms.dto;

public class EnrollmentResponse {

    private Long enrollmentId;
    private Long courseId;
    private String courseTitle;
    private Integer progress;
    private Boolean completed;

    public EnrollmentResponse(
            Long enrollmentId,
            Long courseId,
            String courseTitle,
            Integer progress,
            Boolean completed
    ) {

        this.enrollmentId = enrollmentId;
        this.courseId = courseId;
        this.courseTitle = courseTitle;
        this.progress = progress;
        this.completed = completed;
    }

    public Long getEnrollmentId() {
        return enrollmentId;
    }

    public Long getCourseId() {
        return courseId;
    }

    public String getCourseTitle() {
        return courseTitle;
    }

    public Integer getProgress() {
        return progress;
    }

    public Boolean getCompleted() {
        return completed;
    }
}