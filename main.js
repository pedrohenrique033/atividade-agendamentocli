function validarLogin(event){

    event.preventDefault()

    const usuarioValido = "admin"
    const senhaValida = "12345"

     const  usuarioInput = document.getElementById("usuario")
     const  senhaInput=document.getElementById("password")
     const  mensagemErro = document.getElementById("mensagem-erro")
     mensagemErro.textContent=""

     const usuario = usuarioInput.value
     const senha = senhaInput.value

     console.log(usuario,senha);


    if(usuario===usuarioValido && senha===senhaValida){
        alert("Login realizado com sucesso! Redirecionando...")
        window.location.href="cadastro.html"
    } else{
        mensagemErro.textContent = "Credenciais Inválidas"
        usuarioInput.focus()
        usuarioInput.value = ""
        senhaInput.value = ""
    }


}

function salvarAgendamento(event){
    
    // Evitar o envio padrão do formulário
    event.preventDefault()
    
    // Coletar os dados do formulário
    const nome = document.getElementById("nome").value
    const email = document.getElementById("email").value
    const telefone = document.getElementById("telefone").value
    const idade = document.getElementById("idade").value
    const data = document.getElementById("data").value
    const hora = document.getElementById("hora").value
    const especialidade = document.getElementById("especialidade").value
    const conveniado = document.querySelector("input[name='conveniado']:checked")?.value
    const servicosSelecionados = document.querySelectorAll("input[name='servico']:checked")
    const sintomas = document.getElementById("sintomas").value
    const medico = document.getElementById("medico").value

    // Armazenando os valores no vetor
    const servicos = Array.from(servicosSelecionados).map(x => x.value)

   
    // Validar data (não pode ser data passada)
    const dataAtual = new Date().toISOString().split('T')[0]
    if (data < dataAtual) {
        alert("Não é possível agendar para datas passadas!")
        return
    }

    // Validar email básico
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
        alert("Por favor, insira um email válido!")
        return
    }
    // Validação da idade
    if(idade > 120){
        alert("Por favor insira uma idade entre 0 e 120")
        return

    }

    // Criar o objeto
    const agendamento = {
        nome,
        email,
        telefone,
        idade: parseInt(idade),
        data,
        hora,
        especialidade,
        conveniado,
        servicos,
        sintomas,
        medico
    }

    // Armazenar em LocalStorage os dados do Agendamento
    localStorage.setItem("agendamento", JSON.stringify(agendamento))
    alert("Agendamento realizado com sucesso!")
    console.log(agendamento)
    
    }