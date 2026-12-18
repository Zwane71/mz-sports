from rest_framework import generics
from rest_framework.permissions import IsAdminUser

from .models import Video
from .serializers import VideoSerializer


class VideoListCreateView(generics.ListCreateAPIView):
    serializer_class = VideoSerializer

    def get_queryset(self):
        queryset = Video.objects.select_related(
            'match',
            'match__home_team',
            'match__away_team',
            'uploaded_by',
        )

        if not self.request.user.is_staff:
            queryset = queryset.filter(
                status=Video.Status.PUBLISHED,
            )

        match_id = self.request.query_params.get('match')
        video_type = self.request.query_params.get('type')

        if match_id:
            queryset = queryset.filter(match_id=match_id)

        if video_type:
            queryset = queryset.filter(video_type=video_type)

        return queryset

    def get_permissions(self):
        if self.request.method == 'POST':
            return [IsAdminUser()]

        return []

    def perform_create(self, serializer):
        serializer.save(uploaded_by=self.request.user)


class VideoDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = VideoSerializer

    def get_queryset(self):
        queryset = Video.objects.select_related(
            'match',
            'match__home_team',
            'match__away_team',
            'uploaded_by',
        )

        if not self.request.user.is_staff:
            queryset = queryset.filter(
                status=Video.Status.PUBLISHED,
            )

        return queryset

    def get_permissions(self):
        if self.request.method in ['PUT', 'PATCH', 'DELETE']:
            return [IsAdminUser()]

        return []