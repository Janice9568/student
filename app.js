// Utility to handle local storage based mock DB
const DB = {
    get: (key) => JSON.parse(localStorage.getItem(`attendance_${key}`)) || [],
    save: (key, data) => localStorage.setItem(`attendance_${key}`, JSON.stringify(data)),
    
    init() {
        if (!localStorage.getItem('attendance_students')) {
            this.save('students', [
                { id: 'S101', name: 'John Doe', intake: 'Sept 2024' },
                { id: 'S102', name: 'Jane Smith', intake: 'Jan 2025' },
                { id: 'S103', name: 'Student Demo', intake: 'Current' }
            ]);
        }
        if (!localStorage.getItem('attendance_courses')) {
            this.save('courses', [
                { code: 'CS101', title: 'Data Structures' },
                { code: 'DS202', title: 'Modern Web Dev' }
            ]);
        }
        if (!localStorage.getItem('attendance_sessions')) {
            this.save('sessions', []);
        }
    }
};

// User identity handling
const User = {
    get: () => JSON.parse(localStorage.getItem('attendance_user')),
    logout: () => {
        // Clear server session first
        fetch('auth_controller.jsp?action=logout')
            .then(() => {
                localStorage.removeItem('attendance_user');
                window.location.href = 'login.jsp'; // Redirect to login JSP now
            });
    },
    checkAuth: () => {
        const user = User.get();
        if (!user) window.location.href = 'login.jsp';
        return user;
    }
};

// State management
const state = {
    activeView: 'dashboard',
    currentSession: null,
    editingItem: null,
    user: null
};

// UI Elements
const els = {
    main: () => document.querySelector('main'),
    modal: () => document.getElementById('modal'),
    modalTitle: () => document.getElementById('modal-title'),
    modalForm: () => document.getElementById('modal-form'),
    modalFields: () => document.getElementById('modal-fields')
};

// Module Logic: Students
const StudentModule = {
    get() { return DB.get('students'); },
    add(student) {
        const students = this.get();
        students.push(student);
        DB.save('students', students);
        this.render();
    },
    update(student) {
        const students = this.get();
        const index = students.findIndex(s => s.id === student.id);
        if (index > -1) {
            students[index] = student;
            DB.save('students', students);
            this.render();
        }
    },
    delete(id) {
        const students = this.get().filter(s => s.id !== id);
        DB.save('students', students);
        this.render();
    },
    render() {
        const students = this.get();
        let html = `
            <header class="animate-fade-in">
                <h1>Student Management</h1>
                <button class="btn btn-primary" onclick="StudentModule.openModal()">+ Add Student</button>
            </header>
            <div class="glass table-container animate-fade-in">
                <table>
                    <thead>
                        <tr>
                            <th>Student ID</th>
                            <th>Name</th>
                            <th>Intake</th>
                            <th style="text-align: right;">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${students.map(s => `
                            <tr>
                                <td>${s.id}</td>
                                <td>${s.name}</td>
                                <td>${s.intake}</td>
                                <td style="text-align: right;">
                                    <button class="btn btn-ghost" onclick="StudentModule.openModal('${s.id}')">Edit</button>
                                    <button class="btn btn-danger" onclick="StudentModule.delete('${s.id}')">Delete</button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
        els.main().innerHTML = html;
    },
    openModal(id = null) {
        state.editingItem = id ? this.get().find(s => s.id === id) : null;
        els.modalTitle().innerText = id ? 'Edit Student' : 'Add New Student';
        els.modalFields().innerHTML = `
            <div class="form-group">
                <label>Student ID</label>
                <input type="text" id="stu-id" value="${state.editingItem?.id || ''}" ${id ? 'readonly' : ''} required>
            </div>
            <div class="form-group">
                <label>Full Name</label>
                <input type="text" id="stu-name" value="${state.editingItem?.name || ''}" required>
            </div>
            <div class="form-group">
                <label>Intake Batch</label>
                <input type="text" id="stu-intake" value="${state.editingItem?.intake || ''}" placeholder="e.g. Sept 2024" required>
            </div>
        `;
        els.modal().style.display = 'flex';
        els.modalForm().onsubmit = (e) => {
            e.preventDefault();
            const student = {
                id: document.getElementById('stu-id').value,
                name: document.getElementById('stu-name').value,
                intake: document.getElementById('stu-intake').value
            };
            if (id) this.update(student);
            else this.add(student);
            closeModal();
        };
    }
};

