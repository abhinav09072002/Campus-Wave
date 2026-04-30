from django.db import models
from apps.users.models import User
from apps.courses.models import Course


class AttendanceSession(models.Model):
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='sessions')
    date = models.DateField()
    topic = models.CharField(max_length=200, blank=True)
    conducted_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True)

    class Meta:
        db_table = 'attendance_sessions'
        unique_together = ('course', 'date')
        indexes = [models.Index(fields=['course', 'date'])]

    def __str__(self):
        return f"{self.course.code} — {self.date}"


class AttendanceRecord(models.Model):
    STATUS_CHOICES = [('P', 'Present'), ('A', 'Absent'), ('L', 'Late')]
    session = models.ForeignKey(AttendanceSession, on_delete=models.CASCADE, related_name='records')
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name='attendance_records')
    status = models.CharField(max_length=1, choices=STATUS_CHOICES, default='A')

    class Meta:
        db_table = 'attendance_records'
        unique_together = ('session', 'student')
        indexes = [models.Index(fields=['student', 'session'])]

    def __str__(self):
        return f"{self.student.username} — {self.session} — {self.status}"
