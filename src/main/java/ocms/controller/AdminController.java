package ocms.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import ocms.dto.AdminUserInfoDTO;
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
    
    
}
 
