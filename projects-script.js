// --- GitHub Link Button Logic for Projects Details Page ---

document.addEventListener('DOMContentLoaded', () => {
    // Select ONLY GitHub buttons on this page
    const githubButtons = document.querySelectorAll('.link-button.github');

    githubButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            event.preventDefault(); // Prevent default link behavior

            const githubLink = button.dataset.githubLink; // Get URL from data attribute

            // Check if the link exists and looks like a valid URL
            if (githubLink && githubLink.trim() !== '' && (githubLink.startsWith('http://') || githubLink.startsWith('https://'))) {
                // Open the link in a new tab
                window.open(githubLink, '_blank');
            } else {
                // Show the pop-up message
                alert('GitHub link is currently unavailable. May be under development or a private repository.');
            }
        });
    });
});