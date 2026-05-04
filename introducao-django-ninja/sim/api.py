from ninja import NinjaAPI

api = NinjaAPI()



from django.middleware.csrf import get_token

@api.get('set-csrf-token/')
def get_csrf_token(request):
    return {
        "csrftoken": get_token(request)
    }



from . import schemas
from django.contrib.auth import authenticate, login

@api.post('login/')
def login_view(request, payload: schemas.SignInSchema):
    user = authenticate(
        request=request,
        username=payload.email,
        password=payload.password
    )

    if user is not None:
        login(request, user)
        return {
            'success': True
        }

    return {
        "success": False,
        "message": "Credenciais inválidas"
    }



from ninja.security import django_auth
from django.contrib.auth import logout

@api.post("logout/", auth=django_auth)
def logout_view(request):
    logout(request)

    return {
        "message": "Deslocago"
    }



@api.get("user/", auth=django_auth)
def user(request):
    secret_fact = (
        "The moment one gives close attention to any thing, even a blade of grass",
        "it becomes a mysterious, awesome, indescribably magnificent world in itself."
    )

    return {
        "username": request.user.username,
        "email": request.user.email,
        "secret_fact": secret_fact
    }



from .models import CustomUser as User

@api.post("register/")
def register(request, payload: schemas.SignInSchema):
    try:
        User.objects.create_user(
            username=payload.email,
            email=payload.email,
            password=payload.password
        )

        return {
            'success': "Usuario registrado com sucesso"
        }
    
    except Exception as e:
        return {
            "error": str(e)
        }