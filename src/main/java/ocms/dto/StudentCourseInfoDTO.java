package ocms.dto;

import java.util.List;

public class StudentCourseInfoDTO {
    private Long studentId;
    private String studentName;
    private String email;
    private List<AdminCourseInfoDTO> courses;
    public StudentCourseInfoDTO(
        Long studentId,
        String studentName,
        String email,
        List<AdminCourseInfoDTO> courses
    ){
        this.studentId = studentId;
        this.studentName = studentName;
        this.email = email;
        this.courses = courses;
    }
    public Long getStudentId(){
        return studentId;
    }
    public String getStudentName(){
        return studentName;
    }
    public String getEmail(){
        return email;
    }
    public List<AdminCourseInfoDTO> getCourses(){
        return courses;
    }
}
