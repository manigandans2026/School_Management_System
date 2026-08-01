// ==================== STATE MANAGEMENT & MOCK DATA ====================

// Default Initial Mock Database
const initialDB = {
    settings: {
        schoolName: "Welcome to the Smart School Management System",
        schoolLogo: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=100&auto=format&fit=crop&q=60",
        academicYear: "2026-2027",
        adminPass: "admin123",
        notifEmail: true,
        notifSms: true
    },
    principal: {
        name: "Dr. Arthur Pendragon",
        email: "principal@apex.edu",
        phone: "9898989898",
        pass: "principal23"
    },
    teachers: [
        { id: "T101", name: "David Miller", email: "david.miller@apex.edu", phone: "9876543210", dept: "Science", qual: "Ph.D. in Physics", subjects: "Physics, Chemistry", active: true, pass: "123" },
        { id: "T102", name: "Sarah Connor", email: "sarah.connor@apex.edu", phone: "9876543211", dept: "Mathematics", qual: "M.Sc. Mathematics", subjects: "Algebra, Calculus", active: true, pass: "123" },
        { id: "T103", name: "Robert Downey", email: "robert.d@apex.edu", phone: "9876543212", dept: "English", qual: "M.A. English Literature", subjects: "English Grammar, Literature", active: false, pass: "123" }
    ],
    students: [
        { id: "S201", name: "Alex Mercer", roll: "21", class: "Class 10", section: "A", parent: "Thomas Mercer", email: "alex.mercer@gmail.com", phone: "8765432101", pass: "123" },
        { id: "S202", name: "Emma Watson", roll: "12", class: "Class 10", section: "B", parent: "Chris Watson", email: "emma.watson@gmail.com", phone: "8765432102", pass: "123" },
        { id: "S203", name: "Bruce Wayne", roll: "01", class: "Class 12", section: "A", parent: "Alfred Pennyworth", email: "bruce.wayne@gmail.com", phone: "8765432103", pass: "123" }
    ],
    parents: [
        { id: "P301", name: "Thomas Mercer", email: "thomas.mercer@gmail.com", phone: "7654321098", student: "Alex Mercer", relationship: "Father", pass: "123" },
        { id: "P302", name: "Chris Watson", email: "chris.watson@gmail.com", phone: "7654321099", student: "Emma Watson", relationship: "Father", pass: "123" },
        { id: "P303", name: "Alfred Pennyworth", email: "alfred.p@gmail.com", phone: "7654321100", student: "Bruce Wayne", relationship: "Guardian", pass: "123" }
    ],
    classes: [
        { className: "Class 10", sections: ["A", "B"], classTeacher: "Sarah Connor" },
        { className: "Class 12", sections: ["A"], classTeacher: "David Miller" }
    ],
    subjects: [
        { name: "Physics", teacher: "David Miller" },
        { name: "Chemistry", teacher: "David Miller" },
        { name: "Algebra", teacher: "Sarah Connor" },
        { name: "Calculus", teacher: "Sarah Connor" },
        { name: "English Literature", teacher: "Robert Downey" }
    ],
    announcements: [
        { id: "A401", title: "Annual Science Exhibition 2026", content: "All classes from 9 to 12 are invited to present their science models on 25th July. Winners will receive cash awards.", recipients: "All", date: "2026-07-08", file: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&auto=format&fit=crop&q=60" },
        { id: "A402", title: "Parent-Teacher Meeting", content: "PTM will be conducted this Saturday from 9:00 AM to 1:00 PM to review performance.", recipients: "Parents", date: "2026-07-09", file: "" }
    ],
    registrations: [
        { name: "Alex Mercer", role: "Student", date: "2026-07-08" },
        { name: "Thomas Mercer", role: "Parent", date: "2026-07-08" },
        { name: "Sarah Connor", role: "Teacher", date: "2026-07-09" }
    ],
    messages: [
        { from: "David Miller", to: "Thomas Mercer", text: "Please complete Worksheet 5 and submit by the due date.", timestamp: "2h ago" },
        { from: "Thomas Mercer", to: "David Miller", text: "Sure, Alex is working on it.", timestamp: "1h ago" }
    ],
    homework: [
        { id: "HW1", title: "Mathematics - Worksheet 5", class: "Class 10", due: "2026-07-20", status: "Pending", subject: "Algebra" },
        { id: "HW2", title: "Science - Project Report", class: "Class 10", due: "2026-07-22", status: "Pending", subject: "Physics" },
        { id: "HW3", title: "English - Essay Writing", class: "Class 10", due: "2026-07-25", status: "Submitted", subject: "English Literature" }
    ],
    examResults: [
        { studentName: "Alex Mercer", examName: "Final Exam 2026", subject: "Mathematics", marks: 85, total: 100, grade: "A", status: "Passed" },
        { studentName: "Alex Mercer", examName: "Final Exam 2026", subject: "Science", marks: 78, total: 100, grade: "B+", status: "Passed" },
        { studentName: "Alex Mercer", examName: "Final Exam 2026", subject: "English", marks: 88, total: 100, grade: "A", status: "Passed" }
    ],
    fees: [
        { studentName: "Alex Mercer", type: "Tuition Fee", due: "2026-07-31", amount: "$120.00", status: "Paid" },
        { studentName: "Alex Mercer", type: "Transport Fee", due: "2026-07-31", amount: "$40.00", status: "Paid" },
        { studentName: "Alex Mercer", type: "Library Fee", due: "2026-07-31", amount: "$20.00", status: "Pending" }
    ],
    materials: [
        { title: "Algebra Lesson notes.pdf", link: "#", date: "2026-07-09" },
        { title: "Physics chapter 2 study notes.pdf", link: "#", date: "2026-07-10" }
    ]
};

// Set this to your Render backend URL (e.g. "https://your-backend.onrender.com") when deploying.
// Leave as empty string for local development or if serving frontend from Express backend directly.
const API_BASE_URL = "https://zenschool-backend.onrender.com"; 

// Initialize db immediately with initialDB so logins work out-of-the-box even if server is offline or slow
let db = initialDB;

async function loadDBFromServer() {
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3500); // 3.5s timeout for remote backend
        
        const response = await fetch(`${API_BASE_URL}/api/db`, { signal: controller.signal });
        clearTimeout(timeoutId);

        if (response.ok) {
            const data = await response.json();
            if (data && data.settings && data.principal) {
                db = data;
                localStorage.setItem("school_db", JSON.stringify(db));
            }
        } else {
            console.warn(`Backend server returned HTTP ${response.status}. Using local mock database.`);
            loadLocalDB();
        }
    } catch (error) {
        console.warn("Could not reach MongoDB server, using local/mock database fallback:", error.message || error);
        loadLocalDB();
    }
    
    // Setup initial session view after db initializes
    const cachedRole = localStorage.getItem("portal_role");
    const cachedId = localStorage.getItem("portal_userid");
    if (cachedRole && cachedId) {
        currentUserRole = cachedRole;
        currentUserSessionId = cachedId;
        displayActivePortal();
    } else {
        showLandingPage();
    }
}

function loadLocalDB() {
    try {
        const cached = localStorage.getItem("school_db");
        if (cached) {
            const parsed = JSON.parse(cached);
            if (parsed && parsed.settings && parsed.principal) {
                db = parsed;
                return;
            }
        }
    } catch (e) {
        console.error("Error reading cached local DB", e);
    }
    db = initialDB;
    localStorage.setItem("school_db", JSON.stringify(db));
}


// Global active session state
let currentUserRole = "";
let currentUserSessionId = "";
let currentChatPartner = "";
let isEditing = false;
let attendanceChartInstance = null;
let userStatsChartInstance = null;

// ==================== APP INITIALIZATION ====================
document.addEventListener("DOMContentLoaded", () => {
    // Load database from MongoDB cloud/local database
    loadDBFromServer();

    // Set up form submission handlers
    document.getElementById("login-form").addEventListener("submit", handleLogin);
    document.getElementById("plan-registration-form").addEventListener("submit", handlePlanRegistration);
    document.getElementById("teacher-form").addEventListener("submit", saveTeacher);
    document.getElementById("student-form").addEventListener("submit", saveStudent);
    document.getElementById("parent-form").addEventListener("submit", saveParent);
    document.getElementById("announcement-form").addEventListener("submit", saveAnnouncement);
    document.getElementById("create-class-form").addEventListener("submit", createClass);
    document.getElementById("create-section-form").addEventListener("submit", createSection);
    document.getElementById("create-subject-form").addEventListener("submit", saveSubject);
    document.getElementById("student-promote-form").addEventListener("submit", promoteStudentAction);
    document.getElementById("general-settings-form").addEventListener("submit", saveGeneralSettings);
    document.getElementById("change-password-form").addEventListener("submit", changePassword);
    document.getElementById("teacher-assignment-form").addEventListener("submit", saveTeacherAssignment);

    // Profile updates
    document.getElementById("parent-profile-update-form").addEventListener("submit", updateParentProfile);
    document.getElementById("teacher-profile-update-form").addEventListener("submit", updateTeacherProfile);

    // Chat sub-form listeners
    document.getElementById("parent-chat-input-form").addEventListener("submit", submitParentChat);
    document.getElementById("teacher-chat-input-form").addEventListener("submit", submitTeacherChat);
    document.getElementById("student-chat-input-form").addEventListener("submit", submitStudentChat);
    document.getElementById("principal-chat-input-form").addEventListener("submit", submitPrincipalChat);

    // Material upload listener
    document.getElementById("teacher-material-form").addEventListener("submit", uploadTeacherMaterial);

    // Setup logout buttons
    document.querySelectorAll(".logout-action-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            handleLogout();
        });
    });

    // Setup sidebar clicks
    setupSidebarActions();

    // Close sidebar when a menu item is clicked (mobile UX)
    document.querySelectorAll(".sidebar-menu li a").forEach(link => {
        link.addEventListener("click", () => {
            if (window.innerWidth <= 768) {
                closeAllSidebars();
            }
        });
    });
});

