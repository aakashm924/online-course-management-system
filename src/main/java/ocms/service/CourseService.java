package ocms.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import ocms.dto.CoursePageResponse;
import ocms.dto.CourseResponse;
import ocms.dto.CreateCourseRequest;
import ocms.entity.Course;
import ocms.entity.User;
import ocms.exception.ResourceNotFoundException;
import ocms.exception.UnauthorizedException;
import ocms.repository.CourseRepository;
import ocms.repository.UserRepository;

@Service
public class CourseService {

    private final CourseRepository courseRepository;
    private final UserRepository userRepository;

    public CourseService(
            CourseRepository courseRepository,
            UserRepository userRepository
    ) {
        this.courseRepository = courseRepository;
        this.userRepository = userRepository;
    }

    public CourseResponse createCourse(
            CreateCourseRequest request,
            String instructorEmail
    ) {

        User instructor = userRepository
                .findByEmail(instructorEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Instructor not found"));

        Course course = new Course();

        course.setTitle(request.getTitle());
        course.setDescription(request.getDescription());
        course.setInstructor(instructor);

        Course savedCourse = courseRepository.save(course);

        CourseResponse response = new CourseResponse();

        response.setId(savedCourse.getId());
        response.setTitle(savedCourse.getTitle());
        response.setDescription(savedCourse.getDescription());
        response.setInstructorName(savedCourse.getInstructor().getName());
        response.setInstructorEmail(savedCourse.getInstructor().getEmail());
        response.setActive(savedCourse.getActive());
        response.setCreatedAt(savedCourse.getCreatedAt());

        return response;
    }
    public CoursePageResponse getAllCourses(String search ,Boolean active ,Pageable pageable) {

        Page<Course> coursePage;
        if(search != null && !search.isBlank() && active != null){
            coursePage = courseRepository.findByTitleContainingIgnoreCaseAndActive(search, active,pageable);
        } 
        else if(search != null && !search.isBlank()){
            coursePage = courseRepository.findByTitleContainingIgnoreCase(search, pageable);
        }
        else if(active!=null){
            coursePage = courseRepository.findByActive(active, pageable);
        }
        else{
            coursePage = courseRepository.findAll(pageable);
        }

        List<CourseResponse> courses = coursePage.getContent()
            .stream()
            .map(course -> {

                CourseResponse response = new CourseResponse();

                response.setId(course.getId());
                response.setTitle(course.getTitle());
                response.setDescription(course.getDescription());
                response.setInstructorName(course.getInstructor().getName());
                response.setInstructorEmail(course.getInstructor().getEmail());
                response.setActive(course.getActive());
                response.setCreatedAt(course.getCreatedAt());

                return response;
            })
            .toList();

        return new CoursePageResponse(
            courses,
            coursePage.getNumber(),
            coursePage.getSize(),
            coursePage.getTotalElements(),
            coursePage.getTotalPages()
        );
    }

    public List<CourseResponse> getInstructorCourses(String instructorEmail) {

        User instructor = userRepository.findByEmail(instructorEmail)
            .orElseThrow(() -> new ResourceNotFoundException("Instructor not found"));

        return courseRepository.findByInstructor(instructor)
            .stream()
            .map(course -> {

                CourseResponse response = new CourseResponse();

                response.setId(course.getId());
                response.setTitle(course.getTitle());
                response.setDescription(course.getDescription());
                response.setInstructorName(course.getInstructor().getName());
                response.setInstructorEmail(course.getInstructor().getEmail());
                response.setActive(course.getActive());
                response.setCreatedAt(course.getCreatedAt());

                return response;
            })
            .collect(Collectors.toList());
    }


    public CourseResponse getCourseById(Long id) {

        Course course = courseRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Course not found"));

        CourseResponse response = new CourseResponse();

        response.setId(course.getId());
        response.setTitle(course.getTitle());
        response.setDescription(course.getDescription());
        response.setInstructorName(course.getInstructor().getName());
        response.setInstructorEmail(course.getInstructor().getEmail());
        response.setActive(course.getActive());
        response.setCreatedAt(course.getCreatedAt());

        return response;
    }
    public CourseResponse updateCourse(
        Long courseId,
        CreateCourseRequest request,
        String instructorEmail
    ){
        User instructor = userRepository.findByEmail(instructorEmail)
            .orElseThrow(() -> new ResourceNotFoundException("Instructor not found"));
        Course course = courseRepository.findById(courseId)
            .orElseThrow(() -> new ResourceNotFoundException("Course not found"));

        if(!course.getInstructor().getId().equals(instructor.getId())){
            throw new UnauthorizedException(
                "You are not authorized to update this course"
            );
        }

        course.setTitle(request.getTitle());
        course.setDescription(request.getDescription());

        Course updatedCourse = courseRepository.save(course);

        CourseResponse response = new CourseResponse();

        response.setId(updatedCourse.getId());
        response.setTitle(updatedCourse.getTitle());
        response.setDescription(updatedCourse.getDescription());
        response.setInstructorName(updatedCourse.getInstructor().getName());
        response.setInstructorEmail(updatedCourse.getInstructor().getEmail());
        response.setActive(updatedCourse.getActive());
        response.setCreatedAt(updatedCourse.getCreatedAt());

        return response;

    }
    public CourseResponse updateCourseStatus(
        Long courseId,
        Boolean active,
        String instructorEmail
    ){
         User instructor = userRepository.findByEmail(instructorEmail)
            .orElseThrow(() -> new ResourceNotFoundException("Instructor not found"));

        Course course = courseRepository.findById(courseId)
            .orElseThrow(() -> new ResourceNotFoundException("Course not found"));

        if(!course.getInstructor().getId().equals(instructor.getId())){
            throw new UnauthorizedException(
                "You are not authorized to update this course"
            );
        }
        course.setActive(active);
        Course updatedCourse = courseRepository.save(course);

        CourseResponse response = new CourseResponse();

        response.setId(updatedCourse.getId());
        response.setTitle(updatedCourse.getTitle());
        response.setDescription(updatedCourse.getDescription());
        response.setInstructorName(updatedCourse.getInstructor().getName());
        response.setInstructorEmail(updatedCourse.getInstructor().getEmail());
        response.setActive(updatedCourse.getActive());
        response.setCreatedAt(updatedCourse.getCreatedAt());

        return response;

    }

}