// 1. Array Dataset (Easily add your home labs or learning environments here)
const portfolioProjects = [
    {
        title: "Automated Development Environment",
        description: "Configured local virtualized workspaces utilizing Git hooks to manage script configurations cleanly across environments."
    },
    {
        title: "Container Exploration Lab",
        description: "Practiced packaging basic runtime tools into multi-stage container structures to analyze memory footprint improvements."
    }
];

// 2. Generate and mount project cards automatically
function initializeProjects() {
    const gridContainer = document.querySelector('.grid');
    if (!gridContainer) return;

    // Clear placeholders completely
    gridContainer.innerHTML = '';

    // Loop through dataset and append formatted UI nodes
    portfolioProjects.forEach(item => {
        const cardElement = document.createElement('div');
        cardElement.className = 'card';
        
        cardElement.innerHTML = `
            <h3>${item.title}</h3>
            <p>${item.description}</p>
        `;
        
        gridContainer.appendChild(cardElement);
    });
}

// 3. Script triggers on DOM load
document.addEventListener('DOMContentLoaded', () => {
    initializeProjects();

    // Call-to-action handling hooks
    const ctaButton = document.getElementById('click-btn');
    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            console.log('Navigation event tracking initiated successfully.');
        });
    }
});
