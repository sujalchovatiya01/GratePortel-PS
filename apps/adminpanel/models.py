from django.db import models
from apps.faculty.models import Faculty

class Department(models.Model):
    name = models.CharField(max_length=50)
    head = models.ForeignKey('faculty.Faculty', on_delete=models.CASCADE, related_name='headed_department')

    def __str__(self):
        return self.name


class Notification(models.Model):
    title = models.CharField(max_length=100)
    description = models.TextField()
    date_posted = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