// Module Logic: Courses
const CourseModule = {
    get() { return DB.get('courses'); },
    add(course) {
        const courses = this.get();
        courses.push(course);
        DB.save('courses', courses);
        this.render();
    },
    update(course) {
        const courses = this.get();
        const index = courses.findIndex(c => c.code === course.code);
        if (index > -1) {
            courses[index] = course;
            DB.save('courses', courses);
            this.render();
        }
    },
    delete(code) {
        const courses = this.get().filter(c => c.code !== code);
        DB.save('courses', courses);
        this.render();
    },
    render() {
        const courses = this.get();
        let html = `
            <header class="animate-fade-in">
                <h1>Course Management</h1>
                <button class="btn btn-primary" onclick="CourseModule.openModal()">+ New Course</button>
            </header>
            <div class="course-grid animate-fade-in">
                ${courses.map(c => `
                    <div class="glass course-card">
                        <span class="course-code">${c.code}</span>
                        <h2>${c.title}</h2>
                        <div class="course-actions">
                            <button class="btn btn-ghost" onclick="CourseModule.openModal('${c.code}')">Edit</button>
                            <button class="btn btn-danger" onclick="CourseModule.delete('${c.code}')">Delete</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        els.main().innerHTML = html;
    },
    openModal(code = null) {
        state.editingItem = code ? this.get().find(c => c.code === code) : null;
        els.modalTitle().innerText = code ? 'Edit Course' : 'Add New Course';
        els.modalFields().innerHTML = `
            <div class="form-group">
                <label>Course Code</label>
                <input type="text" id="course-code" value="${state.editingItem?.code || ''}" ${code ? 'readonly' : ''} required>
            </div>
            <div class="form-group">
                <label>Course Title</label>
                <input type="text" id="course-title" value="${state.editingItem?.title || ''}" required>
            </div>
        `;
        els.modal().style.display = 'flex';
        els.modalForm().onsubmit = (e) => {
            e.preventDefault();
            const course = {
                code: document.getElementById('course-code').value,
                title: document.getElementById('course-title').value
            };
            if (code) this.update(course);
            else this.add(course);
            closeModal();
        };
    }
};

// Module Logic: Attendance Sessions
const AttendanceModule = {
    get() { return DB.get('sessions'); },
    startSession(courseCode) {
        const sessions = this.get();
        const course = CourseModule.get().find(c => c.code === courseCode);
        const newSession = {
            id: Date.now().toString(),
            course: course.title,
            courseCode: course.code,
            date: new Date().toLocaleString(),
            status: 'open',
            qrData: `SESSION_${Date.now()}_${courseCode}`
        };
        sessions.unshift(newSession);
        DB.save('sessions', sessions);
        this.render();
    },
    deleteSession(id) {
        const sessions = this.get().filter(s => s.id !== id);
        DB.save('sessions', sessions);
        this.render();
    },
    toggleSession(id) {
        const sessions = this.get();
        const session = sessions.find(s => s.id === id);
        if (session) {
            session.status = session.status === 'open' ? 'closed' : 'open';
            DB.save('sessions', sessions);
            this.render();
        }
    },
    render() {
        const sessions = this.get();
        const courses = CourseModule.get();
        let html = `
            <header class="animate-fade-in">
                <h1>Attendance Sessions</h1>
                <div style="display:flex; gap:1rem;">
                    <select id="course-select-session" style="width: 200px;">
                        ${courses.map(c => `<option value="${c.code}">${c.title}</option>`).join('')}
                    </select>
                    <button class="btn btn-primary" onclick="AttendanceModule.startSession(document.getElementById('course-select-session').value)">Start Session</button>
                </div>
            </header>
            <div class="course-grid animate-fade-in">
                ${sessions.map(s => `
                    <div class="glass course-card ${s.status === 'open' ? 'session-active' : 'session-closed'}">
                        <span class="course-code">${s.courseCode}</span>
                        <h2>${s.course}</h2>
                        <p style="color: var(--text-muted); font-size: 0.8rem;">${s.date}</p>
                        <div style="margin-top: 1rem; border-top: 1px solid var(--glass-border); padding-top: 1rem;">
                            <span class="badge" style="background: ${s.status === 'open' ? 'rgba(45, 212, 191, 0.2)' : 'rgba(244, 63, 94, 0.2)'}; color: ${s.status === 'open' ? 'var(--secondary)' : 'var(--accent)'}; padding: 0.2rem 0.5rem; border-radius: 0.25rem; font-size: 0.75rem; text-transform: uppercase; font-weight: bold;">
                                ${s.status}
                            </span>
                        </div>
                        <div class="course-actions">
                            ${s.status === 'open' ? `<button class="btn btn-primary" onclick="AttendanceModule.showQR('${s.qrData}')">Project QR</button>` : ''}
                            <button class="btn btn-ghost" onclick="AttendanceModule.toggleSession('${s.id}')">
                                ${s.status === 'open' ? 'Close Session' : 'Re-open'}
                            </button>
                            <button class="btn btn-danger" onclick="AttendanceModule.deleteSession('${s.id}')">Wipe</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        els.main().innerHTML = html;
    },
    showQR(data) {
        els.modalTitle().innerText = 'Scan to Mark Attendance';
        els.modalFields().innerHTML = `
            <div class="qr-container">
                <div id="qr-code-display"></div>
                <p style="text-align: center; color: var(--text-muted);">Session Key: ${data}</p>
            </div>
        `;
        els.modal().style.display = 'flex';
        // Use QRCode library after small delay to ensure element exists
        setTimeout(() => {
            new QRCode(document.getElementById("qr-code-display"), {
                text: data,
                width: 256,
                height: 256,
                colorDark : "#0f172a",
                colorLight : "#ffffff",
                correctLevel : QRCode.CorrectLevel.H
            });
        }, 100);
    }
};

