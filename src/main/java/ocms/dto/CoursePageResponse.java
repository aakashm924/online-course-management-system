package ocms.dto;

import java.util.List;

public class CoursePageResponse {
    private List<CourseResponse> courses;
    private int page;
    private int size;
    private long totalElements;
    private int totalPages;

    public CoursePageResponse(
        List<CourseResponse> courses ,
        int page,
        int size,
        long totalElements,
        int totalPages  
    ){
        this.courses = courses;
        this.page = page;
        this.size = size;
        this.totalElements = totalElements;
        this.totalPages = totalPages;
    }
    public List<CourseResponse> getCourses() {
        return courses;
    }

    public int getPage() {
        return page;
    }

    public int getSize() {
        return size;
    }

    public long getTotalElements() {
        return totalElements;
    }

    public int getTotalPages() {
        return totalPages;
    }
}
