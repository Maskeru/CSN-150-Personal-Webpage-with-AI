function addLog(message) {
    const logBox = document.getElementById('aiLogBox');
    if (!logBox) return;
    const line = document.createElement('div');
    line.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
    logBox.appendChild(line);
    logBox.scrollTop = logBox.scrollHeight;
}

function setActiveSection(target, buttons, sections) {
    Object.keys(sections).forEach(key => {
        sections[key].classList.toggle('hidden', key !== target);
    });
    buttons.forEach(button => {
        button.classList.toggle('active', button.dataset.target === target);
    });
}

function initNavigation() {
    const buttons = document.querySelectorAll('.menu button');
    const sections = {
        home: document.getElementById('home'),
        'ai-log': document.getElementById('ai-log'),
    };

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            setActiveSection(button.dataset.target, buttons, sections);
            addLog(`Navigated to ${button.textContent}`);
        });
    });

    setActiveSection('home', buttons, sections);

    const clearButton = document.getElementById('clearLog');
    if (clearButton) {
        clearButton.addEventListener('click', () => {
            document.getElementById('aiLogBox').textContent = '';
            addLog('AI log cleared');
        });
    }
}

window.addEventListener('DOMContentLoaded', () => {
    initNavigation();

    addLog('Welcome to the AI log. Use the menu to switch sections.');
    addLog('AI log section is ready.');
    addLog('User: Create a website with my name and a three-color scheme.');
    addLog('Assistant: Created a static website with a red, green, and blue color scheme.');
    addLog('User: Change the color scheme to red, white, and green, add a photo section, an About Me section, and an embedded YouTube video.');
    addLog('Assistant: Updated the theme, added photo and About Me sections, and embedded a video placeholder.');
    addLog('User: Blend it together to make a website theme instead of other sections.');
    addLog('Assistant: Removed separate color sections and applied a blended gradient theme.');
    addLog('User: Only one video section.');
    addLog('Assistant: Removed the duplicate video section so only one remains.');
    addLog('User: The about me should only be changable in code side not website side.');
    addLog('Assistant: Replaced the textarea with a static paragraph in HTML.');
    addLog('User: Can you replace my photo with a cheese wheel photo.');
    addLog('Assistant: Updated the photo source to a cheese wheel image.');
    addLog('User: Can you instead download the image into the folder in case website ever goes down.');
    addLog('Assistant: Downloaded the cheese image locally and updated the HTML to use the local file.');
    addLog('User: In the about me section write down "I am a cheese wheel..." Fix any grammar mistakes that might exist.');
    addLog('Assistant: Updated the About Me text and corrected grammar.');
    addLog('User: For my embedded youtube video find 10 hours of silence brown by Luigi.');
    addLog('Assistant: Updated the embed to a brown noise video and started a local server for proper loading.');
    addLog('User: It doesn\'t want to play.');
    addLog('Assistant: Updated the embed to autoplay muted and explained local server requirements.');
    addLog('User: Can you add a note of the command so I don\'t forget.');
    addLog('Assistant: Added local server start/stop commands to README.md.');
    addLog('User: Can you add this convo in this AI log section.');
    addLog('Assistant: Added the conversation summary to the AI log section.');
    addLog('User: I meant can you add this whole conversation when I initially requested the creation of a website.');
    addLog('Assistant: Added the full conversation summary to the AI log startup entries.');
    addLog('User: Can you include your replies as well.');
    addLog('Assistant: Added assistant reply entries to the AI log.');
});