// ==================== MOBILE SIDEBAR TOGGLE ====================
function toggleSidebar(panelId) {
    const panel = document.getElementById(panelId);
    if (!panel) return;
    const sidebar = panel.querySelector(".sidebar");
    const overlay = document.getElementById("sidebar-overlay");
    if (!sidebar) return;

    const isOpen = sidebar.classList.contains("sidebar-open");
    if (isOpen) {
        sidebar.classList.remove("sidebar-open");
        if (overlay) {
            overlay.classList.remove("active");
        }
    } else {
        // Close any other open sidebar first
        document.querySelectorAll(".sidebar.sidebar-open").forEach(s => s.classList.remove("sidebar-open"));
        sidebar.classList.add("sidebar-open");
        if (overlay) {
            overlay.classList.add("active");
        }
    }
}

function closeAllSidebars() {
    document.querySelectorAll(".sidebar.sidebar-open").forEach(s => s.classList.remove("sidebar-open"));
    const overlay = document.getElementById("sidebar-overlay");
    if (overlay) overlay.classList.remove("active");
}


// ==================== AUTHENTICATION ====================
function handleLogin(e) {
    if (e && e.preventDefault) e.preventDefault();
    
    // Ensure DB is available
    if (!db || !db.settings) {
        loadLocalDB();
    }

    const role = document.getElementById("login-role").value;
    const userRaw = document.getElementById("username").value.trim();
    const userLower = userRaw.toLowerCase();
    const pass = document.getElementById("password").value;
    const errorEl = document.getElementById("login-error-msg");

    let authenticated = false;
    let actualSessionId = userRaw;

    if (role === "admin") {
        const expectedPass = (db.settings && db.settings.adminPass) ? db.settings.adminPass : "admin123";
        if ((userLower === "admin" || userLower === "admin@apex.edu") && pass === expectedPass) {
            authenticated = true;
            actualSessionId = "admin";
        }
    } else if (role === "principal") {
        const principalEmail = (db.principal && db.principal.email) ? db.principal.email.toLowerCase() : "principal@apex.edu";
        const expectedPass = (db.principal && db.principal.pass) ? db.principal.pass : "principal23";
        if ((userLower === "principal" || userLower === principalEmail) && pass === expectedPass) {
            authenticated = true;
            actualSessionId = "principal";
        }
    } else if (role === "teacher") {
        const teachers = db.teachers || [];
        const teacher = teachers.find(t => 
            (t.id.toLowerCase() === userLower || (t.email && t.email.toLowerCase() === userLower)) &&
            (t.pass || "123") === pass &&
            (t.active !== false)
        );
        if (teacher) {
            authenticated = true;
            actualSessionId = teacher.id;
        }
    } else if (role === "student") {
        const students = db.students || [];
        const student = students.find(s => 
            (s.id.toLowerCase() === userLower || (s.email && s.email.toLowerCase() === userLower)) &&
            (s.pass || "123") === pass
        );
        if (student) {
            authenticated = true;
            actualSessionId = student.id;
        }
    } else if (role === "parent") {
        const parents = db.parents || [];
        const parent = parents.find(p => 
            (p.id.toLowerCase() === userLower || (p.email && p.email.toLowerCase() === userLower)) &&
            (p.pass || "123") === pass
        );
        if (parent) {
            authenticated = true;
            actualSessionId = parent.id;
        }
    }

    if (authenticated) {
        if (errorEl) errorEl.style.display = "none";
        currentUserRole = role;
        currentUserSessionId = actualSessionId;
        localStorage.setItem("portal_role", role);
        localStorage.setItem("portal_userid", actualSessionId);
        displayActivePortal();
    } else {
        if (errorEl) errorEl.style.display = "block";
    }
}

// Quick Login Helper for Demo Buttons
function quickFillAndLogin(role, user, pass) {
    const roleSelect = document.getElementById("login-role");
    const userInput = document.getElementById("username");
    const passInput = document.getElementById("password");
    if (roleSelect) roleSelect.value = role;
    if (userInput) userInput.value = user;
    if (passInput) passInput.value = pass;
    
    // Switch view to login container if on landing page
    const landing = document.getElementById("landing-page");
    const loginContainer = document.getElementById("login-container");
    if (landing && loginContainer) {
        landing.classList.add("hidden");
        loginContainer.classList.remove("hidden");
    }
    
    handleLogin({ preventDefault: () => {} });
}

function handleLogout() {
    localStorage.removeItem("portal_role");
    localStorage.removeItem("portal_userid");
    currentUserRole = "";
    currentUserSessionId = "";
    showLandingPage();
}

function showLandingPage() {
    document.getElementById("landing-container").classList.remove("hidden");
    document.getElementById("login-container").classList.add("hidden");
    document.getElementById("admin-panel").classList.add("hidden");
    document.getElementById("parent-panel").classList.add("hidden");
    document.getElementById("teacher-panel").classList.add("hidden");
    document.getElementById("student-panel").classList.add("hidden");
    document.getElementById("principal-panel").classList.add("hidden");
}

function showLoginPanel() {
    document.getElementById("landing-container").classList.add("hidden");
    document.getElementById("login-container").classList.remove("hidden");
    document.getElementById("admin-panel").classList.add("hidden");
    document.getElementById("parent-panel").classList.add("hidden");
    document.getElementById("teacher-panel").classList.add("hidden");
    document.getElementById("student-panel").classList.add("hidden");
    document.getElementById("principal-panel").classList.add("hidden");
    applySchoolSettingsToLogin();
}

function openPlanRegistrationModal(plan) {
    document.getElementById("chosen-plan-hidden").value = plan;
    document.getElementById("plan-modal-title").innerText = `Register for ${plan} Plan`;
    document.getElementById("plan-registration-form").reset();
    document.getElementById("plan-registration-form").classList.remove("hidden");
    document.getElementById("plan-registration-success").classList.add("hidden");
    
    // Hide message field for Basic/Standard, show for Premium/Contact
    const msgGroup = document.getElementById("reg-message-group");
    if (plan === "Premium") {
        msgGroup.classList.remove("hidden");
        document.getElementById("reg-submit-btn").innerText = "Submit Sales Request";
    } else {
        msgGroup.classList.add("hidden");
        document.getElementById("reg-submit-btn").innerText = "Register Now";
    }
    
    document.getElementById("plan-registration-modal").classList.remove("hidden");
}

function closePlanRegistrationModal() {
    document.getElementById("plan-registration-modal").classList.add("hidden");
}

function handlePlanRegistration(e) {
    e.preventDefault();
    const plan = document.getElementById("chosen-plan-hidden").value;
    const schoolName = document.getElementById("reg-school-name").value.trim();
    const contactName = document.getElementById("reg-contact-name").value.trim();
    const email = document.getElementById("reg-email").value.trim();
    const phone = document.getElementById("reg-phone").value.trim();
    const message = document.getElementById("reg-message").value.trim();
    
    // Save to database registrations
    db.registrations.unshift({
        name: `${schoolName} (${contactName})`,
        role: `Plan: ${plan}`,
        date: new Date().toISOString().split("T")[0]
    });
    saveDB();
    
    // Show success view
    document.getElementById("success-plan-name").innerText = plan;
    document.getElementById("plan-registration-form").classList.add("hidden");
    document.getElementById("plan-registration-success").classList.remove("hidden");
    
    // If admin is active, render recent registrations
    if (currentUserRole === "admin") {
        renderAdminDashboard();
    }
}

function applySchoolSettingsToLogin() {
    if (db && db.settings) {
        document.getElementById("login-school-name").innerText = db.settings.schoolName;
    }
}

// Save DB state
async function saveDB() {
    localStorage.setItem("school_db", JSON.stringify(db));
    try {
        await fetch(`${API_BASE_URL}/api/db`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(db)
        });
    } catch (error) {
        console.error("Failed to save database to MongoDB server:", error);
    }
}

// ==================== SIDEBAR ACTIONS & NAV ROUTING ====================
function setupSidebarActions() {
    document.querySelectorAll(".sidebar-menu li[data-target]").forEach(menuItem => {
        menuItem.addEventListener("click", (e) => {
            e.preventDefault();
            const role = menuItem.getAttribute("data-role") || "admin";
            const target = menuItem.getAttribute("data-target");

            if (role === "admin") {
                switchSection(target);
            } else if (role === "parent") {
                switchParentPortalSection(target);
            } else if (role === "teacher") {
                switchTeacherPortalSection(target);
            } else if (role === "student") {
                switchStudentPortalSection(target);
            } else if (role === "principal") {
                switchPrincipalPortalSection(target);
            }
        });
    });
}

