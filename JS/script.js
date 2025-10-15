document.addEventListener('DOMContentLoaded', () => {
    // url  por de la tarea 
    const API_URL = 'http://www.raydelto.org/agenda.php'; 
    const contactList = document.getElementById('contact-list');
    const addContactForm = document.getElementById('add-contact-form');
    const loadMessage = document.getElementById('load-message');

    // esta funcion se usa para obtener y mostrar  los contactos 
    function cargarContactos() {
        loadMessage.textContent = 'Contactos existentes y agregados';
        loadMessage.classList.remove('hidden');
        contactList.innerHTML = '';

        //  uso de fet y get 
        fetch(API_URL, { method: 'GET' })
            .then(function(resultado) {
                if (!resultado.ok) {
                    throw new Error('Error al obtener datos: ' + resultado.status);
                }
                
                return resultado.json();
            })
            .then(function(contactos) {
                loadMessage.classList.add('hidden'); 
                
                if (!Array.isArray(contactos) || contactos.length === 0) {
                    contactList.innerHTML = '<li class="info-message">No hay contactos, o la API fue reseteada.</li>';
                    return;
                }

                // aqui se muestran todos todos los contactos en el listado
                contactos.forEach(contact => {
                    const listItem = document.createElement('li');
                    listItem.className = 'contact-item';
                    
                    const nombre = contact.nombre || 'N/A';
                    const apellido = contact.apellido || 'N/A';
                    const telefono = contact.telefono || 'N/A';
                    
                    listItem.innerHTML = `
                        <p><strong>${nombre} ${apellido}</strong></p>
                        <p>Teléfono: ${telefono}</p>
                    `;
                    contactList.appendChild(listItem);
                });
            })
            .catch(error => {
                console.error('Error al cargar contactos (CORS/Red):', error);
               
                loadMessage.textContent = ` ¡FALLO  DE CONEXIoN! se recomienda  Ejecutar en otro navegador. Error: ${error.message}.`;
            });
    }

    // Función para almacenar un nuevo contacto (Método POST)
    addContactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        
        const newContact = {
            nombre: document.getElementById('nombre').value,
            apellido: document.getElementById('apellido').value,
            telefono: document.getElementById('telefono').value
        };

        try {
            
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json' 
                },
                body: JSON.stringify(newContact) 
            });

            if (!response.ok) {
                throw new Error(`Error HTTP al guardar: ${response.status}`);
            }

            alert('Contacto agregado correctamente.  Cargadno  lista para visualizar.');
            addContactForm.reset();
            
            // Recargar la lista para mostrar el contacto  agregado
            cargarContactos(); 

        } catch (error) {
            console.error('Error al agregar el contacto:', error);
            alert(' Error al agregar el contacto: ' + error.message);
        }
    });

    //  carga de contactos
    cargarContactos();
});