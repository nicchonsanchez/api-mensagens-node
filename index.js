// Local onde sua API está rodando
const API_URL = 'http://localhost:3000/mensagens';
const mensagensList = document.getElementById('mensagens-list');

async function fetchmensagens() {
    console.log(`[Frontend] Tentando buscar dados de: ${API_URL}`);
    
    try {
        const response = await fetch(API_URL);
        
        // Verifica se a resposta foi bem-sucedida (status 200)
        if (!response.ok) {
            throw new Error(`Erro na API: Status ${response.status} ${response.statusText}`);
        }

        const mensagens = await response.json();
        
        console.log('[Frontend] Dados recebidos com sucesso:', mensagens);

        // Limpa a lista antes de preencher
        mensagensList.innerHTML = ''; 

        if (mensagens.length === 0) {
            mensagensList.innerHTML = '<p>Nenhuma mensagem encontrada na base de dados.</p>';
            return;
        }
        
        // Itera sobre os usuários e cria os elementos HTML
        mensagens.forEach(msg => {
            const listItem = document.createElement('li');
            listItem.className = 'msg-item';
            
            listItem.innerHTML = `
                <strong>${msg.name+" | "+msg.date}</strong>
                ID: ${msg.id}<br><br>
                Email: ${msg.email}<br>
                WhatsApp: ${msg.whatsapp}<br>
                Mensagem: ${msg.message}
            `;
            mensagensList.appendChild(listItem);
        });

    } catch (error) {
        console.error('[Frontend] Falha na Conexão/Requisição:', error);
        
        // Exibe uma mensagem de erro clara para o usuário
        mensagensList.innerHTML = `
            <li class="msg-item" style="background: #f8d7da; color: #721c24;">
                <p><strong>ERRO DE CONEXÃO:</strong> Não foi possível buscar os usuários.</p>
                <p>Por favor, verifique no seu Terminal se:</p>
                <ol>
                    <li>O servidor Node.js está rodando (npm run dev).</li>
                    <li>Você adicionou os cabeçalhos <span style="font-family: monospace;">Access-Control-Allow-Origin: *</span> no seu <span style="font-family: monospace;">server.js</span> para resolver o CORS.</li>
                </ol>
            </li>
        `;
    }
}

fetchmensagens();