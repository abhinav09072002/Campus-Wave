from rest_framework import serializers, viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Count, Q
from .models import AttendanceSession, AttendanceRecord


class AttendanceRecordSerializer(serializers.ModelSerializer):
    class Meta:
        model = AttendanceRecord
        fields = '__all__'


class AttendanceSessionSerializer(serializers.ModelSerializer):
    records = AttendanceRecordSerializer(many=True, read_only=True)

    class Meta:
        model = AttendanceSession
        fields = '__all__'


class AttendanceSessionViewSet(viewsets.ModelViewSet):
    queryset = AttendanceSession.objects.select_related('course', 'conducted_by').all()
    serializer_class = AttendanceSessionSerializer
    permission_classes = [permissions.IsAuthenticated]

    @action(detail=False, methods=['get'], url_path='summary')
    def summary(self, request):
        student_id = request.query_params.get('student')
        course_id = request.query_params.get('course')
        if not student_id:
            return Response({'error': 'student param required'}, status=400)
        qs = AttendanceRecord.objects.filter(student_id=student_id)
        if course_id:
            qs = qs.filter(session__course_id=course_id)
        total = qs.count()
        present = qs.filter(status='P').count()
        percentage = round((present / total) * 100, 1) if total else 0
        return Response({'total': total, 'present': present,
                         'absent': total - present, 'percentage': percentage})


class AttendanceRecordViewSet(viewsets.ModelViewSet):
    queryset = AttendanceRecord.objects.all()
    serializer_class = AttendanceRecordSerializer
    permission_classes = [permissions.IsAuthenticated]
