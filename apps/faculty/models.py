from django.db import models

class Course(models.Model):
    name = models.CharField(max_length=100)
    code = models.CharField(max_length=10, unique=True)
    semester = models.IntegerField()
    credits = models.IntegerField()

    def __str__(self):
        return f"{self.name} ({self.code})"


class Faculty(models.Model):
    first_name = models.CharField(max_length=50)
    last_name = models.CharField(max_length=50)
    email = models.EmailField(unique=True)
    employee_id = models.CharField(max_length=20, unique=True)
    department = models.ForeignKey('adminpanel.Department', on_delete=models.CASCADE, related_name='faculty_members')
    profile_picture = models.ImageField(upload_to='faculty/', null=True, blank=True)

    def __str__(self):
        return f"{self.first_name} {self.last_name}"


class CourseAssignment(models.Model):
    faculty = models.ForeignKey(Faculty, on_delete=models.CASCADE)
    course = models.ForeignKey(Course, on_delete=models.CASCADE)

    def __str__(self):
        return f"{self.faculty} -> {self.course}"
