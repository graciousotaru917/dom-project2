// Wait for the DOM content to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get the color box and button elements
    const colorBox = document.getElementById('color-box');
    const changeColorBtn = document.getElementById('change-color-btn');
    
    // Function to generate a random hexadecimal color
    function getRandomColor() {
        // Generate random values for red, green, and blue
        const letters = '0123456789ABCDEF';
        let color = '#';
        
        // Create a 6-digit hex color code
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        
        return color;
    }
    
    // Alternative function using RGB values (uncomment to use instead)
    /*
    function getRandomColor() {
        const r = Math.floor(Math.random() * 256); // 0-255
        const g = Math.floor(Math.random() * 256); // 0-255
        const b = Math.floor(Math.random() * 256); // 0-255
        
        return `rgb(${r}, ${g}, ${b})`;
    }
    */
    
    // Function to change the color box background
    function changeColor() {
        const randomColor = getRandomColor();
        colorBox.style.backgroundColor = randomColor;
        
        // Add a visual feedback animation
        colorBox.style.transform = 'scale(1.1)';
        setTimeout(() => {
            colorBox.style.transform = 'scale(1)';
        }, 150);
        
        // Log the color to console (for debugging)
        console.log('Color changed to:', randomColor);
    }
    
    // Add click event listener to the button
    changeColorBtn.addEventListener('click', changeColor);
    
    // Bonus: Add keyboard support (Spacebar or Enter to change color)
    document.addEventListener('keydown', function(event) {
        if (event.code === 'Space' || event.code === 'Enter') {
            event.preventDefault(); // Prevent spacebar from scrolling page
            changeColor();
        }
    });
    
    // Bonus: Add touch support for mobile devices
    colorBox.addEventListener('touchstart', function(event) {
        event.preventDefault();
        changeColor();
    });
    
    // Initialize with a random color on page load
    changeColor();
    
    // Bonus: Display current color code
    const colorDisplay = document.createElement('div');
    colorDisplay.style.marginTop = '15px';
    colorDisplay.style.fontFamily = 'monospace';
    colorDisplay.style.fontSize = '1.1em';
    colorDisplay.style.color = '#666';
    colorDisplay.id = 'color-display';
    
    // Update color display function
    function updateColorDisplay(color) {
        colorDisplay.textContent = `Current Color: ${color}`;
    }
    
    // Add color display to container
    document.querySelector('.container').appendChild(colorDisplay);
    
    // Modify changeColor function to update display
    const originalChangeColor = changeColor;
    changeColor = function() {
        originalChangeColor();
        updateColorDisplay(colorBox.style.backgroundColor);
    };
    
    // Initialize color display
    updateColorDisplay(colorBox.style.backgroundColor);
});