function displayActivePortal() {
    applySchoolSettingsToLogin();
    
    // Hide all panels
    document.getElementById("landing-container").classList.add("hidden");
    document.getElementById("login-container").classList.add("hidden");
    document.getElementById("admin-panel").classList.add("hidden");
    document.getElementById("parent-panel").classList.add("hidden");
    document.getElementById("teacher-panel").classList.add("hidden");
    document.getElementById("student-panel").classList.add("hidden");
    document.getElementById("principal-panel").classList.add("hidden");

    if (currentUserRole === "admin") {
        document.getElementById("admin-panel").classList.remove("hidden");
        // Apply admin static headers
        document.getElementById("sidebar-school-name").innerText = db.settings.schoolName;
        document.querySelectorAll(".current-academic-year-txt").forEach(el => el.innerText = db.settings.academicYear);
        document.querySelectorAll(".school-logo-img-src").forEach(el => el.src = db.settings.schoolLogo);
        switchSection("dashboard");
    } else if (currentUserRole === "parent") {
        document.getElementById("parent-panel").classList.remove("hidden");
        switchParentPortalSection("parent-dashboard");
    } else if (currentUserRole === "teacher") {
        document.getElementById("teacher-panel").classList.remove("hidden");
        switchTeacherPortalSection("teacher-dashboard");
    } else if (currentUserRole === "student") {
        document.getElementById("student-panel").classList.remove("hidden");
        switchStudentPortalSection("student-dashboard");
    } else if (currentUserRole === "principal") {
        document.getElementById("principal-panel").classList.remove("hidden");
        switchPrincipalPortalSection("principal-dashboard");
    }
}

// ==================== ADMIN PORTAL ROUTER ====================
function switchSection(targetSection) {
    document.querySelectorAll(".sidebar-menu li").forEach(li => {
        if (!li.getAttribute("data-role")) {
            li.classList.remove("active");
            if (li.getAttribute("data-target") === targetSection) {
                li.classList.add("active");
            }
        }
    });

    document.querySelectorAll(".page-title-label").forEach(el => el.innerText = targetSection.charAt(0).toUpperCase() + targetSection.slice(1));

    document.querySelectorAll("#admin-panel .content-section").forEach(sec => sec.classList.add("hidden"));
    document.getElementById(`view-${targetSection}`).classList.remove("hidden");

    if (targetSection === "dashboard") {
        renderAdminDashboard();
    } else if (targetSection === "teachers") {
        renderTeachers();
    } else if (targetSection === "students") {
        renderStudents();
    } else if (targetSection === "parents") {
        renderParents();
    } else if (targetSection === "classes") {
        renderClasses();
    } else if (targetSection === "subjects") {
        renderSubjects();
    } else if (targetSection === "announcements") {
        renderAnnouncements();
    } else if (targetSection === "settings") {
        applySettingsToDOM();
    }
}

// ==================== PARENT PORTAL ROUTER ====================
function switchParentPortalSection(target) {
    document.querySelectorAll(".sidebar-parent li").forEach(li => {
        li.classList.remove("active");
        if (li.getAttribute("data-target") === target) {
            li.classList.add("active");
        }
    });

    document.getElementById("parent-title").innerText = target.replace("parent-", "").toUpperCase();
    document.querySelectorAll(".parent-view-sec").forEach(sec => sec.classList.add("hidden"));
    document.getElementById(`view-${target}`).classList.remove("hidden");

    const parent = db.parents.find(p => p.id === currentUserSessionId);
    if (!parent) return;

    document.getElementById("parent-profile-name").innerText = parent.name;

    if (target === "parent-dashboard") {
        renderParentDashboard(parent);
    } else if (target === "parent-announcements") {
        renderParentAnnouncements();
    } else if (target === "parent-messages") {
        renderParentMessages(parent);
    } else if (target === "parent-attendance") {
        renderParentAttendance(parent);
    } else if (target === "parent-assignments") {
        renderParentAssignments(parent);
    } else if (target === "parent-results") {
        renderParentResults(parent);
    } else if (target === "parent-fees") {
        renderParentFees(parent);
    } else if (target === "parent-profile") {
        document.getElementById("parent-prof-name").value = parent.name;
        document.getElementById("parent-prof-email").value = parent.email;
        document.getElementById("parent-prof-phone").value = parent.phone;
    }
}

// ==================== TEACHER PORTAL ROUTER ====================
function switchTeacherPortalSection(target) {
    document.querySelectorAll(".sidebar-teacher li").forEach(li => {
        li.classList.remove("active");
        if (li.getAttribute("data-target") === target) {
            li.classList.add("active");
        }
    });

    document.getElementById("teacher-title").innerText = target.replace("teacher-", "").toUpperCase();
    document.querySelectorAll(".teacher-view-sec").forEach(sec => sec.classList.add("hidden"));
    document.getElementById(`view-${target}`).classList.remove("hidden");

    const teacher = db.teachers.find(t => t.id === currentUserSessionId);
    if (!teacher) return;

    document.getElementById("teacher-profile-name").innerText = teacher.name;

    if (target === "teacher-dashboard") {
        renderTeacherDashboard();
    } else if (target === "teacher-classes") {
        renderTeacherClasses(teacher);
    } else if (target === "teacher-students") {
        renderTeacherStudents(teacher);
    } else if (target === "teacher-attendance") {
        renderTeacherAttendanceSetup(teacher);
    } else if (target === "teacher-assignments") {
        renderTeacherAssignments(teacher);
    } else if (target === "teacher-materials") {
        renderTeacherMaterials();
    } else if (target === "teacher-announcements") {
        renderTeacherAnnouncements();
    } else if (target === "teacher-messages") {
        renderTeacherMessages(teacher);
    } else if (target === "teacher-profile") {
        document.getElementById("teacher-prof-id").value = teacher.id;
        document.getElementById("teacher-prof-name").value = teacher.name;
        document.getElementById("teacher-prof-email").value = teacher.email;
        document.getElementById("teacher-prof-phone").value = teacher.phone;
    }
}

// ==================== STUDENT PORTAL ROUTER ====================
function switchStudentPortalSection(target) {
    document.querySelectorAll(".sidebar-student li").forEach(li => {
        li.classList.remove("active");
        if (li.getAttribute("data-target") === target) {
            li.classList.add("active");
        }
    });

    document.getElementById("student-title").innerText = target.replace("student-", "").toUpperCase();
    document.querySelectorAll(".student-view-sec").forEach(sec => sec.classList.add("hidden"));
    document.getElementById(`view-${target}`).classList.remove("hidden");

    const student = db.students.find(s => s.id === currentUserSessionId);
    if (!student) return;

    document.getElementById("student-profile-name").innerText = student.name;

    if (target === "student-dashboard") {
        renderStudentDashboard(student);
    } else if (target === "student-homework") {
        renderStudentHomework(student);
    } else if (target === "student-assignments") {
        renderStudentAssignments(student);
    } else if (target === "student-materials") {
        renderStudentMaterialsList();
    } else if (target === "student-announcements") {
        renderStudentAnnouncements();
    } else if (target === "student-messages") {
        renderStudentMessages(student);
    }
}

// ==================== PRINCIPAL PORTAL ROUTER ====================
function switchPrincipalPortalSection(target) {
    document.querySelectorAll(".sidebar-principal li").forEach(li => {
        li.classList.remove("active");
        if (li.getAttribute("data-target") === target) {
            li.classList.add("active");
        }
    });

    document.getElementById("principal-title").innerText = target.replace("principal-", "").toUpperCase();
    document.querySelectorAll(".principal-view-sec").forEach(sec => sec.classList.add("hidden"));
    document.getElementById(`view-${target}`).classList.remove("hidden");

    document.getElementById("principal-profile-name").innerText = db.principal.name;

    if (target === "principal-dashboard") {
        renderPrincipalDashboard();
    } else if (target === "principal-announcements") {
        renderPrincipalAnnouncements();
    } else if (target === "principal-messages") {
        renderPrincipalMessages();
    }
}

// ==================== ADMIN PORTAL FUNCTIONS ====================
function renderAdminDashboard() {
    document.getElementById("dash-total-teachers").innerText = db.teachers.length;
    document.getElementById("dash-total-students").innerText = db.students.length;
    document.getElementById("dash-total-parents").innerText = db.parents.length;
    document.getElementById("dash-total-classes").innerText = db.classes.length;

    // Recent announcements
    const listAnnounceEl = document.getElementById("dash-recent-announcements");
    listAnnounceEl.innerHTML = "";
    db.announcements.slice(0, 3).forEach(ann => {
        const item = document.createElement("div");
        item.className = "list-item";
        item.innerHTML = `
            <div class="list-item-avatar"><i class="fa-solid fa-bullhorn"></i></div>
            <div class="list-item-details">
                <div class="list-item-title">${ann.title}</div>
                <div class="list-item-subtitle">${ann.content.substring(0, 50)}...</div>
            </div>
            <div class="list-item-meta">${ann.date}</div>
        `;
        listAnnounceEl.appendChild(item);
    });

    // Recent registrations
    const listRegEl = document.getElementById("dash-recent-registrations");
    listRegEl.innerHTML = "";
    db.registrations.slice(0, 4).forEach(reg => {
        const item = document.createElement("div");
        item.className = "list-item";
        item.innerHTML = `
            <div class="list-item-avatar">${reg.name.charAt(0)}</div>
            <div class="list-item-details">
                <div class="list-item-title">${reg.name}</div>
                <div class="list-item-subtitle">${reg.role}</div>
            </div>
            <div class="list-item-meta">${reg.date}</div>
        `;
        listRegEl.appendChild(item);
    });

    initDashboardCharts();
}

