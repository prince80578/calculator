let display = document.getElementById('display');
let currentInput = '';
let operator = '';
let previousInput = '';

function appendToDisplay(value) {
    if (display.value === '0' && value !== '.') {
        display.value = value;
    } else {
        display.value += value;
    }
    
    // Add visual feedback
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        if (btn.textContent === value || (btn.textContent === '×' && value === '*')) {
            btn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                btn.style.transform = 'scale(1)';
            }, 100);
        }
    });
}

function clearDisplay() {
    display.value = '';
    currentInput = '';
    operator = '';
    previousInput = '';
    
    // Add clear animation
    display.style.background = 'linear-gradient(145deg, #ff6b6b, #ee5a52)';
    display.style.color = '#fff';
    setTimeout(() => {
        display.style.background = 'linear-gradient(145deg, #f0f0f0, #cacaca)';
        display.style.color = '#333';
    }, 200);
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
    if (display.value === '') {
        display.value = '';
    }
}

function calculate() {
    try {
        let expression = display.value;
        
        // Replace × with * for calculation
        expression = expression.replace(/×/g, '*');
        
        // Evaluate the expression
        let result = eval(expression);
        
        // Handle division by zero
        if (!isFinite(result)) {
            display.value = 'Error';
            setTimeout(() => {
                clearDisplay();
            }, 2000);
            return;
        }
        
        // Round to avoid floating point precision issues
        result = Math.round(result * 100000000) / 100000000;
        
        display.value = result;
        
        // Add success animation
        display.style.background = 'linear-gradient(145deg, #a8edea, #fed6e3)';
        setTimeout(() => {
            display.style.background = 'linear-gradient(145deg, #f0f0f0, #cacaca)';
        }, 300);
        
    } catch (error) {
        display.value = 'Error';
        setTimeout(() => {
            clearDisplay();
        }, 2000);
    }
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        appendToDisplay(key);
    } else if (key === '.') {
        appendToDisplay('.');
    } else if (key === '+') {
        appendToDisplay('+');
    } else if (key === '-') {
        appendToDisplay('-');
    } else if (key === '*') {
        appendToDisplay('*');
    } else if (key === '/') {
        event.preventDefault(); // Prevent browser search
        appendToDisplay('/');
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearDisplay();
    } else if (key === 'Backspace') {
        event.preventDefault();
        deleteLast();
    }
});

// Initialize display
display.value = '';

// Add hover effects for better interactivity
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});