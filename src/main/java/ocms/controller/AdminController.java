package ocms.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import ocms.dto.AdminUserInfoDTO;
import ocms.dto.CourseResponse;
import ocms.dto.EnrolledStudentDTO;
import ocms.dto.StudentCourseInfoDTO;
import ocms.service.AdminService;

@RestController
@RequestMapping("/api/admin")
public class AdminController { 
    private final AdminService adminService;

    public AdminController(
        AdminService adminService
    ){
        this.adminService = adminService;
    }

    @GetMapping("/users")
    public List<AdminUserInfoDTO> getAllUsers(){
        return adminService.getAllUsers();
    }
    @GetMapping("/courses")
    public List<CourseResponse> getAllCourses() {
        return adminService.getAllCourses();
    }
    @GetMapping("/students/{studentId}/courses")
    public StudentCourseInfoDTO getStudentCourseInfo(
        @PathVariable Long studentId
    ){
        return adminService.getStudentCourseInfo(studentId);
    }
    @GetMapping("/courses/{courseId}/students")
    public List<EnrolledStudentDTO> getCourseStudnets(
        @PathVariable Long courseId
    ){
        return adminService.getCourseStudents(courseId);
    }

    @PutMapping("/users/{userId}/status")
    public AdminUserInfoDTO updateUSerStatus(
        @PathVariable Long userId,
        @RequestParam Boolean active
    ){
        return adminService.updateUserStatus(userId , active);
    }
}
 
