<%@ page language="java" contentType="application/json; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ include file="db.jsp" %>
<%
    /*
        Authentication Controller (Module: Auth)
        Handles Login and Logout logic using the HashMap-based database.
    */
    String action = request.getParameter("action");
    
    if ("login".equals(action)) {
        String id = request.getParameter("id");
        String password = request.getParameter("password");
        String role = request.getParameter("role");
        
        boolean success = false;
        Map<String, String> user = null;
        
        if ("lecturer".equals(role)) {
            user = lecturerDB.get(id);
        } else if ("student".equals(role)) {
            user = studentDB.get(id);
        }
        
        if (user != null && user.get("password").equals(password)) {
            success = true;
            session.setAttribute("user_id", id);
            session.setAttribute("user_role", role);
            session.setAttribute("user_name", user.get("name"));
        }
        
        out.print("{\"success\": " + success + (success ? ", \"role\": \"" + role + "\"" : "") + "}");
    } else if ("logout".equals(action)) {
        session.invalidate();
        response.setStatus(200);
        out.print("{\"success\": true}");
    }
%>
