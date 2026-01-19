from django.db import models

# Create your models here.
class Departments(models.Model):
    department_id = models.AutoField(primary_key=True)
    department_name = models.CharField(max_length=255)

class Employees(models.Model):
    employee_id = models.AutoField(primary_key=True)
    employee_name = models.CharField(max_length=255)
    department = models.CharField(max_length=255)
    date_of_joining = models.DateField()
    photo_file_name = models.CharField(max_length=255)