function initDashboardCharts() {
    const ctxAttendance = document.getElementById("attendanceChart").getContext("2d");
    if (attendanceChartInstance) attendanceChartInstance.destroy();
    attendanceChartInstance = new Chart(ctxAttendance, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
            datasets: [{
                label: 'Attendance Rate (%)',
                data: [96, 94, 98, 95, 93],
                borderColor: '#a855f7',
                backgroundColor: 'rgba(168, 85, 247, 0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: { y: { min: 80, max: 100 } }
        }
    });

    const ctxUser = document.getElementById("userStatsChart").getContext("2d");
    if (userStatsChartInstance) userStatsChartInstance.destroy();
    userStatsChartInstance = new Chart(ctxUser, {
        type: 'bar',
        data: {
            labels: ['Teachers', 'Students', 'Parents'],
            datasets: [{
                label: 'Registered Counts',
                data: [db.teachers.length, db.students.length, db.parents.length],
                backgroundColor: ['#6366f1', '#0ea5e9', '#ec4899']
            }]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });
}

// Teachers List CRUD
function renderTeachers() {
    const tableBody = document.getElementById("teachers-table-body");
    tableBody.innerHTML = "";
    const query = document.getElementById("search-teacher-input").value.toLowerCase();
    
    db.teachers.forEach(teacher => {
        if (query && !teacher.name.toLowerCase().includes(query) && 
            !teacher.id.toLowerCase().includes(query) && 
            !teacher.dept.toLowerCase().includes(query)) return;

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${teacher.id}</td>
            <td><strong>${teacher.name}</strong></td>
            <td>${teacher.email}</td>
            <td>${teacher.phone}</td>
            <td>${teacher.dept}</td>
            <td>${teacher.qual}</td>
            <td>${teacher.subjects || 'None'}</td>
            <td><span class="badge ${teacher.active ? 'badge-success' : 'badge-danger'}">${teacher.active ? 'Active' : 'Inactive'}</span></td>
            <td>
                <div style="display: flex; gap: 0.3rem;">
                    <button class="btn btn-outline btn-sm btn-icon-only" onclick="editTeacher('${teacher.id}')"><i class="fa-solid fa-pen"></i></button>
                    <button class="btn btn-outline btn-sm btn-icon-only" onclick="toggleTeacherStatus('${teacher.id}')"><i class="fa-solid fa-power-off"></i></button>
                    <button class="btn btn-danger btn-sm btn-icon-only" onclick="deleteTeacher('${teacher.id}')"><i class="fa-solid fa-trash"></i></button>
                </div>
            </td>
        `;
        tableBody.appendChild(tr);
    });
}
document.getElementById("search-teacher-input").addEventListener("input", renderTeachers);

function openTeacherModal() {
    isEditing = false;
    document.getElementById("teacher-modal-title").innerText = "Add New Teacher";
    document.getElementById("teacher-form").reset();
    document.getElementById("teacher-id").disabled = false;
    document.getElementById("teacher-modal").classList.remove("hidden");
}
function closeTeacherModal() { document.getElementById("teacher-modal").classList.add("hidden"); }

function saveTeacher(e) {
    e.preventDefault();
    const id = document.getElementById("teacher-id").value.trim();
    const name = document.getElementById("teacher-name").value.trim();
    const email = document.getElementById("teacher-email").value.trim();
    const phone = document.getElementById("teacher-phone").value.trim();
    const dept = document.getElementById("teacher-dept").value.trim();
    const qual = document.getElementById("teacher-qual").value.trim();
    const pass = document.getElementById("teacher-pass").value;
    const subjects = document.getElementById("teacher-subjects").value.trim();

    if (isEditing) {
        const teacher = db.teachers.find(t => t.id === id);
        if (teacher) {
            teacher.name = name;
            teacher.email = email;
            teacher.phone = phone;
            teacher.dept = dept;
            teacher.qual = qual;
            teacher.pass = pass;
            teacher.subjects = subjects;
        }
    } else {
        if (db.teachers.some(t => t.id === id)) { alert("Teacher ID already exists!"); return; }
        db.teachers.push({ id, name, email, phone, dept, qual, pass, subjects, active: true });
        db.registrations.unshift({ name, role: "Teacher", date: new Date().toISOString().split("T")[0] });
    }
    saveDB();
    closeTeacherModal();
    renderTeachers();
}

function editTeacher(id) {
    const teacher = db.teachers.find(t => t.id === id);
    if (!teacher) return;
    isEditing = true;
    document.getElementById("teacher-modal-title").innerText = "Edit Teacher Details";
    document.getElementById("teacher-id").value = teacher.id;
    document.getElementById("teacher-id").disabled = true;
    document.getElementById("teacher-name").value = teacher.name;
    document.getElementById("teacher-email").value = teacher.email;
    document.getElementById("teacher-phone").value = teacher.phone;
    document.getElementById("teacher-dept").value = teacher.dept;
    document.getElementById("teacher-qual").value = teacher.qual;
    document.getElementById("teacher-pass").value = teacher.pass;
    document.getElementById("teacher-subjects").value = teacher.subjects || "";
    document.getElementById("teacher-modal").classList.remove("hidden");
}

function toggleTeacherStatus(id) {
    const teacher = db.teachers.find(t => t.id === id);
    if (teacher) {
        teacher.active = !teacher.active;
        saveDB();
        renderTeachers();
    }
}

function deleteTeacher(id) {
    if (confirm("Delete teacher record?")) {
        db.teachers = db.teachers.filter(t => t.id !== id);
        saveDB();
        renderTeachers();
    }
}

// Students List CRUD
function renderStudents() {
    const tableBody = document.getElementById("students-table-body");
    tableBody.innerHTML = "";
    const query = document.getElementById("search-student-input").value.toLowerCase();

    db.students.forEach(student => {
        if (query && !student.name.toLowerCase().includes(query) && 
            !student.id.toLowerCase().includes(query) && 
            !student.class.toLowerCase().includes(query)) return;

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${student.id}</td>
            <td><strong>${student.name}</strong></td>
            <td>${student.roll}</td>
            <td>${student.class}</td>
            <td>${student.section}</td>
            <td>${student.parent}</td>
            <td>${student.email}</td>
            <td>${student.phone}</td>
            <td>
                <div style="display: flex; gap: 0.3rem;">
                    <button class="btn btn-outline btn-sm btn-icon-only" onclick="viewStudentProfile('${student.id}')"><i class="fa-solid fa-eye"></i></button>
                    <button class="btn btn-outline btn-sm btn-icon-only" onclick="editStudent('${student.id}')"><i class="fa-solid fa-pen"></i></button>
                    <button class="btn btn-danger btn-sm btn-icon-only" onclick="deleteStudent('${student.id}')"><i class="fa-solid fa-trash"></i></button>
                </div>
            </td>
        `;
        tableBody.appendChild(tr);
    });
}
document.getElementById("search-student-input").addEventListener("input", renderStudents);

function openStudentModal() {
    isEditing = false;
    document.getElementById("student-modal-title").innerText = "Add New Student";
    document.getElementById("student-form").reset();
    document.getElementById("student-id").disabled = false;
    populateClassDropdown("student-class");
    populateSectionDropdown("student-section", "");
    document.getElementById("student-class").addEventListener("change", (e) => populateSectionDropdown("student-section", e.target.value));
    document.getElementById("student-modal").classList.remove("hidden");
}
function closeStudentModal() { document.getElementById("student-modal").classList.add("hidden"); }

function saveStudent(e) {
    e.preventDefault();
    const id = document.getElementById("student-id").value.trim();
    const name = document.getElementById("student-name").value.trim();
    const roll = document.getElementById("student-roll").value.trim();
    const className = document.getElementById("student-class").value;
    const section = document.getElementById("student-section").value;
    const parent = document.getElementById("student-parent").value.trim();
    const email = document.getElementById("student-email").value.trim();
    const phone = document.getElementById("student-phone").value.trim();

    if (isEditing) {
        const student = db.students.find(s => s.id === id);
        if (student) {
            student.name = name;
            student.roll = roll;
            student.class = className;
            student.section = section;
            student.parent = parent;
            student.email = email;
            student.phone = phone;
        }
    } else {
        if (db.students.some(s => s.id === id)) { alert("Student ID already exists!"); return; }
        db.students.push({ id, name, roll, class: className, section, parent, email, phone });
        db.registrations.unshift({ name, role: "Student", date: new Date().toISOString().split("T")[0] });
    }
    saveDB();
    closeStudentModal();
    renderStudents();
}

function editStudent(id) {
    const student = db.students.find(s => s.id === id);
    if (!student) return;
    isEditing = true;
    document.getElementById("student-modal-title").innerText = "Edit Student Details";
    document.getElementById("student-id").value = student.id;
    document.getElementById("student-id").disabled = true;
    document.getElementById("student-name").value = student.name;
    document.getElementById("student-roll").value = student.roll;
    document.getElementById("student-parent").value = student.parent;
    document.getElementById("student-email").value = student.email;
    document.getElementById("student-phone").value = student.phone;

    populateClassDropdown("student-class", student.class);
    populateSectionDropdown("student-section", student.class, student.section);
    document.getElementById("student-modal").classList.remove("hidden");
}

function deleteStudent(id) {
    if (confirm("Delete student record?")) {
        db.students = db.students.filter(s => s.id !== id);
        saveDB();
        renderStudents();
    }
}

function viewStudentProfile(id) {
    const student = db.students.find(s => s.id === id);
    if (!student) return;
    document.getElementById("student-profile-details").innerHTML = `
        <div class="profile-field"><strong>Student ID</strong> <span>${student.id}</span></div>
        <div class="profile-field"><strong>Full Name</strong> <span>${student.name}</span></div>
        <div class="profile-field"><strong>Roll Number</strong> <span>${student.roll}</span></div>
        <div class="profile-field"><strong>Class</strong> <span>${student.class}</span></div>
        <div class="profile-field"><strong>Section</strong> <span>${student.section}</span></div>
        <div class="profile-field"><strong>Parent Name</strong> <span>${student.parent}</span></div>
    `;
    document.getElementById("student-profile-modal").classList.remove("hidden");
}
function closeStudentProfileModal() { document.getElementById("student-profile-modal").classList.add("hidden"); }

function populateClassDropdown(elId, selectedVal = "") {
    const select = document.getElementById(elId);
    select.innerHTML = '<option value="">Select Class</option>';
    db.classes.forEach(c => {
        const opt = document.createElement("option");
        opt.value = c.className; opt.innerText = c.className;
        if (c.className === selectedVal) opt.selected = true;
        select.appendChild(opt);
    });
}
function populateSectionDropdown(elId, className, selectedVal = "") {
    const select = document.getElementById(elId);
    select.innerHTML = '<option value="">Select Section</option>';
    const cls = db.classes.find(c => c.className === className);
    if (cls) {
        cls.sections.forEach(s => {
            const opt = document.createElement("option");
            opt.value = s; opt.innerText = s;
            if (s === selectedVal) opt.selected = true;
            select.appendChild(opt);
        });
    }
}

// Student Promotion logic
function openPromoteModal(id) {
    const student = db.students.find(s => s.id === id);
    if (!student) return;
    document.getElementById("promote-student-id").value = student.id;
    document.getElementById("promote-student-name").innerText = student.name;
    populateClassDropdown("promote-class", student.class);
    populateSectionDropdown("promote-section", student.class, student.section);
    document.getElementById("student-promote-modal").classList.remove("hidden");
}
function closeStudentPromoteModal() { document.getElementById("student-promote-modal").classList.add("hidden"); }
function promoteStudentAction(e) {
    e.preventDefault();
    const id = document.getElementById("promote-student-id").value;
    const nextClass = document.getElementById("promote-class").value;
    const nextSection = document.getElementById("promote-section").value;

    const student = db.students.find(s => s.id === id);
    if (student) {
        student.class = nextClass;
        student.section = nextSection;
        saveDB();
        alert(`${student.name} promoted.`);
        closeStudentPromoteModal();
        renderStudents();
    }
}

// Parents CRUD
function renderParents() {
    const tableBody = document.getElementById("parents-table-body");
    tableBody.innerHTML = "";
    const query = document.getElementById("search-parent-input").value.toLowerCase();
    db.parents.forEach(p => {
        if (query && !p.name.toLowerCase().includes(query) && !p.student.toLowerCase().includes(query)) return;
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${p.id}</td>
            <td><strong>${p.name}</strong></td>
            <td>${p.email}</td>
            <td>${p.phone}</td>
            <td>${p.student}</td>
            <td>${p.relationship}</td>
            <td>
                <div style="display: flex; gap: 0.3rem;">
                    <button class="btn btn-outline btn-sm btn-icon-only" onclick="editParent('${p.id}')"><i class="fa-solid fa-pen"></i></button>
                    <button class="btn btn-danger btn-sm btn-icon-only" onclick="deleteParent('${p.id}')"><i class="fa-solid fa-trash"></i></button>
                </div>
            </td>
        `;
        tableBody.appendChild(tr);
    });
}
document.getElementById("search-parent-input").addEventListener("input", renderParents);

function openParentModal() {
    isEditing = false;
    document.getElementById("parent-modal-title").innerText = "Add New Parent";
    document.getElementById("parent-form").reset();
    document.getElementById("parent-id").disabled = false;
    const studentSelect = document.getElementById("parent-student");
    studentSelect.innerHTML = '<option value="">Link Student</option>';
    db.students.forEach(s => {
        const opt = document.createElement("option");
        opt.value = s.name; opt.innerText = s.name;
        studentSelect.appendChild(opt);
    });
    document.getElementById("parent-modal").classList.remove("hidden");
}
function closeParentModal() { document.getElementById("parent-modal").classList.add("hidden"); }

function saveParent(e) {
    e.preventDefault();
    const id = document.getElementById("parent-id").value.trim();
    const name = document.getElementById("parent-name").value.trim();
    const email = document.getElementById("parent-email").value.trim();
    const phone = document.getElementById("parent-phone").value.trim();
    const student = document.getElementById("parent-student").value;
    const relationship = document.getElementById("parent-relationship").value;

    if (isEditing) {
        const p = db.parents.find(parent => parent.id === id);
        if (p) {
            p.name = name; p.email = email; p.phone = phone;
            p.student = student; p.relationship = relationship;
        }
    } else {
        if (db.parents.some(p => p.id === id)) { alert("Parent ID already exists!"); return; }
        db.parents.push({ id, name, email, phone, student, relationship, pass: "pass123" });
        db.registrations.unshift({ name, role: "Parent", date: new Date().toISOString().split("T")[0] });
    }
    saveDB();
    closeParentModal();
    renderParents();
}

function editParent(id) {
    const parent = db.parents.find(p => p.id === id);
    if (!parent) return;
    isEditing = true;
    document.getElementById("parent-modal-title").innerText = "Edit Parent Details";
    document.getElementById("parent-id").value = parent.id;
    document.getElementById("parent-id").disabled = true;
    document.getElementById("parent-name").value = parent.name;
    document.getElementById("parent-email").value = parent.email;
    document.getElementById("parent-phone").value = parent.phone;

    const studentSelect = document.getElementById("parent-student");
    studentSelect.innerHTML = '<option value="">Link Student</option>';
    db.students.forEach(s => {
        const opt = document.createElement("option");
        opt.value = s.name; opt.innerText = s.name;
        if (s.name === parent.student) opt.selected = true;
        studentSelect.appendChild(opt);
    });
    document.getElementById("parent-relationship").value = parent.relationship;
    document.getElementById("parent-modal").classList.remove("hidden");
}

function deleteParent(id) {
    if (confirm("Delete parent record?")) {
        db.parents = db.parents.filter(p => p.id !== id);
        saveDB();
        renderParents();
    }
}

// Classes CRUD
function renderClasses() {
    populateClassDropdown("section-class-select");
    const tableBody = document.getElementById("classes-table-body");
    tableBody.innerHTML = "";
    db.classes.forEach(cls => {
        cls.sections.forEach(sec => {
            const strength = db.students.filter(s => s.class === cls.className && s.section === sec).length;
            const assigned = db.students.filter(s => s.class === cls.className && s.section === sec).map(s => s.name).join(", ") || "None";
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td><strong>${cls.className} - ${sec}</strong></td>
                <td>${cls.classTeacher || 'Not Assigned'}</td>
                <td><span class="badge badge-success">${strength} Students</span></td>
                <td><small>${assigned}</small></td>
                <td><button class="btn btn-outline btn-sm" onclick="assignClassTeacherPrompt('${cls.className}')">Assign Teacher</button></td>
            `;
            tableBody.appendChild(tr);
        });
    });
}
function createClass(e) {
    e.preventDefault();
    const name = document.getElementById("new-class-name").value.trim();
    if (db.classes.some(c => c.className.toLowerCase() === name.toLowerCase())) { alert("Class exists!"); return; }
    db.classes.push({ className: name, sections: ["A"], classTeacher: "" });
    saveDB();
    document.getElementById("new-class-name").value = "";
    renderClasses();
}
function createSection(e) {
    e.preventDefault();
    const className = document.getElementById("section-class-select").value;
    const sectionName = document.getElementById("new-section-name").value.trim().toUpperCase();
    const cls = db.classes.find(c => c.className === className);
    if (cls) {
        if (cls.sections.includes(sectionName)) { alert("Section exists!"); return; }
        cls.sections.push(sectionName);
        saveDB();
        document.getElementById("new-section-name").value = "";
        renderClasses();
    }
}
function assignClassTeacherPrompt(className) {
    const cls = db.classes.find(c => c.className === className);
    if (!cls) return;
    const selection = prompt(`Assign Class Teacher for ${className}:`, cls.classTeacher);
    if (selection !== null) {
        cls.classTeacher = selection;
        saveDB();
        renderClasses();
    }
}

