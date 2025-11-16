from django.contrib import admin
from django.urls import path, include



urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('apps.core.urls')),
    path('users/', include('apps.users.urls')),
    path('students/', include('apps.students.urls')),
    path('faculty/', include('apps.faculty.urls')),
    path('adminpanel/', include('apps.adminpanel.urls')),
]
