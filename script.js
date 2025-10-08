function renderProjects(filteredProjects = projects) {
  const projectsGrid = document.getElementById('projectsGrid');
  
  let html = '';
  filteredProjects.forEach(project => {
    html += `
    <div class=\"project-card\">
      <div class=\"project-image-container\">
        <img src=\"${project.image}\" alt=\"${project.title}\" class=\"project-image\">
        <div class=\"project-overlay\">
          <div class=\"project-actions\">
            <button class=\"action-btn\" onclick=\"viewProject(${project.id})\">Lihat</button>
            <button class=\"action-btn outline\" onclick=\"demoProject(${project.id})\">Demo</button>
          </div>
        </div>
      </div>
      
      <div class=\"project-card-content\">
        <div class=\"project-header\">
          <h3 class=\"project-title\">${project.title}</h3>
          <div class=\"project-status ${getStatusClass(project.status)}\">
            ${project.status}
          </div>
        </div>
        <span class=\"project-category\">${project.category}</span>
        
        <p class=\"project-description\">${project.description}</p>
        
        <div class=\"project-tech\">
          <span class=\"tech-label\">Tech:</span>
          <div class=\"tech-list\">
            ${project.tech.map(tech => `<span class=\"tech-badge\">${tech}</span>`).join('')}
          </div>
        </div>
      </div>
    </div>`;
  });
  
  projectsGrid.innerHTML = html;
}
// Event Handlers
function filterProjects(category) {
  // Update active filter button
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  const activeBtn = document.querySelector('[data-category=\"' + category + '\"]');
  if (activeBtn) {
    activeBtn.classList.add('active');
  }
  
  // Filter and render projects
  const filteredProjects = category === 'All' 
    ? projects 
    : projects.filter(project => project.category === category);
  
  renderProjects(filteredProjects);
}
// === HAMBURGER MENU TOGGLE ===
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const menu = document.getElementById('menu');

  hamburger.addEventListener('click', () => {
    menu.classList.toggle('active'); // buka/tutup menu
  });

  // Tutup menu ketika link diklik
  const menuLinks = menu.querySelectorAll('a');
  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('active');
    });
  });
});
