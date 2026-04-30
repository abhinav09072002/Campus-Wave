from django.db import models
from apps.users.models import User
from apps.courses.models import Course


class ExamType(models.TextChoices):
    INTERNAL1 = 'internal1', 'Internal 1'
    INTERNAL2 = 'internal2', 'Internal 2'
    MIDTERM = 'midterm', 'Mid Term'
    FINAL = 'final', 'Final'
    ASSIGNMENT = 'assignment', 'Assignment'


class Result(models.Model):
    student = models.ForeignKey(User, on_delete=models.CASCADE,
                                 related_name='results',
                                 limit_choices_to={'role': 'student'})
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='results')
    exam_type = models.CharField(max_length=20, choices=ExamType.choices)
    marks_obtained = models.DecimalField(max_digits=5, decimal_places=2)
    max_marks = models.DecimalField(max_digits=5, decimal_places=2)
    grade = models.CharField(max_length=3, blank=True)
    remarks = models.CharField(max_length=200, blank=True)
    recorded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'results'
        unique_together = ('student', 'course', 'exam_type')
        indexes = [models.Index(fields=['student', 'course'])]

    @property
    def percentage(self):
        return round(float(self.marks_obtained) / float(self.max_marks) * 100, 1)

    def save(self, *args, **kwargs):
        p = self.percentage
        if p >= 90: self.grade = 'O'
        elif p >= 80: self.grade = 'A+'
        elif p >= 70: self.grade = 'A'
        elif p >= 60: self.grade = 'B+'
        elif p >= 50: self.grade = 'B'
        elif p >= 40: self.grade = 'C'
        else: self.grade = 'F'
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.student.username} — {self.course.code} — {self.exam_type}"
