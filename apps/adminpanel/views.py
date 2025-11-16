from django.shortcuts import render

# Create your views here.
# def login(request):
#     return render(request, 'login.html')

def admin_home_view(request):
    return render(request, 'adminpanel/home.html')