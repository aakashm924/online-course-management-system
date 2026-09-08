package ocms.controller;
import org.springframework.web.bind.annotation.RestController;
import ocms.service.UserService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.RequestMapping;
import ocms.dto.RegisterRequest;
import ocms.dto.UserResponse;
import ocms.dto.LoginRequest;
import ocms.dto.LoginResponse;

@RestController
@RequestMapping("/api/auth")
public class UserController {

    private final UserService userService;
    public UserController(UserService userService){
        this.userService = userService;
    }

    @PostMapping("/register")
    public UserResponse createUser(@Valid @RequestBody RegisterRequest request){
        return userService.createUser(request);
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request){
        return userService.login(request);
    }

    @GetMapping("/profile")
    public String profile(){
        return "You accessed a protected profile!";
    }

}
