// Criando o CRUD - CREATE / READ / UPDATE / DELETE

$(document).ready(function () {

    // mostrando os produtos - GET
    $.ajax({
        url: 'http://localhost:3333/quarto', //endereço
        method: 'GET', //tipo de requisição
        dataType: 'json', //tipo de dados
        success: function (data) {
            console.log(data)
            var table = $('#cadastro tbody')
            $.each(data, function (index, item) {
                table.append('<tr id="line">' +
                    '<td id="code">' + item.id_Quarto + '</td>' +
                    '<td>' + item.andar_Quarto + '</td>' +
                    '<td>' + item.tipo_Quarto + '</td>' +
                    '<td>' + item.capacidade_Quarto + '</td>' +
                    '<td>' + item.preço_Quarto + '</td>' +
                    '<td>' + item.id_Comodidade + '</td>' +
                    '<td><button type="button" class="btn btn-success" data-bs-toggle="modal" data-bs-target="#updateModal" data-id="' + item.id_Quarto + '" id="btnEditar">Editar</button></td>' +
                    '<td><button type="button" class="btn btn-danger" data-bs-toggle="modal" data-bs-target="#deleteModal" data-id="' + item.andar_Quarto + '" id="btnDelete">Excluir</button></td>' +
                    '</tr>'
                )
            }
            )
        }
    })

    //Cadastrando um novo produto - POST
    $('#btnSalvar').on('click', function () { //quando o botão salvar receber o evento click vai chamar a função

        //previne o envio do formulário em branco
        $('#form').on('click', function (event) {
            event.preventDefault();
        })

        //ler o conteúdo dos inputs e armazená-los em variáveis

        var id_Quarto = $('#m-id').val();
        var andar_Quarto = $('#m-andar').val();
        var tipo_Quarto = $('#m-tipo').val();
        var capacidade_Quarto = $('#m-capacidade').val();
        var preço_Quarto = $('#m-preco').val().replace(',', '.')
        var id_Comodidade=$('#m-idC').val();

     
        //verificar se todos os campos estão preenchidos
        if (id_Quarto !='' && andar_Quarto != '' && tipo_Quarto != '' && capacidade_Quarto != ''  && preço_Quarto != '' && id_Comodidade != ''  ) {
            //enviar o post
            console.log(id_Quarto)
            console.log(andar_Quarto)
            $.ajax({
                url: 'http://localhost:3333/quarto',
                method: 'POST',
                cache: false,
                dataType: 'json',
                data: {
                    id_Quarto: id_Quarto,
                    andar_Quarto: andar_Quarto,
                    tipo_Quarto: tipo_Quarto,
                    capacidade_Quarto: capacidade_Quarto,
                    preço_Quarto: preço_Quarto,
                    id_Comodidade: id_Comodidade

                },
                
                success: function () {
                    alert('Quarto cadastrado com sucesso.')
                    //emito um alerta
                    $('#form').each(function () {
                        this.reset(); //limpa o formulário
                        $('#addModal').modal('hide')//esconde o modal após o envio das informações
                    })
                    location.reload(); //atualizar a página automaticamente
                },
                error: function(err){
                    alert('Não foi possível cadastrar o produto.');
                    console.log(err)
                }
            })
        } else {
            $('#addModal').modal('hide') //oculta o modal
            alert('Preencha corretamente os campos!')
        }
    })

    // Atualizando os produtos- Update

    $(document).on('click', '#btnEditar', function () {
        // recuperação do cod do protudo 
        var line = $(this).closest('tr');
        var id = line.find('#code').text()
        console.log(id);

        // recuperacao dos dados - GET
        $.ajax({
            url: 'http://localhost:3333/quarto/' + id, //envia o cod do protudo no endereço
            method: 'GET',
            dataType: 'json',
            success: function (data) {
                $('#u-id').val(data.id_Quarto);
                $('#u-andar').val(data.andar_Quarto)
                $('#u-tipo').val(data.tipo_Quarto)
                $('#u-capacidade').val(data.capacidade_Quarto)
                $('#u-preco').val(data.preço_Quarto)

                $('#updateModal').modal('show')//mostra o modal
            },

            error: function (error) {
                console.log(error)
                console.log('Não foi possível recuperar os dados')
            }


        })


        

        // Alteração de dados-PUT
        $(document).on('click', '#btnAlterar', function () {
            // ler os dados dos inputs e armazenar am variaveis 
            
            var novoAndar = $('#u-andar').val()
            var novoTipo = $('#u-tipo').val()
            var novaCapacidade = $('#u-capacidade').val()
            var novoPreco = $('#u-preco').val().replace(',', '.')

            // verificar se os campos estão vazios 
            if ( novoAndar != '' && novoTipo != '' && novaCapacidade != '' && novoPreco != '') {
                // envia requisição via ajax
                $.ajax({
                    url: 'http://localhost:3333/quarto/' + id,
                    method: 'PUT',
                    dataType: 'json',
                    data: {
                        andar_Quarto: novoAndar,
                        tipo_Quarto: novoTipo,
                        capacidade_Quarto: novaCapacidade,
                        preço_Quarto: novoPreco
                    },
                    success: function () {

                        alert('Produto adcionado com sucesso')
                        $('#updateModal').modal('hide')
                        location.reload()
                    },
                    error: function (error) {
                        alert('Não foi possivel atualizar o produto ')
                        $('#updateModal').modal('hide')
                        console.log(error)
                        location.reload()

                    }
                })
            } else {
                alert('Falha em atualizar o produto')
                console.log('teste')
            }
        })
    })


    // Excluir o produto= DELETE

    $(document).on('click', '#btnDelete', function () {
        var line = $(this).closest('tr')
        var id = line.find('#code').text()

        $('#deleteModal').modal('show')


        $(document).on('click', '#btnSim', function () {
            $.ajax({
                url: 'http://localhost:3333/quarto/' + id,
                method: 'DELETE',
                success: function () {
                    line.remove();
                    alert('Produto excluido com sucesso')
                    location.reload()
                },
                error: function (error) {
                    alert('não foi possivel excluir o produto')
                    console.log(error)
                }
            })
        })
    })



})

