// --- Link Button Logic for Experience Details Page ---

document.addEventListener('DOMContentLoaded', () => {
    // Select ALL link buttons on the page
    const linkButtons = document.querySelectorAll('.link-button');

    linkButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            event.preventDefault(); // Prevent default link behavior

            let linkUrl = '';
            let type = '';

            // Check if it's a GitHub or LinkedIn button based on its class
            if (button.classList.contains('github')) {
                linkUrl = button.dataset.githubLink; // Get the GitHub link
                type = 'GitHub';
            } else if (button.classList.contains('linkedin')) {
                linkUrl = button.dataset.linkedinLink; // Get the LinkedIn link
                type = 'LinkedIn';
            }

            // Check if the linkUrl variable is not empty, not just whitespace, and looks like a URL
            if (linkUrl && linkUrl.trim() !== '' && (linkUrl.startsWith('http://') || linkUrl.startsWith('https://'))) {
                // If valid, open the link in a new tab
                window.open(linkUrl, '_blank');
            } else {
                // --- THIS IS THE POP-UP LOGIC ---
                // If invalid or empty, show the appropriate alert message
                if (type === 'GitHub') {
                     alert('GitHub link is currently unavailable. May be under development or a private repository.');
                } else if (type === 'LinkedIn') {
                    alert('LinkedIn post link is currently unavailable.');
                } else {
                     alert('Link is currently unavailable.'); // Generic fallback if type isn't identified
                }
                // --- END OF POP-UP LOGIC ---
            }
        });
    });
});