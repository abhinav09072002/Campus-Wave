from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import DepartmentViewSet, CourseViewSet, EnrollmentViewSet

router = DefaultRouter()
router.register(r'departments', DepartmentViewSet)
router.register(r'enrollments', EnrollmentViewSet)
router.register(r'', CourseViewSet, basename='courses')
urlpatterns = [path('', include(router.urls))]
