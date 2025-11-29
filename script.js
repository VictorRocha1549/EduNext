// --- NAVEGACIÓN SPA ---
function showSection(sectionId) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active-view'));
    const target = document.getElementById(sectionId);
    if(target) target.classList.add('active-view');
    
    // Actualizar menú
    document.querySelectorAll('.nav-links a').forEach(a => {
        a.classList.remove('active');
        if(a.getAttribute('onclick')?.includes(sectionId)) a.classList.add('active');
    });
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Scroll suave al catálogo (usado por los botones de "Ver más")
function scrollToElement(elementId) {
    const el = document.getElementById(elementId);
    if(el) {
        el.scrollIntoView({ behavior: 'smooth' });
    }
}

// --- CARRUSEL ---
function scrollPillars(direction) {
    const container = document.getElementById('pillarsScroll');
    const scrollAmount = 300; 
    if (direction === 1) container.scrollLeft += scrollAmount;
    else container.scrollLeft -= scrollAmount;
}

// --- MODALES ---
function openModal(modalId) {
    const m = document.getElementById(modalId);
    if(m) {
        m.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const m = document.getElementById(modalId);
    if(m) {
        m.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

window.onclick = function(e) {
    if(e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// --- FORMULARIO ---
function handleForm(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const original = btn.innerText;
    btn.innerText = "Enviando...";
    btn.disabled = true;
    
    setTimeout(() => {
        btn.innerText = original;
        btn.disabled = false;
        e.target.reset();
        openModal('modal-success');
    }, 1500);
}

// --- MENU MOVIL ---
function toggleMenu() {
    const nav = document.querySelector('.nav-links');
    if (nav.style.display === 'flex') {
        nav.style.display = 'none';
    } else {
        nav.style.display = 'flex';
        nav.style.flexDirection = 'column';
        nav.style.position = 'absolute';
        nav.style.top = '70px';
        nav.style.left = '0';
        nav.style.width = '100%';
        nav.style.background = 'white';
        nav.style.padding = '20px';
        nav.style.boxShadow = '0 5px 10px rgba(0,0,0,0.1)';
    }
}