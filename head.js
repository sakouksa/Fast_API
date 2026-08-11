// បង្កើតមុខងារ iheader សម្រាប់បង្ហាញ Menu ខាងលើរបស់ Web
function iheader() {
    return `
        <nav style="background: #2c3e50; padding: 15px; margin-bottom: 20px; border-radius: 4px;">
            <a href="/" style="color: white; text-decoration: none; font-weight: bold; margin-right: 20px;">Home (Student List)</a>
            <a href="/add-form" style="color: white; text-decoration: none; font-weight: bold;">+ Add New Student</a>
        </nav>
    `;
}

module.exports = {
    iheader
};