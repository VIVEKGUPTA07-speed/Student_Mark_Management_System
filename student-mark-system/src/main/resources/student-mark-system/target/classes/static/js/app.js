const API = '/api/v1/marks';

let markModal;
let deleteModal;
let deleteId = null;
let currentList = [];

// subjects shown in both dropdowns (edit this list to match your syllabus)
const SUBJECTS = ['AI', 'TOC', 'Springboot', 'Maths', 'Physics', 'Chemistry', 'Kannada', 'English'];

document.addEventListener('DOMContentLoaded', () => {
    markModal = new bootstrap.Modal(document.getElementById('markModal'));
    deleteModal = new bootstrap.Modal(document.getElementById('deleteModal'));
    // exam date cannot be in the future
    document.getElementById('examDate').max = new Date().toISOString().split('T')[0];
    fillSubjectDropdowns();
    setupInputValidation();
    loadAll();
});

// fill both subject dropdowns (form + report filter)
function fillSubjectDropdowns() {
    ['subject', 'reportSubject'].forEach(id => {
        const select = document.getElementById(id);
        SUBJECTS.forEach(s => {
            const opt = document.createElement('option');
            opt.value = s;
            opt.textContent = s;
            select.appendChild(opt);
        });
    });
}

// Student name: only A-Z / a-z; USN: only letters and digits.
// Wrong characters are blocked while typing, not checked at the end.
function setupInputValidation() {
    restrictInput(document.getElementById('studentName'), /[^A-Za-z]/);
    restrictInput(document.getElementById('usn'), /[^A-Za-z0-9]/);
}

function restrictInput(input, badChar) {
    // stops a wrong character before it appears in the box
    input.addEventListener('beforeinput', (e) => {
        if (e.data && badChar.test(e.data)) {
            e.preventDefault();
        }
    });
    // safety net for paste, drag-drop and some mobile keyboards
    input.addEventListener('input', () => {
        const g = new RegExp(badChar.source, 'g');
        input.value = input.value.replace(g, '');
    });
}

// ---------- helper functions ----------

async function request(url, options) {
    const res = await fetch(url, options);
    if (!res.ok) {
        let msg = 'Request failed (' + res.status + ')';
        try {
            const err = await res.json();
            if (err.message) msg = err.message;
            if (err.errors) msg += ': ' + Object.values(err.errors).join(', ');
        } catch (e) { /* body was empty */ }
        throw new Error(msg);
    }
    if (res.status === 204) return null;   // DELETE returns no body
    return res.json();
}

