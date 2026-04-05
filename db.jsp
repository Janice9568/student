<%@ page import="java.util.*" %>
<%-- 
    This file acts as our Mock Database using HashMaps in the application scope.
    In a real system, this would be replaced by a SQL Database.
--%>
<%
    // Initialize Students HashMap
    Map<String, Map<String, String>> studentDB = (Map<String, Map<String, String>>) application.getAttribute("studentDB");
    if (studentDB == null) {
        studentDB = new HashMap<>();
        
        // Add sample students
        Map<String, String> s1 = new HashMap<>();
        s1.put("id", "S101");
        s1.put("name", "John Doe");
        s1.put("intake", "Sept 2024");
        s1.put("password", "pass123");
        studentDB.put("S101", s1);

        Map<String, String> s2 = new HashMap<>();
        s2.put("id", "S102");
        s2.put("name", "Jane Smith");
        s2.put("intake", "Jan 2025");
        s2.put("password", "pass123");
        studentDB.put("S102", s2);

        application.setAttribute("studentDB", studentDB);
    }

    // Initialize Lecturers HashMap
    Map<String, Map<String, String>> lecturerDB = (Map<String, Map<String, String>>) application.getAttribute("lecturerDB");
    if (lecturerDB == null) {
        lecturerDB = new HashMap<>();
        
        // Add sample lecturer
        Map<String, String> l1 = new HashMap<>();
        l1.put("id", "L001");
        l1.put("name", "Dr. Alexander");
        l1.put("password", "admin123");
        lecturerDB.put("L001", l1);

        application.setAttribute("lecturerDB", lecturerDB);
    }

    // Initialize Courses HashMap
    Map<String, Map<String, String>> courseDB = (Map<String, Map<String, String>>) application.getAttribute("courseDB");
    if (courseDB == null) {
        courseDB = new HashMap<>();
        
        Map<String, String> c1 = new HashMap<>();
        c1.put("code", "CS101");
        c1.put("title", "Data Structures");
        courseDB.put("CS101", c1);

        application.setAttribute("courseDB", courseDB);
    }
%>
