
// PAGE NAVIGATION

function hideAll() {
    document.querySelectorAll('.login-container, .page')
        .forEach(el => el.classList.add('hidden'));
}

function showLogin() {
    hideAll();
    document.getElementById('loginPage').classList.remove('hidden');
}

function showRegister() {
    hideAll();
    document.getElementById('registerPage').classList.remove('hidden');
}

function showForgot() {
    hideAll();
    document.getElementById('forgotPage').classList.remove('hidden');
}

function showSection(id) {
    document.querySelectorAll('.page')
        .forEach(p => p.classList.add('hidden'));

    document.getElementById(id).classList.remove('hidden');
}


// ACCOUNT REGISTRATION

document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('confirmPassword').value;

    if (password !== confirm) {
        alert('Passwords do not match!');
        return;
    }

    const user = { name, email, password };

    localStorage.setItem('studentUser', JSON.stringify(user));

    alert('Account created successfully!');
    showLogin();
});


// LOGIN

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    const user = JSON.parse(localStorage.getItem('studentUser'));

    if (user && user.email === email && user.password === password) {
        localStorage.setItem('loggedIn', 'true');
        openDashboard(user);
    } else {
        alert('Invalid email or password. Please register first.');
    }
});

function openDashboard(user) {
    hideAll();

    document.getElementById('mainApp').classList.remove('hidden');
    document.getElementById('dashboard').classList.remove('hidden');

    document.getElementById('welcomeMessage').innerText =
        'Welcome, ' + user.name + '!';

    document.getElementById('profileName').value = user.name;
    document.getElementById('profileEmail').value = user.email;

    updateCounts();
}


// LOGOUT

function logout() {
    localStorage.removeItem('loggedIn');
    document.getElementById('mainApp').classList.add('hidden');
    showLogin();
}


// PASSWORD RESET - DEMO

function resetPassword() {
    const email = document.getElementById('forgotEmail').value.trim();
    const newPassword = document.getElementById('newPassword').value;

    const user = JSON.parse(localStorage.getItem('studentUser'));

    if (!user || user.email !== email || !newPassword) {
        alert('Enter your registered email and a new password.');
        return;
    }

    user.password = newPassword;
    localStorage.setItem('studentUser', JSON.stringify(user));

    alert('Password changed successfully!');
    showLogin();
}


// COURSES

