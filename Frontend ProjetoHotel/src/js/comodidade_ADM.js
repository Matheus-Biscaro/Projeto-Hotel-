$(document).ready(function(){

    $.ajax({
        url: 'http://localhost:3333/comodidade',
        method: 'GET',
        dataType: 'json',
        success: function(data){
            console.log(data)
            var table = $('#cadastro tbody')
            $.each(data, function(index, item){
                table.append('<tr id="line">' + '<td id="code">' + item.id_Comodidade + '</td>' +
                    '<td>' + item.nome_Comodidade+ '</td>' +
                    '<td>' + item.tipo_Comodidade + '</td>' +
                    '<td>' + item.preco_Comodidade + '</td>' +
                    '<td><button type="button" class="btn btn-success" data-bs-toggle="modal" data-bs-target="#updateModal" data-id="' + item.id_Comodidade + '" id="btnEditar">Editar</button</td>' + '<td><button type="button" class="btn btn-danger" data-bs-toggle="modal" data-bs-target="#deleteModal" data-id="' + item.id_Comodidade + '" id="btnDelete">Excluir</button</td>'
                )
            })
        }
    })
    $('#btnSalvar').on('click', function () {
        $('#form').on('click', function (event) {
            event.preventDeFault();
        })
        var id_Comodidade = $('#m-id').val();
        var nome_Comodidade = $('#m-nome').val();
        var tipo_Comodidade = $('#m-tipo').val();
        var preco_Comodidade = $('#m-valor').val().replace(',','.');
        if (id_Comodidade != '' && nome_Comodidade != '' && tipo_Comodidade != '' && preco_Comodidade != ''){
            $.ajax({
                url: 'http://localhost:3333/comodidade',
                method: 'POST',
                cache: false,
                dataType: 'json',
                data: {
                    id_Comodidade: id_Comodidade,
                    nome_Comodidade: nome_Comodidade,
                    tipo_Comodidade: tipo_Comodidade,
                    preco_Comodidade: preco_Comodidade
                },
                success: function() {
                    alert('Comodidade cadastrado com sucesso.')
                    $('#form').each(function() {
                        this.reset();
                        $('#addModal').modal('hide')
                    })
                    location.reload();
                }
            })
        } else {
            $('#addModal').modal('hide')
            alert('Preencha corretamente os campos')
        }
    })

    $(document).on('click', '#btnEditar', function() {
        var line = $(this).closest('tr');
        var id = line.find('#code').text();
        console.log(id);

        $.ajax({
            url: 'http://localhost:3333/comodidade/' + id,
            method: 'GET',
            dataType: 'json',
            success: function(data) {
                console.log(data)
                $('#u-nome').val(data.nome_Comodidade);
                $('#u-tipo').val(data.tipo_Comodidade);
                $('#u-valor').val(data.preco_Comodidade);

                $('#updateModal').modal('show')
            },
            error: function(error) {
                console.log(error)
                console.log('Não foi possível recuperar os dados')
            }
        })

        $(document).on('click', '#btnAlterar', function () {
            var novoNome = $('#u-nome').val();
            var novoTipo = $('#u-tipo').val();
            var novoValor = $('#u-valor').val().replace(',','.')

            if (novoNome != '' && novoTipo != '' && novoValor != ''){
                $.ajax({
                    url: 'http://localhost:3333/comodidade/' + id,
                    method: 'PUT',
                    dataType: 'json',
                    data: {
                        nome_Comodidade: novoNome,
                        tipo_Comodidade: novoTipo,
                        preco_Comodidade: novoValor
                    },
                    success: function() {
                        alert('Comodidade atualizada com sucesso!');
                        $('#updateModal').modal('hide');
                        location.reload()
                    },
                    error: function (error) {
                        alert('Não foi possível atualizar comodidade.')
                        $('#updateModal').modal('hide');
                        console.log(error)
                        location.reload();
                    }
                })
            } else {
                alert('Falha ao atualizar o produto')
            }
        })
    })

    $(document).on('click', '#btnDelete', function () {
        var line = $(this).closest('tr')
        var id = line.find('#code').text();

        $('#deleteModal').modal('show');

        $(document).on('click', '#btnSim', function () {
            $.ajax({
                url: 'http://localhost:3333/comodidade/' + id,
                method: 'DELETE',
                success: function(){
                    line.remove();
                    alert('Comodidade excluido com sucesso!')
                    location.reload();
                },
                error: function(error){
                    alert('Não foi possível excluir Comodidade.')
                    console.log(error)
                }
            })
        })
    })

    
})