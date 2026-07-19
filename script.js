// ===== DATA STORE =====
let schoolName = "";
let classes = {};

// Initialize classes 1-12
for (let i = 1; i <= 12; i++) {
    classes[i] = {
        students: [],
        attendance: {},
        fee: {}
    };
}

let teachers = [];
let selectedClass = "";
let selectedDay = "Monday";

// ===== SET SCHOOL =====
function setSchool() {
    const input = document.getElementById('schoolNameInput');
    const name = input.value.trim();
    if (!name) {
        alert('⚠️ Please enter your school name!');
        return;
    }
    schoolName = name;
    document.getElementById('schoolTitle').innerHTML = `<i class="fas fa-school"></i> ${schoolName}`;
    document.getElementById('setupContainer').style.display = 'none';
    document.getElementById('mainDashboard').style.display = 'block';
}

// ===== TAB SWITCHING =====
function showTab(tab) {
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    
    if (tab === 'students') {
        document.getElementById('studentsTab').classList.add('active');
        document.querySelector('.tab-btn:first-child').classList.add('active');
    } else {
        document.getElementById('teachersTab').classList.add('active');
        document.querySelector('.tab-btn:last-child').classList.add('active');
        displayTeachers();
    }
}

// ===== LOAD CLASS DATA =====
function loadClassData() {
    const select = document.getElementById('classSelect');
    selectedClass = select.value;
    if (!selectedClass) return;
    
    displayAttendance();
    displayFee();
}

// ===== REGISTER STUDENT =====
function registerStudent() {
    if (!selectedClass) {
        alert('⚠️ Please select a class first!');
        return;
    }
    
    const name = document.getElementById('sName').value.trim();
    const father = document.getElementById('sFather').value.trim();
    const phone = document.getElementById('sPhone').value.trim();
    const roll = document.getElementById('sRoll').value.trim();
    
    if (!name || !father || !phone || !roll) {
        alert('⚠️ Please fill all fields!');
        return;
    }
    
    const student = { name, father, phone, roll };
    classes[selectedClass].students.push(student);
    
    // Clear fields
    document.getElementById('sName').value = '';
    document.getElementById('sFather').value = '';
    document.getElementById('sPhone').value = '';
    document.getElementById('sRoll').value = '';
    
    alert(`✅ Student "${name}" registered in Class ${selectedClass}!`);
    displayAttendance();
    displayFee();
}

// ===== ATTENDANCE =====
function selectDay(day) {
    selectedDay = day;
    document.querySelectorAll('.day-btn').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
    displayAttendance();
}

function displayAttendance() {
    const container = document.getElementById('attendanceList');
    if (!selectedClass || !classes[selectedClass]) {
        container.innerHTML = '<p style="color:#718096;">Please select a class first.</p>';
        return;
    }
    
    const students = classes[selectedClass].students;
    if (students.length === 0) {
        container.innerHTML = '<p style="color:#718096;">No students registered in this class.</p>';
        return;
    }
    
    let html = '';
    students.forEach((student, index) => {
        const key = `${selectedClass}_${student.roll}_${selectedDay}`;
        const status = classes[selectedClass].attendance[key] || 'absent';
        
        html += `
            <div class="attendance-item">
                <span class="name">${student.name} (${student.roll})</span>
                <div class="status">
                    <button class="status-btn ${status === 'present' ? 'present' : ''}" 
                            onclick="setAttendance(${index}, 'present')">P</button>
                    <button class="status-btn ${status === 'absent' ? 'absent' : ''}" 
                            onclick="setAttendance(${index}, 'absent')">A</button>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function setAttendance(index, status) {
    if (!selectedClass) return;
    const students = classes[selectedClass].students;
    if (index >= students.length) return;
    
    const student = students[index];
    const key = `${selectedClass}_${student.roll}_${selectedDay}`;
    classes[selectedClass].attendance[key] = status;
    displayAttendance();
}

function saveAttendance() {
    alert('✅ Attendance saved successfully!');
}

// ===== FEE MANAGEMENT =====
function displayFee() {
    const container = document.getElementById('feeList');
    if (!selectedClass || !classes[selectedClass]) {
        container.innerHTML = '<p style="color:#718096;">Please select a class first.</p>';
        return;
    }
    
    const students = classes[selectedClass].students;
    if (students.length === 0) {
        container.innerHTML = '<p style="color:#718096;">No students registered in this class.</p>';
        return;
    }
    
    let html = '';
    students.forEach((student, index) => {
        const key = `${selectedClass}_${student.roll}`;
        const paid = classes[selectedClass].fee[key] || false;
        
        html += `
            <div class="fee-item">
                <span><strong>${student.name}</strong> (${student.roll})</span>
                <button class="fee-status ${paid ? 'paid' : ''}" 
                        onclick="toggleFee(${index})">
                    ${paid ? '✅ Paid' : '❌ Unpaid'}
                </button>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function toggleFee(index) {
    if (!selectedClass) return;
    const students = classes[selectedClass].students;
    if (index >= students.length) return;
    
    const student = students[index];
    const key = `${selectedClass}_${student.roll}`;
    classes[selectedClass].fee[key] = !classes[selectedClass].fee[key];
    displayFee();
}

function saveFee() {
    alert('✅ Fee records saved successfully!');
}

// ===== TEACHERS =====
function registerTeacher() {
    const name = document.getElementById('tName').value.trim();
    const father = document.getElementById('tFather').value.trim();
    const phone = document.getElementById('tPhone').value.trim();
    const payment = document.getElementById('tPayment').value.trim();
    
    if (!name || !father || !phone || !payment) {
        alert('⚠️ Please fill all teacher fields!');
        return;
    }
    
    teachers.push({ name, father, phone, payment: parseInt(payment) || 0 });
    
    document.getElementById('tName').value = '';
    document.getElementById('tFather').value = '';
    document.getElementById('tPhone').value = '';
    document.getElementById('tPayment').value = '';
    
    alert(`✅ Teacher "${name}" registered successfully!`);
    displayTeachers();
}

function displayTeachers() {
    const container = document.getElementById('teacherList');
    if (teachers.length === 0) {
        container.innerHTML = '<p style="color:#718096;">No teachers registered yet.</p>';
        return;
    }
    
    let html = '';
    teachers.forEach((teacher, index) => {
        html += `
            <div class="teacher-card">
                <strong>${teacher.name}</strong>
                <div class="detail">👨 Father: ${teacher.father}</div>
                <div class="detail">📞 ${teacher.phone}</div>
                <div class="detail">💰 Monthly Payment: PKR ${teacher.payment.toLocaleString()}</div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// ===== RESET ALL =====
function resetAll() {
    if (!confirm('⚠️ Are you sure you want to delete ALL data?')) return;
    
    for (let i = 1; i <= 12; i++) {
        classes[i] = {
            students: [],
            attendance: {},
            fee: {}
        };
    }
    teachers = [];
    selectedClass = '';
    selectedDay = 'Monday';
    
    document.getElementById('classSelect').value = '';
    document.getElementById('attendanceList').innerHTML = '';
    document.getElementById('feeList').innerHTML = '';
    document.getElementById('teacherList').innerHTML = '';
    
    alert('🗑️ All data has been reset successfully!');
}

// ===== AUTO-LOAD ON CLASS CHANGE =====
// The loadClassData function is called on select change in HTML