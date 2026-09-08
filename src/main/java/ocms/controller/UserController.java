package ocms.controller;
import org.springframework.web.bind.annotation.RestController;
import ocms.service.UserService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.RequestMapping;
import ocms.dto.RegisterRequest;
import ocms.dto.UserResponse;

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

}
