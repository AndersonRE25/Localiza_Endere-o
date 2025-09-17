document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('user-form');
  const inputs = ['nome', 'email', 'cep', 'rua', 'bairro', 'cidade', 'estado'];

  // Restaura dados do localStorage
  const dadosSalvos = JSON.parse(localStorage.getItem('cadastroUsuario'));
  if (dadosSalvos) {
    inputs.forEach(id => {
      document.getElementById(id).value = dadosSalvos[id] || '';
    });
  }

  // Evento de digitação no campo de CEP
  document.getElementById('cep').addEventListener('keyup', (e) => {
    const cep = e.target.value;
    if (cep.length === 8) {
      buscarEndereco(cep);
    }
  });

  // Função que busca o endereço na API ViaCEP
  function buscarEndereco(cep) {
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Erro ao buscar o CEP');
        }
        return response.json();
      })
      .then(data => {
        if (data.erro) {
          alert('CEP não encontrado!');
          return;
        }
        document.getElementById('rua').value = data.logradouro;
        document.getElementById('bairro').value = data.bairro;
        document.getElementById('cidade').value = data.localidade;
        document.getElementById('estado').value = data.uf;
      })
      .catch(err => {
        console.error(err);
        alert('Erro ao buscar o CEP!');
      });
  }

  // Salva os dados no localStorage ao enviar o formulário
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const dados = {};
    inputs.forEach(id => {
      dados[id] = document.getElementById(id).value;
    });

    localStorage.setItem('cadastroUsuario', JSON.stringify(dados));
    alert('Dados salvos com sucesso!');
  });

  // Botão para limpar os dados
  document.getElementById('limpar').addEventListener('click', () => {
    localStorage.removeItem('cadastroUsuario');
    inputs.forEach(id => {
      document.getElementById(id).value = '';
    });
    alert('Dados limpos!');
  });
});
