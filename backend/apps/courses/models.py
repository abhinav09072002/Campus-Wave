from django.db import models
from apps.users.models import User


class Department(models.Model):
    name = models.CharField(max_length=100, unique=True)
    code = models.CharField(max_length=10, unique=True)

    def __str__(self):
        return self.code


class Course(models.Model):
    code = models.CharField(max_length=20, unique=True)
    name = models.CharField(max_length=200)
    department = models.ForeignKey(Department, on_delete=models.CASCADE, related_name='courses')
    semester = models.PositiveSmallIntegerField()
    credits = models.PositiveSmallIntegerField(default=3)
    faculty = models.ForeignKey(User, on_delete=models.SET_NULL, null=True,
                                 related_name='taught_courses',
                                 limit_choices_to={'role': 'faculty'})

    class Meta:
        db_table = 'courses'
        indexes = [models.Index(fields=['department', 'semester'])]

    def __str__(self):
        return f"{self.code} — {self.name}"


class Enrollment(models.Model):
    student = models.ForeignKey(User, on_delete=models.CASCADE,
                                 related_name='enrollments',
                                 limit_choices_to={'role': 'student'})
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='enrollments')
    enrolled_on = models.DateField(auto_now_add=True)

    class Meta:
        db_table = 'enrollments'
        unique_together = ('student', 'course')

    def __str__(self):
        return f"{self.student.username} → {self.course.code}"
