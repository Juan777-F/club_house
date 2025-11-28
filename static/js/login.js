// Toggle mostrar/ocultar contraseña
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');

if (togglePassword) {
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Cambiar icono
        this.classList.toggle('fa-eye');
        this.classList.toggle('fa-eye-slash');
    });
}

// Animación de entrada para los inputs cuando se hace focus
const inputs = document.querySelectorAll('.input-group input');
inputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
        this.parentElement.style.transition = 'transform 0.3s ease';
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
});

// Efecto de ripple en el botón de login
const btnLogin = document.querySelector('.btn-login');
if (btnLogin) {
    btnLogin.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s ease-out';
        ripple.style.pointerEvents = 'none';
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
}

// Agregar la animación de ripple al CSS dinámicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Validación del formulario en tiempo real
const form = document.querySelector('.login-form');
const usernameInput = form.querySelector('input[name="username"]');
const passwordInputField = form.querySelector('input[name="password"]');

function validateInput(input, minLength = 3) {
    const value = input.value.trim();
    if (value.length < minLength) {
        input.style.borderColor = 'rgba(255, 68, 68, 0.6)';
        return false;
    } else {
        input.style.borderColor = 'rgba(0, 188, 212, 0.6)';
        return true;
    }
}

if (usernameInput) {
    usernameInput.addEventListener('input', function() {
        validateInput(this, 3);
    });
}

if (passwordInputField) {
    passwordInputField.addEventListener('input', function() {
        validateInput(this, 4);
    });
}

// Validación antes de enviar el formulario
if (form) {
    form.addEventListener('submit', function(e) {
        const usernameValid = validateInput(usernameInput, 3);
        const passwordValid = validateInput(passwordInputField, 4);
        
        if (!usernameValid || !passwordValid) {
            e.preventDefault();
            
            // Mostrar alerta personalizada
            showAlert('Por favor, completa todos los campos correctamente', 'error');
        } else {
            // Agregar efecto de loading al botón
            btnLogin.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Iniciando sesión...';
            btnLogin.disabled = true;
        }
    });
}

// Función para mostrar alertas personalizadas
function showAlert(message, type = 'error') {
    // Remover alertas existentes
    const existingAlert = document.querySelector('.custom-alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    const alert = document.createElement('div');
    alert.className = `custom-alert alert-${type}`;
    alert.innerHTML = `
        <i class="fas fa-${type === 'error' ? 'exclamation-circle' : 'check-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Añadir estilos
    alert.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(26, 34, 44, 0.95);
        backdrop-filter: blur(10px);
        padding: 15px 20px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        gap: 10px;
        color: ${type === 'error' ? '#ff4444' : '#00ff88'};
        border: 2px solid ${type === 'error' ? '#ff4444' : '#00ff88'};
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        z-index: 10000;
        animation: slideInRight 0.5s ease-out;
        font-size: 0.95rem;
    `;
    
    document.body.appendChild(alert);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        alert.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => alert.remove(), 500);
    }, 3000);
}

// Agregar animaciones para las alertas
const alertStyle = document.createElement('style');
alertStyle.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(alertStyle);

// Efecto hover en botones sociales
const socialButtons = document.querySelectorAll('.btn-social');
socialButtons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Animación del logo al cargar
window.addEventListener('load', function() {
    const logo = document.querySelector('.logo');
    if (logo) {
        setTimeout(() => {
            logo.style.transform = 'scale(1.1)';
            setTimeout(() => {
                logo.style.transform = 'scale(1)';
            }, 300);
        }, 500);
    }
});

// Efecto de parallax en las partículas con el mouse
document.addEventListener('mousemove', function(e) {
    const particles = document.querySelectorAll('.particle');
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    particles.forEach((particle, index) => {
        const speed = (index + 1) * 15;
        const x = (mouseX * speed) - (speed / 2);
        const y = (mouseY * speed) - (speed / 2);
        
        particle.style.transition = 'transform 0.3s ease-out';
        particle.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// Preload animation
document.body.style.opacity = '0';
window.addEventListener('load', function() {
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// Auto-focus en el primer input
window.addEventListener('load', function() {
    const firstInput = document.querySelector('.input-group input');
    if (firstInput) {
        setTimeout(() => firstInput.focus(), 500);
    }
});

// Efecto typing en el subtítulo (opcional)
const subtitle = document.querySelector('.subtitle');
if (subtitle) {
    const text = subtitle.textContent;
    subtitle.textContent = '';
    let i = 0;
    
    function typeWriter() {
        if (i < text.length) {
            subtitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    }
    
    setTimeout(typeWriter, 1000);
}