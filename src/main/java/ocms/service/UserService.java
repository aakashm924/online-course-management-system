package ocms.service;
import java.util.Optional;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import ocms.dto.LoginRequest;
import ocms.dto.LoginResponse;
import ocms.dto.RegisterRequest;
import ocms.dto.UserResponse;
import ocms.entity.User;
import ocms.exception.BadRequestException;
import ocms.exception.UnauthorizedException;
import ocms.repository.UserRepository;
import ocms.security.JwtService;

@Service
public class UserService {
    
    private final UserRepository userRepository;
    private final JwtService jwtService;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public UserService(UserRepository userRepository , JwtService jwtService ){
        this.userRepository = userRepository;
        this.jwtService = jwtService;
    }
    public UserResponse createUser(RegisterRequest request){
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(request.getRole());

        User savedUser = userRepository.save(user);

        UserResponse response = new UserResponse();

        response.setId(savedUser.getId());
        response.setName(savedUser.getName());
        response.setEmail(savedUser.getEmail());
        response.setRole(savedUser.getRole());
        response.setActive(savedUser.getActive());
        response.setCreatedAt(savedUser.getCreatedAt());

        return response;
    }

    public LoginResponse login(LoginRequest request){
        Optional<User> optionalUser = userRepository.findByEmail(request.getEmail());

        User user =optionalUser.orElseThrow(() -> new BadRequestException("Invalid email or password"));

        if(!passwordEncoder.matches(request.getPassword(),user.getPassword())){
            throw new BadRequestException("Invalid email or password");
        }

        if(!user.getActive()){
            throw new UnauthorizedException("User account is inactive");
        }

        String token = jwtService.generateToken(user.getEmail());
        LoginResponse response = new LoginResponse();
        response.setToken(token);
        response.setRole(user.getRole());

        return response;

    }
    

}
