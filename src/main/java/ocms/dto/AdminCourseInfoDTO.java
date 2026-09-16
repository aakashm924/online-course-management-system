package ocms.dto;

public class AdminCourseInfoDTO {
    private Long courseId;
    private String title;
    private Integer progress;
    private Boolean completed;

    public AdminCourseInfoDTO(
        Long courseId,
        String title,
        Integer progress,
        Boolean completed
    ){
        this.courseId = courseId;
        this.title =title;
        this.progress = progress;
        this.completed = completed;
    }
    public Long getCourseId() {
        return courseId;
    }

    public String getTitle() {
        return title;
    }

    public Integer getProgress() {
        return progress;
    }

    public Boolean getCompleted() {
        return completed;
    }
}
