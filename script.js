
document.addEventListener('DOMContentLoaded', () => {

    // =========================================================================
    // === YOUR PORTFOLIO FRAMEWORK: EDIT THE PROJECTS ARRAY TO ADD PROJECTS ===
    // =========================================================================
    const projects = [
        {
            title: 'Nursery Automation System',
            image: 'https://placehold.co/600x400/2c2c2c/FFFFFF?text=Project+1',
            tags: ['Raspberry Pi', 'Python', 'Sensors', 'IoT'],
            description: 'A system to monitor and log soil moisture, temperature, and light levels for my nursery, providing data to optimize plant growth and automate watering.',
            link: 'https://github.com/your-username/nursery-automation' // Link to your GitHub repo
        },
        {
            title: 'SPICE Data Plotter',
            image: 'https://placehold.co/600x400/2c2c2c/FFFFFF?text=Project+2',
            tags: ['Python', 'Matplotlib', 'Data Analysis'],
            description: 'A Python script that parses raw CSV output from LTspice simulations and generates clean, professional plots for lab reports, calculating key circuit metrics automatically.',
            link: '#' // Link to your project page or repo
        },
        {
            title: 'Power Flow Analysis Tool',
            image: 'https://placehold.co/600x400/2c2c2c/FFFFFF?text=Project+3',
            tags: ['MATLAB', 'Power Systems', 'GUI'],
            description: 'A simple GUI-based tool developed in MATLAB to solve power flow equations for small electrical grids, helping to visualize system behavior under different loads.',
            link: '#' // Link to your project page or repo
        }
        // === ADD NEW PROJECTS HERE as a new object {} ===
    ];

    // --- Function to Render Projects ---
    const projectGrid = document.getElementById('project-grid');

    function renderProjects() {
        // Clear existing projects
        projectGrid.innerHTML = '';

        // Loop through projects and create cards
        projects.forEach(project => {
            const projectCard = document.createElement('div');
            projectCard.className = 'project-card';

            const tagsHTML = project.tags.map(tag => `<span>${tag}</span>`).join('');

            projectCard.innerHTML = `
                <img src="${project.image}" alt="${project.title}">
                <div class="project-card-content">
                    <h3>${project.title}</h3>
                    <div class="project-tags">
                        ${tagsHTML}
                    </div>
                    <p>${project.description}</p>
                    <a href="${project.link}" target="_blank">View Project &rarr;</a>
                </div>
            `;
            projectGrid.appendChild(projectCard);
        });
    }

    // --- Initial Render ---
    renderProjects();

});
