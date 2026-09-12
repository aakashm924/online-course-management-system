package ocms.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;

@Entity 
@Table(name = "courses")
public class Course {
    
    @Id 
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;
    private String title;
    private String description;

    @ManyToOne
    private User instructor;
    private Boolean active = true;
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate(){
        createdAt = LocalDateTime.now();
    }

    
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

    public User getInstructor() {
        return instructor;
    }
    public void setInstructor(User instructor) {
        this.instructor = instructor;
    }

     public Boolean getActive(){
        return active;
    }
    public void setActive(Boolean active){
        this.active=active;
    }

     public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