// Subjects CRUD
function renderSubjects() {
    const select = document.getElementById("subject-teacher-select");
    select.innerHTML = '<option value="">Assign Teacher</option>';
    db.teachers.forEach(t => {
        const opt = document.createElement("option");
        opt.value = t.name; opt.innerText = t.name;
        select.appendChild(opt);
    });
    const tableBody = document.getElementById("subjects-table-body");
    tableBody.innerHTML = "";
    db.subjects.forEach((sub, idx) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${sub.name}</strong></td>
            <td>${sub.teacher || 'Unassigned'}</td>
            <td><button class="btn btn-danger btn-sm" onclick="deleteSubject(${idx})">Delete</button></td>
        `;
        tableBody.appendChild(tr);
    });
}
function saveSubject(e) {
    e.preventDefault();
    const name = document.getElementById("new-subject-name").value.trim();
    const teacher = document.getElementById("subject-teacher-select").value;
    db.subjects.push({ name, teacher });
    saveDB();
    document.getElementById("new-subject-name").value = "";
    renderSubjects();
}
function deleteSubject(idx) {
    db.subjects.splice(idx, 1);
    saveDB();
    renderSubjects();
}

// Announcements CRUD
function renderAnnouncements() {
    const listEl = document.getElementById("announcements-list");
    listEl.innerHTML = "";
    db.announcements.forEach(ann => {
        const box = document.createElement("div");
        box.className = "glass-card announcement-box";
        box.innerHTML = `
            <div>
                <span class="badge badge-success announce-badge">To: ${ann.recipients}</span>
                <h4>${ann.title}</h4>
                <p>${ann.content}</p>
                ${ann.file ? `<div class="announcement-media-preview"><img src="${ann.file}"></div>` : ""}
            </div>
            <div class="announcement-meta">
                <span><i class="fa-solid fa-calendar"></i> ${ann.date}</span>
                <button class="btn btn-danger btn-sm btn-icon-only" onclick="deleteAnnouncement('${ann.id}')"><i class="fa-solid fa-trash"></i></button>
            </div>
        `;
        listEl.appendChild(box);
    });
}

function openAnnouncementModal() {
    isEditing = false;
    document.getElementById("announcement-modal-title").innerText = "Publish Announcement";
    document.getElementById("announcement-form").reset();
    document.getElementById("announcement-modal").classList.remove("hidden");
}
function closeAnnouncementModal() { document.getElementById("announcement-modal").classList.add("hidden"); }

function saveAnnouncement(e) {
    e.preventDefault();
    const title = document.getElementById("announcement-title").value.trim();
    const content = document.getElementById("announcement-content").value.trim();
    const recipients = document.getElementById("announcement-recipients").value;
    const file = document.getElementById("announcement-file").value.trim();
    const id = 'A' + Math.floor(Math.random()*1000);
    db.announcements.unshift({ id, title, content, recipients, file, date: new Date().toISOString().split("T")[0] });
    saveDB();
    closeAnnouncementModal();
    renderAnnouncements();
}

function deleteAnnouncement(id) {
    db.announcements = db.announcements.filter(a => a.id !== id);
    saveDB();
    renderAnnouncements();
}

// Settings
function applySettingsToDOM() {
    document.getElementById("setting-school-name").value = db.settings.schoolName;
    document.getElementById("setting-school-logo").value = db.settings.schoolLogo;
    document.getElementById("setting-academic-year").value = db.settings.academicYear;
}
function saveGeneralSettings(e) {
    e.preventDefault();
    db.settings.schoolName = document.getElementById("setting-school-name").value.trim();
    db.settings.schoolLogo = document.getElementById("setting-school-logo").value.trim();
    db.settings.academicYear = document.getElementById("setting-academic-year").value.trim();
    saveDB();
    alert("Settings Saved.");
    displayActivePortal();
}
function changePassword(e) {
    e.preventDefault();
    const current = document.getElementById("current-admin-pass").value;
    const next = document.getElementById("new-admin-pass").value;
    if (current === db.settings.adminPass) {
        db.settings.adminPass = next;
        saveDB();
        alert("Password updated.");
        document.getElementById("change-password-form").reset();
    } else {
        alert("Current password mismatch.");
    }
}
function backupDatabase() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(db, null, 4));
    const dl = document.createElement('a');
    dl.setAttribute("href", dataStr);
    dl.setAttribute("download", "school_database_backup.json");
    dl.click();
}

// ==================== PARENT PORTAL FUNCTIONS ====================
function renderParentDashboard(parent) {
    // Child info
    const child = db.students.find(s => s.name === parent.student);
    if (child) {
        document.getElementById("parent-child-name").innerText = child.name;
        document.getElementById("parent-child-class").innerText = `Class: ${child.class} | Section: ${child.section}`;
    }

    // Homework pending count
    const pendingHw = db.homework.filter(h => h.status === "Pending");
    document.getElementById("parent-pending-hw-count").innerText = `${pendingHw.length} Homeworks`;

    // Fee Status indicator
    const pendingFee = db.fees.filter(f => f.studentName === parent.student && f.status === "Pending");
    if (pendingFee.length > 0) {
        document.getElementById("parent-fee-status").innerText = "Dues Pending";
        document.getElementById("parent-fee-status").nextElementSibling.innerText = `${pendingFee.length} payment(s) outstanding`;
    } else {
        document.getElementById("parent-fee-status").innerText = "No Dues";
        document.getElementById("parent-fee-status").nextElementSibling.innerText = "All payments are up to date";
    }

    // Latest Exam results
    const resultsBody = document.getElementById("parent-child-results-tbody");
    resultsBody.innerHTML = "";
    db.examResults.filter(r => r.studentName === parent.student).slice(0, 3).forEach(res => {
        const tr = document.createElement("tr");
        tr.innerHTML = `<td>${res.subject}</td><td>${res.marks}</td><td>${res.total}</td><td><strong>${res.grade}</strong></td>`;
        resultsBody.appendChild(tr);
    });

    // Today's Homework
    const hwList = document.getElementById("parent-homework-list");
    hwList.innerHTML = "";
    db.homework.slice(0, 3).forEach(hw => {
        const div = document.createElement("div");
        div.className = "list-item";
        div.innerHTML = `
            <div class="list-item-details">
                <div class="list-item-title">${hw.title}</div>
                <div class="list-item-subtitle">Subject: ${hw.subject} | Due: ${hw.due}</div>
            </div>
            <span class="badge ${hw.status === 'Submitted' ? 'badge-success' : 'badge-danger'}">${hw.status}</span>
        `;
        hwList.appendChild(div);
    });

    // Recent announcements
    const parentAnn = document.getElementById("parent-dash-announcements");
    parentAnn.innerHTML = "";
    db.announcements.filter(a => a.recipients === "All" || a.recipients === "Parents").slice(0, 3).forEach(ann => {
        const div = document.createElement("div");
        div.className = "list-item";
        div.innerHTML = `<div class="list-item-details"><div class="list-item-title">${ann.title}</div><div class="list-item-subtitle">${ann.content.substring(0, 45)}...</div></div>`;
        parentAnn.appendChild(div);
    });
}

function renderParentAnnouncements() {
    const listEl = document.getElementById("parent-all-announcements");
    listEl.innerHTML = "";
    db.announcements.filter(a => a.recipients === "All" || a.recipients === "Parents").forEach(ann => {
        const box = document.createElement("div");
        box.className = "glass-card announcement-box";
        box.innerHTML = `
            <div>
                <h4>${ann.title}</h4>
                <p>${ann.content}</p>
                ${ann.file ? `<div class="announcement-media-preview"><img src="${ann.file}"></div>` : ""}
            </div>
            <div class="announcement-meta"><span><i class="fa-solid fa-calendar"></i> ${ann.date}</span></div>
        `;
        listEl.appendChild(box);
    });
}

function renderParentMessages(parent) {
    const chatList = document.getElementById("parent-teachers-chat-list");
    chatList.innerHTML = "";
    
    db.teachers.forEach(t => {
        const li = document.createElement("li");
        li.innerText = t.name;
        if (currentChatPartner === t.name) li.className = "active";
        li.addEventListener("click", () => {
            currentChatPartner = t.name;
            renderParentMessages(parent);
        });
        chatList.appendChild(li);
    });

    if (currentChatPartner) {
        document.getElementById("parent-chat-title").innerText = `Chatting with: ${currentChatPartner}`;
        const area = document.getElementById("parent-chat-msg-area");
        area.innerHTML = "";
        
        db.messages.filter(m => (m.from === parent.name && m.to === currentChatPartner) || (m.from === currentChatPartner && m.to === parent.name)).forEach(msg => {
            const div = document.createElement("div");
            div.className = `chat-bubble ${msg.from === parent.name ? 'sent' : 'received'}`;
            div.innerText = msg.text;
            area.appendChild(div);
        });
        area.scrollTop = area.scrollHeight;
    }
}

function submitParentChat(e) {
    e.preventDefault();
    if (!currentChatPartner) return;
    const parent = db.parents.find(p => p.id === currentUserSessionId);
    const text = document.getElementById("parent-chat-msg-input").value.trim();
    if (text) {
        db.messages.push({ from: parent.name, to: currentChatPartner, text, timestamp: "Just now" });
        saveDB();
        document.getElementById("parent-chat-msg-input").value = "";
        renderParentMessages(parent);
    }
}

function renderParentAttendance(parent) {
    const tbody = document.getElementById("parent-attendance-tbody");
    tbody.innerHTML = `
        <tr><td>2026-07-09</td><td>Morning Session</td><td><span class="badge badge-success">Present</span></td></tr>
        <tr><td>2026-07-08</td><td>Morning Session</td><td><span class="badge badge-success">Present</span></td></tr>
        <tr><td>2026-07-07</td><td>Morning Session</td><td><span class="badge badge-danger">Absent</span></td></tr>
    `;
}

function renderParentAssignments(parent) {
    const tbody = document.getElementById("parent-assignments-tbody");
    tbody.innerHTML = "";
    db.homework.forEach(hw => {
        const tr = document.createElement("tr");
        tr.innerHTML = `<td><strong>${hw.title}</strong></td><td>${hw.subject}</td><td>${hw.due}</td><td><span class="badge ${hw.status === 'Submitted' ? 'badge-success' : 'badge-danger'}">${hw.status}</span></td>`;
        tbody.appendChild(tr);
    });
}

function renderParentResults(parent) {
    const tbody = document.getElementById("parent-all-results-tbody");
    tbody.innerHTML = "";
    db.examResults.filter(r => r.studentName === parent.student).forEach(res => {
        const tr = document.createElement("tr");
        tr.innerHTML = `<td><strong>${res.examName}</strong></td><td>${res.subject}</td><td>${res.marks}</td><td>${res.total}</td><td>${res.grade}</td><td><span class="badge badge-success">${res.status}</span></td>`;
        tbody.appendChild(tr);
    });
}

function renderParentFees(parent) {
    const tbody = document.getElementById("parent-fees-tbody");
    tbody.innerHTML = "";
    db.fees.filter(f => f.studentName === parent.student).forEach((fee, idx) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${fee.type}</strong></td>
            <td>${fee.due}</td>
            <td>${fee.amount}</td>
            <td><span class="badge ${fee.status === 'Paid' ? 'badge-success' : 'badge-danger'}">${fee.status}</span></td>
            <td>${fee.status === 'Pending' ? `<button class="btn btn-primary btn-sm" onclick="payFeeItem(${idx})">Pay Now</button>` : 'N/A'}</td>
        `;
        tbody.appendChild(tr);
    });
}

