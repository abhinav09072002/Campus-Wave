from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    ROLE_CHOICES = [
        ('admin', 'Admin'),
        ('faculty', 'Faculty'),
        ('student', 'Student'),
    ]
    role = models.CharField(max_length=10, choices=ROLE_CHOICES, default='student')
    phone = models.CharField(max_length=15, blank=True)
    avatar = models.ImageField(upload_to='avatars/', blank=True, null=True)

    class Meta:
        db_table = 'users'
        indexes = [models.Index(fields=['role', 'username'])]

    def __str__(self):
        return f"{self.get_full_name()} ({self.role})"


class StudentProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='student_profile')
    roll_number = models.CharField(max_length=20, unique=True)
    semester = models.PositiveSmallIntegerField(default=1)
    branch = models.CharField(max_length=100)
    batch_year = models.PositiveIntegerField()
    guardian_name = models.CharField(max_length=150, blank=True)
    guardian_phone = models.CharField(max_length=15, blank=True)

    class Meta:
        db_table = 'student_profiles'
        indexes = [models.Index(fields=['roll_number', 'branch', 'semester'])]

    def __str__(self):
        return f"{self.roll_number} — {self.user.get_full_name()}"


class FacultyProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='faculty_profile')
    employee_id = models.CharField(max_length=20, unique=True)
    department = models.CharField(max_length=100)
    designation = models.CharField(max_length=100)
    joining_date = models.DateField()

    class Meta:
        db_table = 'faculty_profiles'

    def __str__(self):
        return f"{self.employee_id} — {self.user.get_full_name()}"
