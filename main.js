const url = 'https://dummyjson.com/recipes/search?q=Margherita'

function capturarDado() {
  let inputrecet = document.getElementById("receitas").value
  buscarAPI(inputrecet)
  console.log(inputrecet);
}

async function buscarAPI(inputrecet) {
  let dados = await fetch(`https://dummyjson.com/recipes/search?q=${inputrecet}`).then(Response => Response.json())

  console.log(dados);
  // Passa o objeto completo 'dados' para a tela
  tela(dados)
}


function tela(dados){
  // 1. O PONTO CHAVE: Defina a lista de receitas acessando a propriedade 'recipes'
  const listaReceitas = dados.recipes; 

  const containerReceita = document.getElementById("receita");
    
    // Limpa qualquer conteúdo anterior
    containerReceita.innerHTML = '';



    // Função auxiliar para criar listas (ingredientes ou instruções)
    const criarLista = (array, tipo = 'ul') => 
        `<${tipo}>${array.map(item => `<li>${item}</li>`).join('')}</${tipo}>`;

    // 3. CORREÇÃO: Itera sobre 'listaReceitas'
    listaReceitas.forEach(receita => {
        
        // 3. Formata os arrays internos
        const ingredientesHtml = criarLista(receita.ingredients, 'ul');
        const instrucoesHtml = criarLista(receita.instructions, 'ol');

        // 4. Monta o HTML do cartão para a receita atual
        const cardHtml = `
            <div class="receita-card">
                <h2>${receita.name}</h2>
                <img src="${receita.image}" alt="Imagem de ${receita.name}"  class="receita-imagem">
                
                <p><strong>Dificuldade:</strong> ${receita.difficulty}</p>
                <p><strong>Tempo Total:</strong> ${receita.prepTimeMinutes + receita.cookTimeMinutes} min</p>

                <h3>Ingredientes</h3>
                ${ingredientesHtml}
                
                <h3>Instruções</h3>
                ${instrucoesHtml}
            </div>
        `;
        
        // 5. Adiciona o HTML formatado ao container
        containerReceita.innerHTML += cardHtml;
    });
}