function payFeeItem(idx) {
    const parent = db.parents.find(p => p.id === currentUserSessionId);
    const targetFee = db.fees.filter(f => f.studentName === parent.student)[idx];
    if (targetFee) {
        targetFee.status = "Paid";
        saveDB();
        alert("Payment successful.");
        switchParentPortalSection("parent-fees");
    }
}

function updateParentProfile(e) {
    e.preventDefault();
    const parent = db.parents.find(p => p.id === currentUserSessionId);
    if (parent) {
        parent.email = document.getElementById("parent-prof-email").value.trim();
        parent.phone = document.getElementById("parent-prof-phone").value.trim();
        const pass = document.getElementById("parent-prof-pass").value;
        if (pass) parent.pass = pass;
        saveDB();
        alert("Profile details updated.");
        switchParentPortalSection("parent-dashboard");
    }
}

// ==================== TEACHER PORTAL FUNCTIONS ====================
function renderTeacherDashboard() {
    const pendingHw = db.homework.filter(h => h.status === "Pending").length;
    document.getElementById("teach-dash-pending-review").innerText = `${pendingHw} Homework Tasks`;

    const teachAnn = document.getElementById("teacher-dash-announcements");
    teachAnn.innerHTML = "";
    db.announcements.filter(a => a.recipients === "All" || a.recipients === "Teachers").slice(0, 3).forEach(ann => {
        const div = document.createElement("div");
        div.className = "list-item";
        div.innerHTML = `<div class="list-item-details"><div class="list-item-title">${ann.title}</div><div class="list-item-subtitle">${ann.content.substring(0, 45)}...</div></div>`;
        teachAnn.appendChild(div);
    });
}

