// Function to change font color of div elements
function changeFontColor() {
    // Change color of div with id 'one' to #00FFFF (cyan)
    document.getElementById('one').style.color = '#00FFFF';
    
    // Change color of div with id 'two' to #ADFF2F (green yellow)
    document.getElementById('two').style.color = '#ADFF2F';
}

// Add event listener to the submit button
document.getElementById('submit').addEventListener('click', changeFontColor);

