package ocms.dto;

public class LessonProgressResponseDTO {
     private Long id;
    private Long lessonId;
    private Boolean completed;

    public LessonProgressResponseDTO(
            Long id,
            Long lessonId,
            Boolean completed
    ) {
        this.id = id;
        this.lessonId = lessonId;
        this.completed = completed;
    }

    public Long getId() {
        return id;
    }

    public Long getLessonId() {
        return lessonId;
    }

    public Boolean getCompleted() {
        return completed;
    }
}
