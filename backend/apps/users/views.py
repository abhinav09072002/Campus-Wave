from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import User, StudentProfile, FacultyProfile
from .serializers import UserSerializer, UserCreateSerializer, StudentProfileSerializer


class IsAdminUser(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == 'admin'


class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.select_related(
        'student_profile', 'faculty_profile'
    ).all()
    serializer_class = UserSerializer

    def get_serializer_class(self):
        if self.action == 'create':
            return UserCreateSerializer
        return UserSerializer

    def get_permissions(self):
        if self.action in ['create', 'destroy']:
            return [IsAdminUser()]
        return [permissions.IsAuthenticated()]

    @action(detail=False, methods=['get'], url_path='me')
    def me(self, request):
        serializer = self.get_serializer(request.user)
        return Response(serializer.data)

    @action(detail=False, methods=['get'], url_path='students')
    def students(self, request):
        qs = self.queryset.filter(role='student')
        branch = request.query_params.get('branch')
        semester = request.query_params.get('semester')
        if branch:
            qs = qs.filter(student_profile__branch=branch)
        if semester:
            qs = qs.filter(student_profile__semester=semester)
        serializer = self.get_serializer(qs, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'], url_path='faculty')
    def faculty(self, request):
        qs = self.queryset.filter(role='faculty')
        serializer = self.get_serializer(qs, many=True)
        return Response(serializer.data)
