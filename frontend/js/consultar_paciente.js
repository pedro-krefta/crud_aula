let resposta = document.getElementById('resposta')
let btn_consultar = document.getElementById('btn_consultar')

btn_consultar.addEventListener('click', (e)=>{
    e.preventDefault()
    const id = document.getElementById('id').value

    fetch(`http://localhost:3000/paciente/${id}`)
    .then(res => res.json())
    .then(dados =>{
        console.log(id)
        resposta.innerHTML = ''
        resposta.innerHTML += `<p> nome: ${dados.nome} <br> Peso: ${dados.peso} <br> altura: ${dados.altura}</p>`
        document.querySelector('form').reset()
    })
    .catch((err)=>{
        console.error('Erro ao cadastrar o paciente',err)
    })
})