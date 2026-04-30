from django.db import models
from apps.users.models import User


class Notice(models.Model):
    CATEGORY_CHOICES = [
        ('general', 'General'),
        ('exam', 'Exam'),
        ('event', 'Event'),
        ('holiday', 'Holiday'),
        ('urgent', 'Urgent'),
    ]
    title = models.CharField(max_length=255)
    body = models.TextField()
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='general')
    posted_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True)
    target_roles = models.CharField(max_length=50, default='all',
                                     help_text='Comma-separated roles or "all"')
    is_pinned = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'notices'
        ordering = ['-is_pinned', '-created_at']
        indexes = [models.Index(fields=['category', 'created_at'])]

    def __str__(self):
        return self.title