function showAlert(message, type) {
    document.getElementById('alertBox').innerHTML =
        '<div class="alert alert-' + type + ' alert-dismissible fade show" role="alert">' +
        escapeHtml(message) +
        '<button type="button" class="btn-close" data-bs-dismiss="alert"></button></div>';
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function resultBadge(marks) {
    if (marks >= 75) return '<span class="badge bg-success">Distinction</span>';
    if (marks >= 40) return '<span class="badge bg-primary">Pass</span>';
    return '<span class="badge bg-danger">Fail</span>';
}

// ---------- show data ----------

function renderTable(list) {
    currentList = list;
    const body = document.getElementById('markTable');
    if (list.length === 0) {
        body.innerHTML = '<tr><td colspan="8" class="text-center text-muted">No records found</td></tr>';
        return;
    }
    // index + 1 gives a serial number (1, 2, 3...) that never has gaps.
    // m.studentId (the real database ID) is still used for Edit and Delete.
    body.innerHTML = list.map((m, index) =>
        '<tr>' +
        '<td>' + (index + 1) + '</td>' +
        '<td>' + escapeHtml(m.usn || '') + '</td>' +
        '<td>' + escapeHtml(m.studentName) + '</td>' +
        '<td>' + escapeHtml(m.subject) + '</td>' +
        '<td>' + m.marks + '</td>' +
        '<td>' + resultBadge(m.marks) + '</td>' +
        '<td>' + m.examDate + '</td>' +
        '<td>' +
        '<button class="btn btn-sm btn-warning me-1" onclick="openEditModal(' + m.studentId + ')">Edit</button>' +
        '<button class="btn btn-sm btn-danger" onclick="openDeleteModal(' + m.studentId + ')">Delete</button>' +
        '</td></tr>'
    ).join('');
}

async function loadAll() {
    try {
        renderTable(await request(API));
        document.getElementById('tableTitle').textContent = 'All Student Marks';
    } catch (e) {
        showAlert(e.message, 'danger');
    }
}

// ---------- reports ----------

async function runReport(path, params, title) {
    try {
        const query = new URLSearchParams(params).toString();
        renderTable(await request(API + '/reports/' + path + '?' + query));
        document.getElementById('tableTitle').textContent = title;
    } catch (e) {
        showAlert(e.message, 'danger');
    }
}

function reportThreshold() {
    const v = document.getElementById('minMarks').value;
    if (v === '') return showAlert('Enter the minimum marks first', 'warning');
    runReport('threshold', { minMarks: v }, 'Students with marks >= ' + v);
}

function reportSubject() {
    const v = document.getElementById('reportSubject').value;
    if (v === '') return showAlert('Select a subject first', 'warning');
    runReport('subject', { subject: v }, 'Subject report: ' + v);
}

function reportTop() {
    const v = document.getElementById('topLimit').value;
    if (v === '') return showAlert('Enter how many top scorers you want', 'warning');
    runReport('top', { limit: v }, 'Top ' + v + ' scorers');
}

// ---------- add / edit ----------

function openAddModal() {
    const form = document.getElementById('markForm');
    form.reset();
    form.classList.remove('was-validated');
    document.getElementById('studentId').value = '';
    document.getElementById('modalTitle').textContent = 'Add Student Mark';
    markModal.show();
}

async function openEditModal(id) {
    try {
        const m = await request(API + '/' + id);
        const form = document.getElementById('markForm');
        form.classList.remove('was-validated');
        document.getElementById('studentId').value = m.studentId;
        document.getElementById('usn').value = m.usn || '';
        document.getElementById('studentName').value = m.studentName;
        document.getElementById('subject').value = m.subject;
        document.getElementById('marks').value = m.marks;
        document.getElementById('examDate').value = m.examDate;
        document.getElementById('modalTitle').textContent = 'Edit Student Mark';
        markModal.show();
    } catch (e) {
        showAlert(e.message, 'danger');
    }
}

async function saveMark() {
    const form = document.getElementById('markForm');
    if (!form.checkValidity()) {
        form.classList.add('was-validated');
        return;
    }

    const id = document.getElementById('studentId').value;
    const data = {
        usn: document.getElementById('usn').value.trim(),
        studentName: document.getElementById('studentName').value.trim(),
        subject: document.getElementById('subject').value,
        marks: Number(document.getElementById('marks').value),
        examDate: document.getElementById('examDate').value
    };

    try {
        await request(id ? API + '/' + id : API, {
            method: id ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        markModal.hide();
        showAlert(id ? 'Record updated successfully' : 'Record added successfully', 'success');
        loadAll();
    } catch (e) {
        showAlert(e.message, 'danger');
    }
}

// ---------- delete ----------

function openDeleteModal(id) {
    deleteId = id;
    const m = currentList.find(x => x.studentId === id);
    const name = m ? m.studentName : 'this student';
    document.getElementById('deleteText').textContent =
        'Are you sure you want to delete the record of ' + name + '?';
    deleteModal.show();
}

async function deleteMark() {
    try {
        await request(API + '/' + deleteId, { method: 'DELETE' });
        deleteModal.hide();
        showAlert('Record deleted successfully', 'success');
        loadAll();
    } catch (e) {
        deleteModal.hide();
        showAlert(e.message, 'danger');
    }
}