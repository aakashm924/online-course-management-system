package ocms.dto;

public class EnrolledStudentDTO {
    private Long studentId;
    private String name;
    private String email;
    private Integer progress;
    private Boolean completed;

    public EnrolledStudentDTO(
        Long studentId,
        String name,
        String email,
        Integer progress,
        Boolean completed
    ){
        this.studentId = studentId;
        this.name = name;
        this.email= email;
        this.progress = progress;
        this.completed = completed;
    }
    public Long getStudentId() {
        return studentId;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public Integer getProgress() {
        return progress;
    }

    public Boolean getCompleted() {
        return completed;
    }

}
