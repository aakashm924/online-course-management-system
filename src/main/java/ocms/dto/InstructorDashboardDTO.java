package ocms.dto;

import java.util.List;

public class InstructorDashboardDTO {

    private int totalCourses;
    private int totalStudents;
    private List<InstructorCourseDTO> courses;

    public InstructorDashboardDTO(
            int totalCourses,
            int totalStudents,
            List<InstructorCourseDTO> courses) {

        this.totalCourses = totalCourses;
        this.totalStudents = totalStudents;
        this.courses = courses;
    }

    public int getTotalCourses() {
        return totalCourses;
    }

    public int getTotalStudents() {
        return totalStudents;
    }

    public List<InstructorCourseDTO> getCourses() {
        return courses;
    }
}