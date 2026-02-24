const API_URL = 'http://localhost:5000/api/produtos';

const form = document.getElementById('produtoForm');
const produtoIdInput = document.getElementById('produtoId');
const nomeInput = document.getElementById('nome');
const descricaoInput = document.getElementById('descricao');
const quantidadeInput = document.getElementById('quantidade');
const precoInput = document.getElementById('preco');
const cancelarBtn = document.getElementById('cancelar');
const produtosBody = document.getElementById('produtosBody');
const searchInput = document.getElementById('searchInput');

let todosProdutos = [];

// Carregar produtos ao iniciar
loadProdutos();

// Pesquisa em tempo real
searchInput.addEventListener('input', (e) => {
    const termo = e.target.value.toLowerCase();
    const produtosFiltrados = todosProdutos.filter(produto => 
        produto.nome.toLowerCase().includes(termo) || 
        produto.descricao.toLowerCase().includes(termo)
    );
    renderProdutos(produtosFiltrados);
});

// Submeter formulário
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const produto = {
        nome: nomeInput.value,
        descricao: descricaoInput.value,
        quantidade: parseInt(quantidadeInput.value),
        preco: parseFloat(precoInput.value)
    };

    const id = produtoIdInput.value;
    
    if (id) {
        await updateProduto(id, produto);
        await loadProdutos(); // Recarrega para atualizar
    } else {
        await createProduto(produto); // Já adiciona direto na lista
    }
    
    resetForm();
});

// Cancelar edição
cancelarBtn.addEventListener('click', resetForm);

async function loadProdutos() {
    try {
        const response = await fetch(API_URL);
        todosProdutos = await response.json();
        renderProdutos(todosProdutos);
    } catch (error) {
        console.error('Erro ao carregar produtos:', error);
    }
}

function renderProdutos(produtos) {
    produtosBody.innerHTML = '';
    
    if (produtos.length === 0) {
        produtosBody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:20px; color:#999;">Nenhum produto encontrado</td></tr>';
        return;
    }
    
    produtos.forEach(produto => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${produto.id}</td>
            <td>${produto.nome}</td>
            <td>${produto.descricao}</td>
            <td>${produto.quantidade}</td>
            <td>R$ ${produto.preco.toFixed(2)}</td>
            <td>
                <button class="action-btn edit-btn" onclick="editProduto(${produto.id})">Editar</button>
                <button class="action-btn delete-btn" onclick="deleteProduto(${produto.id})">Excluir</button>
            </td>
        `;
        produtosBody.appendChild(row);
    });
}

async function createProduto(produto) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(produto)
        });
        const novoProduto = await response.json();
        
        // Adiciona o novo produto à lista e atualiza a visualização
        todosProdutos.push(novoProduto);
        renderProdutos(todosProdutos);
        
        // Scroll suave até o final da tabela para mostrar o novo produto
        setTimeout(() => {
            const table = document.getElementById('produtosTable');
            table.scrollIntoView({ behavior: 'smooth', block: 'end' });
        }, 100);
    } catch (error) {
        console.error('Erro ao criar produto:', error);
    }
}

async function updateProduto(id, produto) {
    try {
        await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(produto)
        });
    } catch (error) {
        console.error('Erro ao atualizar produto:', error);
    }
}

async function editProduto(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const produto = await response.json();
        
        produtoIdInput.value = produto.id;
        nomeInput.value = produto.nome;
        descricaoInput.value = produto.descricao;
        quantidadeInput.value = produto.quantidade;
        precoInput.value = produto.preco;
        
        cancelarBtn.style.display = 'block';
        form.querySelector('button[type="submit"]').textContent = 'Atualizar';
    } catch (error) {
        console.error('Erro ao carregar produto:', error);
    }
}

async function deleteProduto(id) {
    if (!confirm('Deseja realmente excluir este produto?')) return;
    
    try {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        
        // Remove da lista local e atualiza
        todosProdutos = todosProdutos.filter(p => p.id !== id);
        renderProdutos(todosProdutos);
    } catch (error) {
        console.error('Erro ao excluir produto:', error);
    }
}

function resetForm() {
    form.reset();
    produtoIdInput.value = '';
    cancelarBtn.style.display = 'none';
    form.querySelector('button[type="submit"]').textContent = 'Salvar';
    searchInput.value = '';
}
