from rest_framework import generics
from rest_framework.permissions import IsAdminUser

from .models import LiveStream
from .serializers import LiveStreamSerializer


class LiveStreamListCreateView(generics.ListCreateAPIView):
    serializer_class = LiveStreamSerializer

    def get_queryset(self):
        queryset = LiveStream.objects.select_related(
            'match',
            'match__home_team',
            'match__away_team',
            'created_by',
        )

        if not self.request.user.is_staff:
            queryset = queryset.filter(
                is_published=True,
            )

        status_filter = self.request.query_params.get('status')

        if status_filter:
            queryset = queryset.filter(status=status_filter)

        return queryset

    def get_permissions(self):
        if self.request.method == 'POST':
            return [IsAdminUser()]

        return [] 

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)


class LiveStreamDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = LiveStreamSerializer

    def get_queryset(self):
        queryset = LiveStream.objects.select_related(
            'match',
            'match__home_team',
            'match__away_team',
            'created_by',
        )

        if not self.request.user.is_staff:
            queryset = queryset.filter(
                is_published=True,
            )

        return queryset

    def get_permissions(self):
        if self.request.method in ['PUT', 'PATCH', 'DELETE']:
            return [IsAdminUser()]

        return []