function renderTeacherClasses(teacher) {
    const tbody = document.getElementById("teacher-assigned-classes-tbody");
    tbody.innerHTML = "";
    db.classes.filter(c => c.classTeacher === teacher.name).forEach(cls => {
        cls.sections.forEach(sec => {
            const strength = db.students.filter(s => s.class === cls.className && s.section === sec).length;
            const tr = document.createElement("tr");
            tr.innerHTML = `<td><strong>${cls.className}</strong></td><td>${sec}</td><td>General Syllabus</td><td>${strength}</td>`;
            tbody.appendChild(tr);
        });
    });
}

function renderTeacherStudents(teacher) {
    const tbody = document.getElementById("teacher-students-tbody");
    tbody.innerHTML = "";
    // Show all students in the school
    db.students.forEach(s => {
        const tr = document.createElement("tr");
        tr.innerHTML = `<td>${s.id}</td><td><strong>${s.name}</strong></td><td>${s.class} - ${s.section}</td><td>${s.roll}</td><td>${s.parent}</td><td>${s.phone}</td>`;
        tbody.appendChild(tr);
    });
}

function renderTeacherAttendanceSetup(teacher) {
    const select = document.getElementById("teacher-attendance-class-select");
    select.innerHTML = "";
    db.classes.forEach(c => {
        c.sections.forEach(s => {
            const opt = document.createElement("option");
            opt.value = `${c.className}-${s}`; opt.innerText = `${c.className} - ${s}`;
            select.appendChild(opt);
        });
    });
    document.getElementById("teacher-attendance-date").value = new Date().toISOString().split("T")[0];
}

