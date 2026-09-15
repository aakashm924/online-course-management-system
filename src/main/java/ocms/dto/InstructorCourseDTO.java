package ocms.dto;

public class InstructorCourseDTO {
    private Long courseId;
    private String title;
    private String description;
    private Boolean active;
    private int totalStudents;

    public InstructorCourseDTO(
        Long courseId,
        String title,
        String description,
        Boolean active,
        int totalStudents
    ){
        this.courseId = courseId;
        this.title = title;
        this.description = description;
        this.active = active;
        this.totalStudents = totalStudents;
    }
     public Long getCourseId() {
        return courseId;
    }

    public String getTitle() {
        return title;
    }

    public String getDescription() {
        return description;
    }

    public Boolean getActive() {
        return active;
    }

    public int getTotalStudents() {
        return totalStudents;
    }

}
