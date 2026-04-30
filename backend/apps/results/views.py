from rest_framework import serializers, viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Avg
from .models import Result


class ResultSerializer(serializers.ModelSerializer):
    percentage = serializers.ReadOnlyField()
    course_name = serializers.CharField(source='course.name', read_only=True)
    student_name = serializers.SerializerMethodField()

    class Meta:
        model = Result
        fields = '__all__'

    def get_student_name(self, obj):
        return obj.student.get_full_name()


class ResultViewSet(viewsets.ModelViewSet):
    queryset = Result.objects.select_related('student', 'course').all()
    serializer_class = ResultSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        qs = super().get_queryset()
        student = self.request.query_params.get('student')
        course = self.request.query_params.get('course')
        exam_type = self.request.query_params.get('exam_type')
        if student:
            qs = qs.filter(student_id=student)
        if course:
            qs = qs.filter(course_id=course)
        if exam_type:
            qs = qs.filter(exam_type=exam_type)
        return qs

    @action(detail=False, methods=['get'], url_path='topper')
    def topper(self, request):
        course_id = request.query_params.get('course')
        exam_type = request.query_params.get('exam_type', 'final')
        qs = self.get_queryset().filter(exam_type=exam_type)
        if course_id:
            qs = qs.filter(course_id=course_id)
        top = qs.order_by('-marks_obtained').first()
        if not top:
            return Response({'detail': 'No results found'}, status=404)
        return Response(self.get_serializer(top).data)