function getData(key) {
    return JSON.parse(localStorage.getItem(key) || '[]');
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function addCourse() {
    const name = document.getElementById('courseName').value.trim();

    if (!name) return alert('Enter course name');

    const courses = getData('courses');
    courses.push(name);

    saveData('courses', courses);

    document.getElementById('courseName').value = '';
    renderCourses();
}

function renderCourses() {
    const courses = getData('courses');
    const list = document.getElementById('courseList');

    list.innerHTML = '';

    courses.forEach((course, index) => {
        list.innerHTML += `
            <div class="item">
                <span>${escapeHTML(course)}</span>
                <button onclick="deleteCourse(${index})">Delete</button>
            </div>
        `;
    });

    updateCounts();
}

function deleteCourse(index) {
    const courses = getData('courses');
    courses.splice(index, 1);
    saveData('courses', courses);
    renderCourses();
}


// ASSIGNMENTS

function addAssignment() {
    const name = document.getElementById('assignmentName').value.trim();
    const date = document.getElementById('assignmentDate').value;
    const priority = document.getElementById('assignmentPriority').value;

    if (!name || !date) return alert('Enter assignment details');

    const assignments = getData('assignments');

    assignments.push({
        name,
        date,
        priority,
        completed: false
    });

    saveData('assignments', assignments);

    document.getElementById('assignmentName').value = '';
    renderAssignments();
}

function renderAssignments() {
    const assignments = getData('assignments');
    const list = document.getElementById('assignmentList');

    list.innerHTML = '';

    assignments.forEach((a, i) => {
        list.innerHTML += `
            <div class="item">
                <div>
                    <strong>${escapeHTML(a.name)}</strong>
                    <p>Due: ${escapeHTML(a.date)}</p>
                    <p>Priority: ${escapeHTML(a.priority)}</p>
                    <p>Status: ${a.completed ? 'Completed' : 'Pending'}</p>
                </div>
                <div>
                    <button onclick="toggleAssignment(${i})">Change Status</button>
                    <button onclick="deleteAssignment(${i})">Delete</button>
                </div>
            </div>
        `;
    });

    updateCounts();
}

function toggleAssignment(index) {
    const assignments = getData('assignments');
    assignments[index].completed = !assignments[index].completed;
    saveData('assignments', assignments);
    renderAssignments();
}

function deleteAssignment(index) {
    const assignments = getData('assignments');
    assignments.splice(index, 1);
    saveData('assignments', assignments);
    renderAssignments();
}


// EXAMS

function addExam() {
    const subject = document.getElementById('examSubject').value.trim();
    const date = document.getElementById('examDate').value;

    if (!subject || !date) return alert('Enter exam details');

    const exams = getData('exams');
    exams.push({ subject, date });

    saveData('exams', exams);

    document.getElementById('examSubject').value = '';
    renderExams();
}

function renderExams() {
    const exams = getData('exams');
    const list = document.getElementById('examList');

    list.innerHTML = '';

    exams.forEach((exam, i) => {
        const days = Math.ceil(
            (new Date(exam.date + 'T00:00:00') - new Date()) / 86400000
        );

        list.innerHTML += `
            <div class="item">
                <div>
                    <strong>${escapeHTML(exam.subject)}</strong>
                    <p>Date: ${escapeHTML(exam.date)}</p>
                    <p>${days >= 0 ? days + ' days remaining' : 'Exam date passed'}</p>
                </div>
                <button onclick="deleteExam(${i})">Delete</button>
            </div>
        `;
    });

    updateCounts();
}

function deleteExam(index) {
    const exams = getData('exams');
    exams.splice(index, 1);
    saveData('exams', exams);
    renderExams();
}


// CERTIFICATES

function addCertificate() {
    const name = document.getElementById('certificateName').value.trim();
    const organization = document.getElementById('certificateOrganization').value.trim();
    const date = document.getElementById('certificateDate').value;

    if (!name || !organization || !date) {
        return alert('Complete all certificate details');
    }

    const certificates = getData('certificates');
    certificates.push({ name, organization, date });

    saveData('certificates', certificates);
    renderCertificates();
}

function renderCertificates() {
    const certificates = getData('certificates');
    const list = document.getElementById('certificateList');

    list.innerHTML = '';

    certificates.forEach((c, i) => {
        list.innerHTML += `
            <div class="item">
                <div>
                    <strong>${escapeHTML(c.name)}</strong>
                    <p>${escapeHTML(c.organization)}</p>
                    <p>${escapeHTML(c.date)}</p>
                </div>
                <button onclick="deleteCertificate(${i})">Delete</button>
            </div>
        `;
    });
}

function deleteCertificate(index) {
    const certificates = getData('certificates');
    certificates.splice(index, 1);
    saveData('certificates', certificates);
    renderCertificates();
}


// STUDY PLANNER

function addStudy() {
    const subject = document.getElementById('studySubject').value.trim();
    const day = document.getElementById('studyDay').value;
    const time = document.getElementById('studyTime').value;

    if (!subject || !time) return alert('Enter study session details');

    const studies = getData('studies');
    studies.push({ subject, day, time });

    saveData('studies', studies);
    renderStudies();
}

function renderStudies() {
    const studies = getData('studies');
    const list = document.getElementById('studyList');

    list.innerHTML = '';

    studies.forEach((s, i) => {
        list.innerHTML += `
            <div class="item">
                <div>
                    <strong>${escapeHTML(s.subject)}</strong>
                    <p>${escapeHTML(s.day)} - ${escapeHTML(s.time)}</p>
                </div>
                <button onclick="deleteStudy(${i})">Delete</button>
            </div>
        `;
    });
}

function deleteStudy(index) {
    const studies = getData('studies');
    studies.splice(index, 1);
    saveData('studies', studies);
    renderStudies();
}


// PROFILE

function updateProfile() {
    const user = JSON.parse(localStorage.getItem('studentUser'));

    if (!user) return;

    user.name = document.getElementById('profileName').value.trim();
    user.email = document.getElementById('profileEmail').value.trim();

    if (!user.name || !user.email) {
        return alert('Enter your name and email');
    }

    localStorage.setItem('studentUser', JSON.stringify(user));

    document.getElementById('welcomeMessage').innerText =
        'Welcome, ' + user.name + '!';

    alert('Profile updated!');
}


// DASHBOARD COUNTS

function updateCounts() {
    document.getElementById('courseCount').innerText =
        getData('courses').length;

    document.getElementById('assignmentCount').innerText =
        getData('assignments').filter(a => !a.completed).length;

    document.getElementById('examCount').innerText =
        getData('exams').length;
}


// SAFE DISPLAY

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[char]);
}


// INITIAL LOAD

if (localStorage.getItem('loggedIn') === 'true') {
    const user = JSON.parse(localStorage.getItem('studentUser'));

    if (user) {
        openDashboard(user);
        renderCourses();
        renderAssignments();
        renderExams();
        renderCertificates();
        renderStudies();
    } else {
        logout();
    }
} else {
    showLogin();
}
