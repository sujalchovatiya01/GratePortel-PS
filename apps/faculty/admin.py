# apps/faculty/admin.py
from django.contrib import admin
from .models import Course, Faculty, CourseAssignment

@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ('name', 'code', 'semester', 'credits')
    search_fields = ('name', 'code')
    list_filter = ('semester',)

@admin.register(Faculty)
class FacultyAdmin(admin.ModelAdmin):
    list_display = ('first_name', 'last_name', 'email', 'employee_id', 'department')
    search_fields = ('first_name', 'last_name', 'email', 'employee_id')
    list_filter = ('department',)

@admin.register(CourseAssignment)
class CourseAssignmentAdmin(admin.ModelAdmin):
    list_display = ('faculty', 'course')
    search_fields = ('faculty__first_name', 'faculty__last_name', 'course__name')
    list_filter = ('course',)
