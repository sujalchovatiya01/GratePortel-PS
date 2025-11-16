# apps/adminpanel/admin.py
from django.contrib import admin
from .models import Department, Notification

@admin.register(Department)
class DepartmentAdmin(admin.ModelAdmin):
    list_display = ('name', 'head')
    search_fields = ('name', 'head__first_name', 'head__last_name')
    list_filter = ('head',)

@admin.register(Notification)
class NotificationAdmin(admin.ModelAdmin):
    list_display = ('title', 'date_posted')
    search_fields = ('title', 'description')
    list_filter = ('date_posted',)
