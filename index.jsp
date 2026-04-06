<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Student Attendance Monitoring System</title>
    <link rel="stylesheet" href="style.css">
    <!-- QR Code Generator Library -->
    <script src="https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body>
    <div class="app-container">
        <!-- Sidebar Navigation -->
        <aside>
            <div class="logo">
                <i class="fas fa-graduation-cap"></i>
                <span>AMS | Admin</span>
            </div>
            <ul class="nav-links">
                <li>
                    <a href="javascript:void(0)" id="nav-dashboard" onclick="navigate('dashboard')" class="active">
                        <i class="fas fa-th-large"></i> Dashboard
                    </a>
                </li>
                <li>
                    <a href="javascript:void(0)" id="nav-students" onclick="navigate('students')">
                        <i class="fas fa-users"></i> Student Management
                    </a>
                </li>
                <li>
                    <a href="javascript:void(0)" id="nav-courses" onclick="navigate('courses')">
                        <i class="fas fa-book"></i> Course Management
                    </a>
                </li>
                <li>
                    <a href="javascript:void(0)" id="nav-attendance" onclick="navigate('attendance')">
                        <i class="fas fa-qrcode"></i> Attendance Records
                    </a>
                </li>
            </ul>
            
            <div style="margin-top: auto; padding: 1.5rem; border-top: 1px solid var(--glass-border);">
                <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;">
                    <div style="width: 32px; height: 32px; border-radius: 50%; background: var(--primary); display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 0.8rem;">
                        <i class="fas fa-user-circle"></i>
                    </div>
                    <div>
                        <p id="user-name-display" style="font-size: 0.875rem; font-weight: 600;">System Admin</p>
                        <p id="user-role-display" style="font-size: 0.75rem; color: var(--text-muted);">LECTURER</p>
                    </div>
                </div>
                <button class="btn btn-danger" style="width: 100%; justify-content: center;" onclick="User.logout()">
                    <i class="fas fa-sign-out-alt"></i> Logout
                </button>
            </div>
            
            <div style="padding: 1rem; text-align: center;">
                <p style="font-size: 0.75rem; color: var(--text-muted);">&copy; 2026 Admin Dashboard</p>
            </div>
        </aside>

        <!-- Main Content Area -->
        <main id="main-content">
            <!-- Content dynamically loaded via app.js -->
        </main>
    </div>

    <!-- UI Interaction Modal -->
    <div id="modal" class="modal">
        <div class="glass modal-content animate-fade-in">
            <h2 id="modal-title" style="margin-bottom: 1.5rem;">Modal Title</h2>
            <form id="modal-form">
                <div id="modal-fields">
                    <!-- Form fields dynamically injected -->
                </div>
                <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 1.5rem;">
                    <button type="button" class="btn btn-ghost" onclick="closeModal()">Cancel</button>
                    <button type="submit" class="btn btn-primary" id="modal-submit">Save Changes</button>
                </div>
            </form>
        </div>
    </div>

    <!-- Load Application Logic -->
    <script src="app.js"></script>
</body>
</html>
