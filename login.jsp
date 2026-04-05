<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login | Attendance System</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        body {
            display: flex; justify-content: center; align-items: center; 
            height: 100vh; background: radial-gradient(circle at top left, #1e1b4b, #0f172a);
        }
        .login-card { width: 100%; max-width: 420px; padding: 3rem; text-align: center; }
        .role-selector { display: flex; gap: 0.5rem; margin-bottom: 2rem; background: rgba(255,255,255,0.05); padding: 0.4rem; border-radius: 0.75rem; }
        .role-btn { flex: 1; padding: 0.8rem; border-radius: 0.5rem; border: none; cursor: pointer; background: transparent; color: var(--text-muted); font-weight: 600; }
        .role-btn.active { background: var(--primary); color: white; box-shadow: 0 4px 15px rgba(99,102,241,0.3); }
        .module-container { min-height: 151px; }
    </style>
</head>
<body>
    <div class="glass login-card animate-fade-in">
        <div style="font-size: 3rem; margin-bottom: 1rem; background: linear-gradient(to right, var(--primary), var(--secondary)); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;">
            <i class="fas fa-graduation-cap"></i>
        </div>
        <h2 style="margin-bottom: 0.5rem;">Access Portal</h2>
        <p style="color: var(--text-muted); margin-bottom: 2rem;">Student Attendance Monitoring</p>

        <div class="role-selector">
            <button class="role-btn active" id="role-lecturer" onclick="switchModule('lecturer')">Lecturer</button>
            <button class="role-btn" id="role-student" onclick="switchModule('student')">Student</button>
        </div>

        <form id="login-form">
            <div id="dynamic-form-container" class="module-container">
                <%-- Include initial default: Lecturer Module --%>
                <jsp:include page="modules/login_lecturer.jsp" />
            </div>

            <button type="submit" class="btn btn-primary" style="width: 100%; justify-content: center; margin-top: 2rem; padding: 1rem;">
                <i class="fas fa-sign-in-alt"></i> Login
            </button>
        </form>

        <div id="error-msg" style="margin-top: 1rem; color: var(--accent); display: none;">
            Invalid ID or Password. Try again.
        </div>
    </div>

    <script>
        let currentRole = 'lecturer';

        function switchModule(role) {
            currentRole = role;
            document.getElementById('role-lecturer').classList.toggle('active', role === 'lecturer');
            document.getElementById('role-student').classList.toggle('active', role === 'student');
            
            // Re-fetch correct module markup via AJAX for a clean experience
            const page = role === 'lecturer' ? 'modules/login_lecturer.jsp' : 'modules/login_student.jsp';
            fetch(page)
                .then(r => r.text())
                .then(html => {
                    document.getElementById('dynamic-form-container').innerHTML = html;
                });
        }

        document.getElementById('login-form').onsubmit = (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            const id = currentRole === 'lecturer' ? formData.get('lecturerId') : formData.get('studentId');
            const pass = formData.get('password');

            fetch('auth_controller.jsp?action=login&id=' + id + '&password=' + pass + '&role=' + currentRole)
                .then(r => r.json())
                .then(data => {
                    if (data.success) {
                        // Success: Save small session in local cache for JS parity
                        localStorage.setItem('attendance_user', JSON.stringify({
                            id: id,
                            role: currentRole,
                            authenticated: true
                        }));
                        window.location.href = 'index.html'; // Redirect to main app
                    } else {
                        document.getElementById('error-msg').style.display = 'block';
                    }
                });
        };
    </script>
</body>
</html>
