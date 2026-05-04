from ninja import NinjaAPI, Schema, ModelSchema, UploadedFile
from .models import Livro
from django.shortcuts import get_object_or_404
from django.forms.models import model_to_dict



# para alterar o serualizador de dados, podendo mudar para xml

# import orjson
# from ninja.parser import Parser
# from django.http import HttpRequest

# class ORJSONParser(Parser):
#     def parse_body(self, request: HttpRequest):
#         return orjson.loads(request.body)

# api = NinjaAPI(parser=ORJSONParser)



api = NinjaAPI()

@api.get('livros/')
def listar(request):
    
    # retorna query_set que nao é serializavel
    livros = Livro.objects.all()

    # transformar query_set em uma lista de objetos
    response = [
        {
            'id': i.id,
            'titulo': i.titulo,
            'descricao': i.descricao,
            'autor': i.autor        
        } 
        for i in livros
    ]

    return response

    # return livros nao é possivel porque nao é serializavel



# parametro de url
# /cadastro/api/livro/1
@api.get('livro/{id}')
def detalhar_livro(request, id: int):
    
    # retorna query_set
    livro = get_object_or_404(Livro, id=id)

    # funcao preparada para passar um unico query_set para dicionario
    return model_to_dict(livro)



# parametros de consulta
# /cadastro/api/livro_consulta?id=1
@api.get('livro_consulta/')
def detalhar_livro_consulta(request, id: int = 1):
    livro = get_object_or_404(Livro, id=id)
    return model_to_dict(livro)



# originalmente teria que fazer dessa forma, podendo fazer um schema

# @api.post('livro/')
# def criar_livro(request, titulo: str, descricao: str, autor: str):
#     ...


# class LivroSchema(Schema):
#     titulo: str
#     descricao: str
#     autor: str = None


# outra versao levando em conta que a model ja existe
class LivroSchema(ModelSchema):
    class Meta:
        model = Livro
        # fields = ['titulo', 'descricao', 'autor']
        fields = "__all__"

# ao definir response o prorpio parser vai saber que tem que 
# fazer parser do model do para livroschema
@api.post('livro/', response=LivroSchema)
def criar_livro(request, livro: LivroSchema):
    novo_livro = livro.dict()

    # livro = Livro(
    #     titulo = novo_livro['titulo'],
    #     descricao = novo_livro['descricao'],
    #     autor = novo_livro['autor']
    # )

    # versao com kwargs
    livro = Livro(**novo_livro)
    livro.save()

    return livro



# versao para caso queira receber varios ao mesmo tempo
# from typing import List

# @api.post('livros/', response=LivroSchema)
# def criar_livros(resquet, livros: List[LivroSchema]):
#     novos_livros = livros.dict()
#     livros = Livro(**novos_livros)
#     livros.save()
#     return livros



# enviando arquivo
@api.post('file/')
def file_upload(request, file: UploadedFile):
    print(file.size())
    return file.size()

# para testar

# pip install requests
# import requests

# file = {
#     'file': open('imagemaleatoria.png', 'rb')
# }

# response = requests.post(
#     'http//127.0.0.1:8000/cadastro/api/file', 
#     files=file
# )

# print(response.text)