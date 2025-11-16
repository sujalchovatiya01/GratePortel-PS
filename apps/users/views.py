from django.shortcuts import render, redirect
from django.contrib.auth import authenticate, login, logout
from django.contrib import messages
from .forms import UserLoginForm, UserSignupForm
from django.contrib.auth.decorators import login_required

def signup(request):
    if request.method == 'POST':
        form = UserSignupForm(request.POST)
        if form.is_valid():
            user = form.save(commit=False)
            user.first_name = form.cleaned_data['first_name']
            user.last_name = form.cleaned_data['last_name']
            user.role = form.cleaned_data['role']
            user.save()
            messages.success(request, "Account created successfully! You can login now.")
            return redirect('login')
    else:
        form = UserSignupForm()
    return render(request, 'users/signup.html', {'form': form})

def user_login(request):
    if request.method == 'POST':
        username = request.POST.get('username')
        password = request.POST.get('password')

        user = authenticate(request, username=username, password=password)
        if user is not None:
            login(request, user)  # Django login

            # Role-based redirection
            if user.role == 'Student':
                return redirect('student')
            elif user.role == 'Faculty':
                return redirect('faculty')
            # elif user.role == 'Admin':
            #     return redirect('admin_home')
            else:
                messages.error(request, "Role not assigned. Contact admin.")
                return redirect('login')
        else:
            messages.error(request, "Invalid username or password")
            return redirect('login')

    return render(request, 'users/login.html')

@login_required(login_url='login')
def user_logout(request):
    logout(request)
    messages.success(request, "Logged out successfully!")
    return redirect('login')
