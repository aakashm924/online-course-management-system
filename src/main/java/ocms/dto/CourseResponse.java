package ocms.dto;

import java.time.LocalDateTime;

public class CourseResponse {
    private Long id;
    private String title;
    private String description;
    private String instructorName;
    private String instructorEmail;
    private Boolean active;
    private LocalDateTime createdAt;

    public Long getId(){
        return id;
    }

    public void setId(Long id){
        this.id=id;
    }

     public String getTitle(){
        return title;
    }
    public void setTitle(String title){
        this.title=title;
    }
     
     public String getDescription(){
        return description;
    }
    public void setDescription(String description){
        this.description=description;
    }

     public String getInstructorName(){
        return instructorName;
    }
    public void setInstructorName(String instructorName){
        this.instructorName=instructorName;
    }

     public String getInstructorEmail(){
        return instructorEmail;
    }
    public void setInstructorEmail(String instructorEmail){
        this.instructorEmail=instructorEmail;
    }

     public Boolean getActive(){
        return active;
    }
    public void setActive(Boolean active){
        this.active=active;
    }

     public LocalDateTime getCreatedAt(){
        return createdAt;
    }
    public void setCreatedAt(LocalDateTime createdAt ){
        this.createdAt=createdAt;
    }
}
