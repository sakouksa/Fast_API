const express = require('express');
const app = express();
const PORT = 3333;

app.use(express.json());
app.use(express.urlencoded({
  extended: true
}));

// HTML Template មេ (Header និង Style រួម)
const renderLayout = (title, activePage, content) => `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>${title}</title>
    <style>
        body { font-family: 'Segoe UI', sans-serif; margin: 0; background-color: #f8f9fa; }
        .navbar { background-color: #2c3e50; padding: 15px 40px; display: flex; gap: 20px; }
        .navbar a { color: #fff; text-decoration: none; font-weight: bold; padding: 8px 16px; border-radius: 4px; }
        .navbar a.active { background-color: #3498db; }
        .container { max-width: 1200px; margin: 30px auto; background: white; padding: 30px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }
        .header-section { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
        .btn-create { background-color: #2ecc71; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; font-weight: bold; border: none; cursor: pointer; }
        table { width: 100%; border-collapse: collapse; }
        th, td { padding: 12px; text-align: left; border-bottom: 1px solid #eee; }
        th { background-color: #f1f3f5; color: #333; }
        .btn-delete { color: #dc3545; text-decoration: none; font-weight: bold; padding: 4px 8px; border: 1px solid #dc3545; border-radius: 4px; }
        /* Style សម្រាប់ Form Input */
        .form-group { margin-bottom: 12px; }
        .form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
        .form-group input, .form-group select { width: 100%; padding: 8px; box-sizing: border-box; }
    </style>
</head>
<body>
    <div class="navbar">
        <a href="/" class="${activePage === 'student' ? 'active' : ''}">🎓 Students</a>
        <a href="/courses-page" class="${activePage === 'course' ? 'active' : ''}">📚 Courses</a>
        <a href="/majors-page" class="${activePage === 'major' ? 'active' : ''}">🏢 Majors</a>
        <a href="/scores-page" class="${activePage === 'score' ? 'active' : ''}">📊 Scores</a>
    </div>
    <div class="container">${content}</div>
</body>
</html>
`;

// =========================================================================
// PAGES ROUTING
// =========================================================================

// 1. PAGE: STUDENT
app.get('/', async (req, res) => {
  try {
    const response = await fetch('http://127.0.0.1:8001/students');
    const students = await response.json();
    let rows = students.map(s => `
            <tr>
                <td>${s.id}</td><td>${s.firstname}</td><td>${s.lastname}</td><td>${s.sex}</td>
                <td><a href="/delete/students/${s.id}" class="btn-delete" onclick="return confirm('លុប?')">Delete</a></td>
            </tr>`).join('');

    let content = `
            <div class="header-section"><h2>🎓 Student List</h2></div>
            <h3>➕ បន្ថែមសិស្សថ្មី</h3>
            <form action="/add/students" method="POST" style="margin-bottom:30px; background:#f1f3f5; padding:20px; border-radius:6px;">
                <input type="text" name="firstname" placeholder="First Name" required>
                <input type="text" name="lastname" placeholder="Last Name" required>
                <select name="sex"><option value="Male">Male</option><option value="Female">Female</option></select>
                <button type="submit" class="btn-create">Save Student</button>
            </form>
            <table><tr><th>ID</th><th>First Name</th><th>Last Name</th><th>Sex</th><th>Action</th></tr>${rows}</table>`;
    res.send(renderLayout("Student Admin", "student", content));
  } catch (e) {
    res.send(e.message);
  }
});

// 2. PAGE: COURSE
app.get('/courses-page', async (req, res) => {
  try {
    const response = await fetch('http://127.0.0.1:8001/courses');
    const courses = await response.json();
    let rows = courses.map(c => `<tr><td>${c.id}</td><td>${c.course_name}</td><td>${c.credits}</td><td><a href="/delete/courses/${c.id}" class="btn-delete">Delete</a></td></tr>`).join('');
    let content = `
            <h2>📚 Course List</h2>
            <form action="/add/courses" method="POST" style="margin-bottom:30px; background:#f1f3f5; padding:20px; border-radius:6px;">
                <input type="text" name="course_name" placeholder="Course Name" required>
                <input type="number" name="credits" placeholder="Credits" required>
                <button type="submit" class="btn-create">Save Course</button>
            </form>
            <table><tr><th>ID</th><th>Course Name</th><th>Credits</th><th>Action</th></tr>${rows}</table>`;
    res.send(renderLayout("Course Admin", "course", content));
  } catch (e) {
    res.send(e.message);
  }
});

// 3. PAGE: MAJOR
app.get('/majors-page', async (req, res) => {
  try {
    const response = await fetch('http://127.0.0.1:8001/majors');
    const majors = await response.json();
    let rows = majors.map(m => `<tr><td>${m.id}</td><td>${m.major_name}</td><td><a href="/delete/majors/${m.id}" class="btn-delete">Delete</a></td></tr>`).join('');
    let content = `
            <h2>🏢 Major List</h2>
            <form action="/add/majors" method="POST" style="margin-bottom:30px; background:#f1f3f5; padding:20px; border-radius:6px;">
                <input type="text" name="major_name" placeholder="Major Name" required>
                <button type="submit" class="btn-create">Save Major</button>
            </form>
            <table><tr><th>ID</th><th>Major Name</th><th>Action</th></tr>${rows}</table>`;
    res.send(renderLayout("Major Admin", "major", content));
  } catch (e) {
    res.send(e.message);
  }
});

// 4. PAGE: SCORE
app.get('/scores-page', async (req, res) => {
  try {
    const response = await fetch('http://127.0.0.1:8001/scores');
    const scores = await response.json();
    let rows = scores.map(s => `<tr><td>${s.id}</td><td>Student ID: ${s.student_id}</td><td>Course ID: ${s.course_id}</td><td>${s.score}</td><td><a href="/delete/scores/${s.id}" class="btn-delete">Delete</a></td></tr>`).join('');
    let content = `
            <h2>📊 Score List</h2>
            <form action="/add/scores" method="POST" style="margin-bottom:30px; background:#f1f3f5; padding:20px; border-radius:6px;">
                <input type="number" name="student_id" placeholder="Student ID" required>
                <input type="number" name="course_id" placeholder="Course ID" required>
                <input type="number" name="score" placeholder="Score" required>
                <button type="submit" class="btn-create">Save Score</button>
            </form>
            <table><tr><th>ID</th><th>Student ID</th><th>Course ID</th><th>Score</th><th>Action</th></tr>${rows}</table>`;
    res.send(renderLayout("Score Admin", "score", content));
  } catch (e) {
    res.send(e.message);
  }
});

// =========================================================================
// ACTIONS HANDLING (INSERT / DELETE)
// =========================================================================

// 📥 Global Route សម្រាប់បន្ថែមទិន្នន័យ (Insert)
app.post('/add/:table', async (req, res) => {
  try {
    const table = req.params.table;
    await fetch(`http://127.0.0.1:8001/${table}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(req.body)
    });
    res.redirect(table === 'students' ? '/' : `/${table}-page`);
  } catch (e) {
    res.send(e.message);
  }
});

// 🗑️ Global Route សម្រាប់លុបទិន្នន័យ (Delete)
app.get('/delete/:table/:id', async (req, res) => {
  try {
    const {
      table,
      id
    } = req.params;
    await fetch(`http://127.0.0.1:8001/${table}/${id}`, {
      method: 'DELETE'
    });
    res.redirect(table === 'students' ? '/' : `/${table}-page`);
  } catch (e) {
    res.send(e.message);
  }
});

app.listen(PORT, () => console.log(`Dashboard running on http://localhost:${PORT}`));