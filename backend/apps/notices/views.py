from rest_framework import serializers, viewsets, permissions
from .models import Notice


class NoticeSerializer(serializers.ModelSerializer):
    posted_by_name = serializers.SerializerMethodField()

    class Meta:
        model = Notice
        fields = '__all__'

    def get_posted_by_name(self, obj):
        return obj.posted_by.get_full_name() if obj.posted_by else 'System'


class NoticeViewSet(viewsets.ModelViewSet):
    queryset = Notice.objects.select_related('posted_by').all()
    serializer_class = NoticeSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        qs = super().get_queryset()
        category = self.request.query_params.get('category')
        if category:
            qs = qs.filter(category=category)
        return qs

    def perform_create(self, serializer):
        serializer.save(posted_by=self.request.user)
