const filters = document.querySelector('.project-filters');
const buttons = filters.querySelectorAll('button[data-filter]');
const projects = document.querySelectorAll('.project-list > li[data-category]');
const status = filters.querySelector('.filter-status');

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    let visibleCount = 0;

    buttons.forEach((filter) => {
      filter.setAttribute('aria-pressed', String(filter === button));
    });

    projects.forEach((project) => {
      project.hidden = category !== 'all' && project.dataset.category !== category;
      if (!project.hidden) visibleCount += 1;
    });

    status.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'project' : 'projects'}.`;
  });
});

filters.hidden = false;
