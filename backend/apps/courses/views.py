from rest_framework import viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Department, Course, Enrollment
from .serializers import DepartmentSerializer, CourseSerializer, EnrollmentSerializer


class DepartmentViewSet(viewsets.ModelViewSet):
    queryset = Department.objects.all()
    serializer_class = DepartmentSerializer
    permission_classes = [permissions.IsAuthenticated]


class CourseViewSet(viewsets.ModelViewSet):
    queryset = Course.objects.select_related('department', 'faculty').all()
    serializer_class = CourseSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        qs = super().get_queryset()
        semester = self.request.query_params.get('semester')
        dept = self.request.query_params.get('department')
        if semester:
            qs = qs.filter(semester=semester)
        if dept:
            qs = qs.filter(department__code=dept)
        return qs

    @action(detail=True, methods=['get'])
    def students(self, request, pk=None):
        course = self.get_object()
        enrollments = Enrollment.objects.filter(course=course).select_related('student')
        data = [{'id': e.student.id, 'name': e.student.get_full_name(),
                 'roll': getattr(e.student, 'student_profile', None) and
                         e.student.student_profile.roll_number} for e in enrollments]
        return Response(data)


class EnrollmentViewSet(viewsets.ModelViewSet):
    queryset = Enrollment.objects.select_related('student', 'course').all()
    serializer_class = EnrollmentSerializer
    permission_classes = [permissions.IsAuthenticated]
