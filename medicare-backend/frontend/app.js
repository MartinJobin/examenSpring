let token = null;
let userRole = null;
const API_URL = 'http://localhost:8080/api';

// ========== AUTENTICACIÓN ==========
async function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch(API_URL + '/medicos', {
            headers: {
                'Authorization': 'Basic ' + btoa(username + ':' + password)
            }
        });

        if (response.ok) {
            token = btoa(username + ':' + password);
            userRole = username === 'admin' ? 'ADMIN' : 'USER';

            document.getElementById('loginSection').classList.add('d-none');
            document.getElementById('dashboardSection').classList.remove('d-none');
            document.getElementById('userRoleBadge').textContent = userRole;

            loadMedicos();
            loadPacientes();
        } else {
            document.getElementById('loginError').classList.remove('d-none');
        }
    } catch (error) {
        document.getElementById('loginError').classList.remove('d-none');
    }
}

function logout() {
    token = null;
    userRole = null;
    document.getElementById('dashboardSection').classList.add('d-none');
    document.getElementById('loginSection').classList.remove('d-none');
    document.getElementById('loginError').classList.add('d-none');
}

// ========== MÉDICOS ==========
async function loadMedicos() {
    try {
        const response = await fetch(API_URL + '/medicos', {
            headers: { 'Authorization': 'Basic ' + token }
        });
        const medicos = await response.json();
        renderMedicos(medicos);
    } catch (error) {
        console.error('Error:', error);
    }
}

function renderMedicos(medicos) {
    const container = document.getElementById('medicosList');
    const isAdmin = userRole === 'ADMIN';

    let html = `<table class="table table-striped">
        <thead><tr>
            <th>ID</th><th>Nombre</th><th>Cédula</th><th>Especialidad</th>
            ${isAdmin ? '<th>Acciones</th>' : ''}
        </tr></thead><tbody>`;

    medicos.forEach(m => {
        html += `<tr>
            <td>${m.id}</td>
            <td>${m.nombre}</td>
            <td>${m.cedula}</td>
            <td>${m.perfil?.especialidad || 'Sin especialidad'}</td>`;
        if (isAdmin) {
            html += `<td>
                <button class="btn btn-sm btn-danger" onclick="deleteMedico(${m.id})">🗑️</button>
            </td>`;
        }
        html += '</tr>';
    });

    html += '</tbody></table>';
    container.innerHTML = html;
}

function showCreateMedico() {
    if (userRole !== 'ADMIN') {
        alert('Solo administradores pueden crear');
        return;
    }
    document.getElementById('medicoFormContainer').innerHTML = `
        <div class="card p-3 mb-3">
            <h5>Nuevo Médico</h5>
            <input id="mNombre" class="form-control mb-2" placeholder="Nombre">
            <input id="mCedula" class="form-control mb-2" placeholder="Cédula">
            <input id="mTelefono" class="form-control mb-2" placeholder="Teléfono">
            <input id="mEmail" class="form-control mb-2" placeholder="Email">
            <input id="mEspecialidad" class="form-control mb-2" placeholder="Especialidad">
            <button class="btn btn-success" onclick="createMedico()">Guardar</button>
            <button class="btn btn-secondary" onclick="document.getElementById('medicoFormContainer').innerHTML=''">Cancelar</button>
        </div>
    `;
}

