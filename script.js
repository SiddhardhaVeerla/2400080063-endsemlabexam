document.addEventListener('DOMContentLoaded', () => {
    const courses = [
        { name: "p and S" },
        { name: "fedf" },
        { name: "dsv" },
        { name: "etdp" },
        { name: "sil" }
    ];

    const courseDropdownBtn = document.getElementById('course-dropdown-btn');
    const courseListContainer = document.getElementById('course-list');

    function populateCourses() {
        courseListContainer.innerHTML = ''; // Clear existing courses
        courses.forEach(course => {
            const courseItem = document.createElement('div');
            courseItem.classList.add('course-item');
            courseItem.innerHTML = `<span class="course-name">${course.name}</span>`;
            courseListContainer.appendChild(courseItem);
        });
    }

    courseDropdownBtn.addEventListener('click', () => {
        courseListContainer.classList.toggle('hidden');
    });

    // Initial population of the course list
    populateCourses();
});
