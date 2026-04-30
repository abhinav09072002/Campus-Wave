from rest_framework import serializers
from .models import Department, Course, Enrollment


class DepartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Department
        fields = '__all__'


class CourseSerializer(serializers.ModelSerializer):
    department_name = serializers.CharField(source='department.name', read_only=True)
    faculty_name = serializers.SerializerMethodField()

    class Meta:
        model = Course
        fields = '__all__'

    def get_faculty_name(self, obj):
        return obj.faculty.get_full_name() if obj.faculty else None


class EnrollmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Enrollment
        fields = '__all__'
