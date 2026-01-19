from django.shortcuts import render
from django.views.decorators.csrf import csrf_exempt
from rest_framework.parsers import JSONParser
from django.http.response import JsonResponse

from employees.models import Departments, Employees
from employees.serializers import DepartmentSerializer, EmployeeSerializer

from django.core.files.storage import default_storage
# Create your views here.

@csrf_exempt
def departmentApi(request,id=0):
    if request.method=='GET':
        departments = Departments.objects.all()
        departments_serializer = DepartmentSerializer(departments,many=True)
        return JsonResponse(departments_serializer.data,safe=False)
    
    elif request.method=='POST':
        department_data = JSONParser().parse(request)
        departments_serializer = DepartmentSerializer(data=department_data)
        if departments_serializer.is_valid():
            departments_serializer.save()
            return JsonResponse("Department Added Successfully",safe=False)
        return JsonResponse("Failed to Add Department",safe=False)
    
    elif request.method=='PUT':
        department_data = JSONParser().parse(request)
        department = Departments.objects.get(department_id=department_data['department_id'])
        departments_serializer = DepartmentSerializer(department, data=department_data)
        if departments_serializer.is_valid():
            departments_serializer.save()
            return JsonResponse("Department Updated Successfully", safe=False)
        return JsonResponse("Failed to Update Department", safe=False)
    
    elif request.method=='DELETE':
        department = Departments.objects.get(department_id=id)
        department.delete()
        return JsonResponse("Department Deleted Successfully", safe=False)
    

@csrf_exempt
def employeeApi(request,id=0):
    if request.method=='GET':
        employees = Employees.objects.all()
        employees_serializer = EmployeeSerializer(employees,many=True)
        return JsonResponse(employees_serializer.data,safe=False)
    
    elif request.method=='POST':
        employee_data = JSONParser().parse(request)
        employees_serializer = EmployeeSerializer(data=employee_data)
        if employees_serializer.is_valid():
            employees_serializer.save()
            return JsonResponse("Employee Added Successfully",safe=False)
        return JsonResponse("Failed to Add Employee",safe=False)
    
    elif request.method=='PUT':
        employee_data = JSONParser().parse(request)
        employee = Employees.objects.get(employee_id=employee_data['employee_id'])
        employees_serializer = EmployeeSerializer(employee, data=employee_data)
        if employees_serializer.is_valid():
            employees_serializer.save()
            return JsonResponse("Employee Updated Successfully", safe=False)
        return JsonResponse("Failed to Update Employee", safe=False)
    
    elif request.method=='DELETE':
        employee = Employees.objects.get(employee_id=id)
        employee.delete()
        return JsonResponse("Employee Deleted Successfully", safe=False)
    
@csrf_exempt
def SaveFile(request):
    file = request.FILES['file']
    file_name = default_storage.save(file.name,file)
    return JsonResponse(file_name,safe=False)