async function createMedico() {
    const medico = {
        nombre: document.getElementById('mNombre').value,
        cedula: document.getElementById('mCedula').value,
        perfil: {
            telefono: document.getElementById('mTelefono').value,
            email: document.getElementById('mEmail').value,
            especialidad: document.getElementById('mEspecialidad').value
        }
    };

    try {
        const response = await fetch(API_URL + '/medicos', {
            method: 'POST',
            headers: {
                'Authorization': 'Basic ' + token,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(medico)
        });

        if (response.ok) {
            document.getElementById('medicoFormContainer').innerHTML = '';
            loadMedicos();
            alert('✅ Médico creado');
        }
    } catch (error) {
        alert(' Error');
    }
}

async function deleteMedico(id) {
    if (!confirm('¿Eliminar?')) return;

    try {
        const response = await fetch(API_URL + '/medicos/' + id, {
            method: 'DELETE',
            headers: { 'Authorization': 'Basic ' + token }
        });

        if (response.ok) {
            loadMedicos();
            alert(' Eliminado');
        }
    } catch (error) {
        alert(' Error');
    }
}

async function searchByEspecialidad() {
    const especialidad = document.getElementById('searchEspecialidad').value;
    try {
        const response = await fetch(API_URL + '/medicos/especialidad/' + especialidad, {
            headers: { 'Authorization': 'Basic ' + token }
        });
        const medicos = await response.json();
        renderMedicos(medicos);
    } catch (error) {
        alert('Error en búsqueda');
    }
}

// ========== PACIENTES ==========
async function loadPacientes() {
    try {
        const response = await fetch(API_URL + '/pacientes', {
            headers: { 'Authorization': 'Basic ' + token }
        });
        const pacientes = await response.json();
        renderPacientes(pacientes);
    } catch (error) {
        console.error('Error:', error);
    }
}

function renderPacientes(pacientes) {
    const container = document.getElementById('pacientesList');
    const isAdmin = userRole === 'ADMIN';

    let html = `<table class="table table-striped">
        <thead><tr>
            <th>ID</th><th>Nombre</th><th>Cédula</th><th>Teléfono</th>
            ${isAdmin ? '<th>Acciones</th>' : ''}
        </tr></thead><tbody>`;

    pacientes.forEach(p => {
        html += `<tr>
            <td>${p.id}</td>
            <td>${p.nombre}</td>
            <td>${p.cedula}</td>
            <td>${p.telefono}</td>`;
        if (isAdmin) {
            html += `<td>
                <button class="btn btn-sm btn-danger" onclick="deletePaciente(${p.id})">🗑️</button>
            </td>`;
        }
        html += '</tr>';
    });

    html += '</tbody></table>';
    container.innerHTML = html;
}

function showCreatePaciente() {
    if (userRole !== 'ADMIN') {
        alert('Solo administradores pueden crear');
        return;
    }
    document.getElementById('pacienteFormContainer').innerHTML = `
        <div class="card p-3 mb-3">
            <h5>Nuevo Paciente</h5>
            <input id="pNombre" class="form-control mb-2" placeholder="Nombre">
            <input id="pCedula" class="form-control mb-2" placeholder="Cédula">
            <input id="pTelefono" class="form-control mb-2" placeholder="Teléfono">
            <button class="btn btn-success" onclick="createPaciente()">Guardar</button>
            <button class="btn btn-secondary" onclick="document.getElementById('pacienteFormContainer').innerHTML=''">Cancelar</button>
        </div>
    `;
}

async function createPaciente() {
    const paciente = {
        nombre: document.getElementById('pNombre').value,
        cedula: document.getElementById('pCedula').value,
        telefono: document.getElementById('pTelefono').value
    };

    try {
        const response = await fetch(API_URL + '/pacientes', {
            method: 'POST',
            headers: {
                'Authorization': 'Basic ' + token,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(paciente)
        });

        if (response.ok) {
            document.getElementById('pacienteFormContainer').innerHTML = '';
            loadPacientes();
            alert(' Paciente creado');
        }
    } catch (error) {
        alert(' Error');
    }
}

async function deletePaciente(id) {
    if (!confirm('¿Eliminar?')) return;

    try {
        const response = await fetch(API_URL + '/pacientes/' + id, {
            method: 'DELETE',
            headers: { 'Authorization': 'Basic ' + token }
        });

        if (response.ok) {
            loadPacientes();
            alert(' Eliminado');
        }
    } catch (error) {
        alert(' Error');
    }
}

async function searchByNombre() {
    const texto = document.getElementById('searchPaciente').value;
    try {
        const response = await fetch(API_URL + '/pacientes/buscar?texto=' + texto, {
            headers: { 'Authorization': 'Basic ' + token }
        });
        const pacientes = await response.json();
        renderPacientes(pacientes);
    } catch (error) {
        alert('Error en búsqueda');
    }
}
