package ocms.dto;

import java.util.List;

public class StudentDashboardDTO {
    private StudentDTO student;
    private int totalCourses;
    private int completedCourses;
    private int inProgressCourses;
    private List<StudentCourseDTO> courses;

    public StudentDashboardDTO(
        StudentDTO student,
        int totalCourses,
        int completedCourses,
        int inProgressCourses,
        List<StudentCourseDTO> courses
    ){
        this.student = student;
        this.totalCourses = totalCourses;
        this.completedCourses = completedCourses;
        this.inProgressCourses = inProgressCourses;
        this.courses = courses;
    }
    public StudentDTO getStudent(){
        return student;
    }
    public int getTotalCourses(){
        return totalCourses;
    }
    public int getCompletedCourses(){
        return completedCourses;
    }
    public int getInProgressCourses(){
        return inProgressCourses;
    }
    public List<StudentCourseDTO> getCourses(){
        return courses;
    }

}
