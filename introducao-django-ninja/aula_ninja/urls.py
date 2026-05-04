from django.contrib import admin
from django.urls import path, include
from sim.api import api as sim_api

urlpatterns = [
    path('admin/', admin.site.urls),
    path('cadastro/', include('cadastro.urls')),
    path('api/', sim_api.urls)
]