// Navigation
function navigate(view) {
    state.activeView = view;
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
    document.getElementById(`nav-${view}`)?.classList.add('active');
    
    switch(view) {
        case 'dashboard': renderDashboard(); break;
        case 'students': StudentModule.render(); break;
        case 'courses': CourseModule.render(); break;
        case 'attendance': AttendanceModule.render(); break;
        case 'scan': renderScanModule(); break;
    }
}

function renderDashboard() {
    const studentsCount = StudentModule.get().length;
    const coursesCount = CourseModule.get().length;
    const activeSessions = AttendanceModule.get().filter(s => s.status === 'open').length;

    let html = `
        <header class="animate-fade-in">
            <h1>Welcome, ${state.user.name}</h1>
            <p style="color: var(--text-muted)">Your role: <b>${state.user.role.toUpperCase()}</b></p>
        </header>

        ${state.user.role === 'lecturer' ? `
            <div class="stats-grid animate-fade-in">
                <div class="glass stat-card">
                    <h3>Total Students</h3>
                    <div class="value">${studentsCount}</div>
                </div>
                <div class="glass stat-card">
                    <h3>Courses Offered</h3>
                    <div class="value">${coursesCount}</div>
                </div>
                <div class="glass stat-card">
                    <h3>Active Sessions</h3>
                    <div class="value" style="color: var(--secondary)">${activeSessions}</div>
                </div>
            </div>
        ` : `
            <div class="stats-grid animate-fade-in">
                <div class="glass stat-card">
                    <h3>Your Total Attendance</h3>
                    <div class="value">85%</div>
                </div>
                <div class="glass stat-card" onclick="navigate('scan')" style="cursor: pointer; background: var(--primary);">
                    <h3 style="color: white">Ready to Scan</h3>
                    <div class="value" style="color: white"><i class="fas fa-qrcode"></i> Scan Now</div>
                </div>
            </div>
        `}

        <div class="glass table-container animate-fade-in">
            <h2 style="margin-bottom: 1.5rem;">Recent Activity</h2>
            <p style="color: var(--text-muted)">Welcome to the Student Attendance Monitoring System. Use the sidebar to manage your activities.</p>
        </div>
    `;
    els.main().innerHTML = html;
}

function renderScanModule() {
    let html = `
        <header class="animate-fade-in">
            <h1>Attendance Scanner</h1>
        </header>
        <div class="glass table-container animate-fade-in" style="text-align: center; padding: 3rem;">
            <div style="font-size: 4rem; color: var(--primary); margin-bottom: 1rem;">
                <i class="fas fa-camera"></i>
            </div>
            <h2>Scanning Window</h2>
            <p style="color: var(--text-muted); margin-bottom: 2rem;">Point your camera at the lecturer's projector screen to mark your attendance.</p>
            <div style="width: 300px; height: 300px; background: #000; margin: 0 auto; border-radius: 1rem; border: 4px solid var(--glass-border); display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden;">
                <div style="position: absolute; top:0; left:0; width:100%; height:2px; background: var(--secondary); box-shadow: 0 0 15px var(--secondary); animation: scanLine 2s linear infinite;"></div>
                <p style="color: #444; font-size: 0.8rem;">CAMERA VIEW MOCKUP</p>
            </div>
            <button class="btn btn-primary" style="margin-top: 2rem;" onclick="mockScanSuccess()">Simulate Success</button>
        </div>

        <style>
            @keyframes scanLine {
                0% { top: 0; }
                100% { top: 100%; }
            }
        </style>
    `;
    els.main().innerHTML = html;
}

function mockScanSuccess() {
    alert("Success! Your attendance for 'Modern Web Dev' has been recorded.");
    navigate('dashboard');
}

function updateSidebar() {
    const nav = document.querySelector('.nav-links');
    document.getElementById('user-name-display').innerText = state.user.name;
    document.getElementById('user-role-display').innerText = state.user.role.toUpperCase();
    
    if (state.user.role === 'student') {
        nav.innerHTML = `
            <li><a href="javascript:void(0)" id="nav-dashboard" onclick="navigate('dashboard')"><i class="fas fa-th-large"></i> Dashboard</a></li>
            <li><a href="javascript:void(0)" id="nav-scan" onclick="navigate('scan')"><i class="fas fa-qrcode"></i> Scan QR</a></li>
        `;
    }
}

function closeModal() {
    els.modal().style.display = 'none';
    els.modalForm().reset();
}

window.onclick = (e) => {
    if (e.target === els.modal()) closeModal();
};

window.onload = () => {
    state.user = User.checkAuth();
    DB.init();
    updateSidebar();
    navigate('dashboard');
};