function loadAttendanceClassList() {
    const val = document.getElementById("teacher-attendance-class-select").value;
    if (!val) return;
    const parts = val.split("-");
    const className = parts[0];
    const section = parts[1];

    const tbody = document.getElementById("teacher-attendance-students-tbody");
    tbody.innerHTML = "";
    
    const list = db.students.filter(s => s.class === className && s.section === section);
    if (list.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3" class="text-secondary text-center">No students registered.</td></tr>';
        return;
    }
    list.forEach(s => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${s.roll}</td>
            <td><strong>${s.name}</strong></td>
            <td>
                <select class="btn btn-outline btn-sm attendance-val" data-sid="${s.id}" style="background:#111827;">
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                    <option value="Late">Late</option>
                </select>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function submitAttendanceSheet() {
    alert("Attendance sheet saved successfully.");
}

function renderTeacherAssignments(teacher) {
    const tbody = document.getElementById("teacher-assignments-tbody");
    tbody.innerHTML = "";
    db.homework.forEach((hw, idx) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${hw.title}</strong></td>
            <td>${hw.class}</td>
            <td>${hw.due}</td>
            <td><span class="badge ${hw.status === 'Submitted' ? 'badge-success' : 'badge-danger'}">${hw.status}</span></td>
            <td><button class="btn btn-danger btn-sm" onclick="deleteTeacherAssignment(${idx})">Delete</button></td>
        `;
        tbody.appendChild(tr);
    });
}

function openTeacherAssignmentModal() {
    const select = document.getElementById("teach-assign-class");
    select.innerHTML = "";
    db.classes.forEach(c => {
        const opt = document.createElement("option");
        opt.value = c.className; opt.innerText = c.className;
        select.appendChild(opt);
    });
    document.getElementById("teacher-assignment-modal").classList.remove("hidden");
}
function closeTeacherAssignmentModal() { document.getElementById("teacher-assignment-modal").classList.add("hidden"); }

function saveTeacherAssignment(e) {
    e.preventDefault();
    const title = document.getElementById("teach-assign-title").value.trim();
    const className = document.getElementById("teach-assign-class").value;
    const due = document.getElementById("teach-assign-due").value;
    const id = 'HW' + (db.homework.length + 1);

    db.homework.push({ id, title, class: className, due, status: "Pending", subject: "Syllabus Project" });
    saveDB();
    closeTeacherAssignmentModal();
    const teacher = db.teachers.find(t => t.id === currentUserSessionId);
    renderTeacherAssignments(teacher);
}

function deleteTeacherAssignment(idx) {
    db.homework.splice(idx, 1);
    saveDB();
    const teacher = db.teachers.find(t => t.id === currentUserSessionId);
    renderTeacherAssignments(teacher);
}

function renderTeacherMaterials() {
    const tbody = document.getElementById("teacher-materials-tbody");
    tbody.innerHTML = "";
    db.materials.forEach(m => {
        const tr = document.createElement("tr");
        tr.innerHTML = `<td><strong>${m.title}</strong></td><td><a href="${m.link}" class="text-secondary">Download Document</a></td><td>${m.date}</td>`;
        tbody.appendChild(tr);
    });
}

function uploadTeacherMaterial(e) {
    e.preventDefault();
    const title = document.getElementById("mat-title").value.trim();
    const link = document.getElementById("mat-url").value.trim();
    const date = new Date().toISOString().split("T")[0];
    db.materials.unshift({ title, link, date });
    saveDB();
    document.getElementById("teacher-material-form").reset();
    renderTeacherMaterials();
}

function renderTeacherAnnouncements() {
    const listEl = document.getElementById("teacher-announcements-list");
    listEl.innerHTML = "";
    db.announcements.filter(a => a.recipients === "All" || a.recipients === "Teachers").forEach(ann => {
        const box = document.createElement("div");
        box.className = "glass-card announcement-box";
        box.innerHTML = `<div><h4>${ann.title}</h4><p>${ann.content}</p></div><div class="announcement-meta"><span>${ann.date}</span></div>`;
        listEl.appendChild(box);
    });
}

function renderTeacherMessages(teacher) {
    const chatList = document.getElementById("teacher-parents-chat-list");
    chatList.innerHTML = "";
    db.parents.forEach(p => {
        const li = document.createElement("li");
        li.innerText = p.name;
        if (currentChatPartner === p.name) li.className = "active";
        li.addEventListener("click", () => {
            currentChatPartner = p.name;
            renderTeacherMessages(teacher);
        });
        chatList.appendChild(li);
    });

    if (currentChatPartner) {
        document.getElementById("teacher-chat-title").innerText = `Chatting with: ${currentChatPartner}`;
        const area = document.getElementById("teacher-chat-msg-area");
        area.innerHTML = "";
        db.messages.filter(m => (m.from === teacher.name && m.to === currentChatPartner) || (m.from === currentChatPartner && m.to === teacher.name)).forEach(msg => {
            const div = document.createElement("div");
            div.className = `chat-bubble ${msg.from === teacher.name ? 'sent' : 'received'}`;
            div.innerText = msg.text;
            area.appendChild(div);
        });
        area.scrollTop = area.scrollHeight;
    }
}

function submitTeacherChat(e) {
    e.preventDefault();
    if (!currentChatPartner) return;
    const teacher = db.teachers.find(t => t.id === currentUserSessionId);
    const text = document.getElementById("teacher-chat-msg-input").value.trim();
    if (text) {
        db.messages.push({ from: teacher.name, to: currentChatPartner, text, timestamp: "Just now" });
        saveDB();
        document.getElementById("teacher-chat-msg-input").value = "";
        renderTeacherMessages(teacher);
    }
}

function updateTeacherProfile(e) {
    e.preventDefault();
    const teacher = db.teachers.find(t => t.id === currentUserSessionId);
    if (teacher) {
        teacher.email = document.getElementById("teacher-prof-email").value.trim();
        teacher.phone = document.getElementById("teacher-prof-phone").value.trim();
        const pass = document.getElementById("teacher-prof-pass").value;
        if (pass) teacher.pass = pass;
        saveDB();
        alert("Profile details updated.");
        switchTeacherPortalSection("teacher-dashboard");
    }
}

// ==================== STUDENT PORTAL FUNCTIONS ====================
function renderStudentDashboard(student) {
    const pendingHw = db.homework.filter(h => h.status === "Pending").length;
    document.getElementById("student-dash-pending-tasks").innerText = pendingHw;
}

function renderStudentHomework(student) {
    const tbody = document.getElementById("student-homework-tbody");
    tbody.innerHTML = "";
    db.homework.forEach(hw => {
        const tr = document.createElement("tr");
        tr.innerHTML = `<td><strong>${hw.title}</strong></td><td>${hw.subject}</td><td>${hw.due}</td><td><span class="badge ${hw.status === 'Submitted' ? 'badge-success' : 'badge-danger'}">${hw.status}</span></td>`;
        tbody.appendChild(tr);
    });
}

function renderStudentAssignments(student) {
    const tbody = document.getElementById("student-assignments-tbody");
    tbody.innerHTML = "";
    db.homework.filter(h => h.status === "Pending").forEach(hw => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${hw.title}</strong></td>
            <td>${hw.due}</td>
            <td><button class="btn btn-primary btn-sm" onclick="submitStudentAssignmentAction('${hw.id}')">Upload Files</button></td>
        `;
        tbody.appendChild(tr);
    });
}

function submitStudentAssignmentAction(id) {
    const hw = db.homework.find(h => h.id === id);
    if (hw) {
        hw.status = "Submitted";
        saveDB();
        alert("Assignment submitted successfully.");
        switchStudentPortalSection("student-assignments");
    }
}

function renderStudentMaterialsList() {
    const tbody = document.getElementById("student-materials-tbody");
    tbody.innerHTML = "";
    db.materials.forEach(m => {
        const tr = document.createElement("tr");
        tr.innerHTML = `<td><strong>${m.title}</strong></td><td><a href="${m.link}" class="text-secondary">Open Material Link</a></td>`;
        tbody.appendChild(tr);
    });
}

function renderStudentAnnouncements() {
    const listEl = document.getElementById("student-announcements-list");
    listEl.innerHTML = "";
    db.announcements.filter(a => a.recipients === "All" || a.recipients === "Students").forEach(ann => {
        const box = document.createElement("div");
        box.className = "glass-card announcement-box";
        box.innerHTML = `<div><h4>${ann.title}</h4><p>${ann.content}</p></div><div class="announcement-meta"><span>${ann.date}</span></div>`;
        listEl.appendChild(box);
    });
}

function renderStudentMessages(student) {
    const chatList = document.getElementById("student-teachers-chat-list");
    chatList.innerHTML = "";
    db.teachers.forEach(t => {
        const li = document.createElement("li");
        li.innerText = t.name;
        if (currentChatPartner === t.name) li.className = "active";
        li.addEventListener("click", () => {
            currentChatPartner = t.name;
            renderStudentMessages(student);
        });
        chatList.appendChild(li);
    });

    if (currentChatPartner) {
        document.getElementById("student-chat-title").innerText = `Chatting with: ${currentChatPartner}`;
        const area = document.getElementById("student-chat-msg-area");
        area.innerHTML = "";
        db.messages.filter(m => (m.from === student.name && m.to === currentChatPartner) || (m.from === currentChatPartner && m.to === student.name)).forEach(msg => {
            const div = document.createElement("div");
            div.className = `chat-bubble ${msg.from === student.name ? 'sent' : 'received'}`;
            div.innerText = msg.text;
            area.appendChild(div);
        });
        area.scrollTop = area.scrollHeight;
    }
}

function submitStudentChat(e) {
    e.preventDefault();
    if (!currentChatPartner) return;
    const student = db.students.find(s => s.id === currentUserSessionId);
    const text = document.getElementById("student-chat-msg-input").value.trim();
    if (text) {
        db.messages.push({ from: student.name, to: currentChatPartner, text, timestamp: "Just now" });
        saveDB();
        document.getElementById("student-chat-msg-input").value = "";
        renderStudentMessages(student);
    }
}

// ==================== PRINCIPAL PORTAL FUNCTIONS ====================
function renderPrincipalDashboard() {
    document.getElementById("principal-dash-teachers").innerText = db.teachers.length;
    document.getElementById("principal-dash-students").innerText = db.students.length;
    document.getElementById("principal-dash-classes").innerText = db.classes.length;

    const listEl = document.getElementById("principal-dash-announcements");
    listEl.innerHTML = "";
    db.announcements.slice(0, 3).forEach(ann => {
        const div = document.createElement("div");
        div.className = "list-item";
        div.innerHTML = `<div class="list-item-details"><div class="list-item-title">${ann.title}</div><div class="list-item-subtitle">${ann.content.substring(0, 45)}...</div></div>`;
        listEl.appendChild(div);
    });
}

function renderPrincipalAnnouncements() {
    const listEl = document.getElementById("principal-announcements-list");
    listEl.innerHTML = "";
    db.announcements.forEach(ann => {
        const box = document.createElement("div");
        box.className = "glass-card announcement-box";
        box.innerHTML = `<div><h4>${ann.title}</h4><p>${ann.content}</p></div><div class="announcement-meta"><span>${ann.date}</span></div>`;
        listEl.appendChild(box);
    });
}

function renderPrincipalMessages() {
    const chatList = document.getElementById("principal-staff-chat-list");
    chatList.innerHTML = "";
    db.teachers.forEach(t => {
        const li = document.createElement("li");
        li.innerText = t.name;
        if (currentChatPartner === t.name) li.className = "active";
        li.addEventListener("click", () => {
            currentChatPartner = t.name;
            renderPrincipalMessages();
        });
        chatList.appendChild(li);
    });

    if (currentChatPartner) {
        document.getElementById("principal-chat-title").innerText = `Chatting with: ${currentChatPartner}`;
        const area = document.getElementById("principal-chat-msg-area");
        area.innerHTML = "";
        db.messages.filter(m => (m.from === "Principal" && m.to === currentChatPartner) || (m.from === currentChatPartner && m.to === "Principal")).forEach(msg => {
            const div = document.createElement("div");
            div.className = `chat-bubble ${msg.from === "Principal" ? 'sent' : 'received'}`;
            div.innerText = msg.text;
            area.appendChild(div);
        });
        area.scrollTop = area.scrollHeight;
    }
}

function submitPrincipalChat(e) {
    e.preventDefault();
    if (!currentChatPartner) return;
    const text = document.getElementById("principal-chat-msg-input").value.trim();
    if (text) {
        db.messages.push({ from: "Principal", to: currentChatPartner, text, timestamp: "Just now" });
        saveDB();
        document.getElementById("principal-chat-msg-input").value = "";
        renderPrincipalMessages();
    }
}

// ==================== LANDING PAGE FUNCTIONS ====================
function toggleLandingMenu() {
    const navLinks = document.getElementById('landing-nav-links');
    if (navLinks) {
        navLinks.classList.toggle('mobile-menu-active');
    }
}
