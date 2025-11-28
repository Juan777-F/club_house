from django.shortcuts import render

# Create your views here.
# core/views.py
from django.shortcuts import render

def home(request):
    return render(request, 'home.html', {})

# Puedes agregar más vistas aquí, como la de login
def login_view(request):
    return render(request, 'login.html', {})