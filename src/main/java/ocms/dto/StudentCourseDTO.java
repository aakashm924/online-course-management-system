package ocms.dto;

public class StudentCourseDTO {
    private Long courseId;
    private String title;
    private String instructorName;
    private Integer progress;
    private Boolean completed;

    public StudentCourseDTO(Long courseId ,String title ,String instructorName ,Integer progress,Boolean completed){
        this.courseId=courseId;
        this.title=title;
        this.instructorName=instructorName;
        this.progress=progress;
        this.completed=completed;
    }
    
    public Long getCourseId(){
        return courseId;
    }
    public String getTitle(){
        return title;
    }
    public String getInstructorName(){
        return instructorName;
    }
    public Integer getProgress(){
        return progress;
    }
    public Boolean getCompleted(){
        return completed;
    }
}
