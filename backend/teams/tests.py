from rest_framework import generics
from rest_framework.permissions import IsAdminUser

from .models import Team
from .serializers import TeamSerializer


class TeamListCreateView(generics.ListCreateAPIView):
    serializer_class = TeamSerializer

    def get_queryset(self):
        queryset = Team.objects.select_related('sport')

        sport_slug = self.request.query_params.get('sport')

        if not self.request.user.is_staff:
            queryset = queryset.filter(is_active=True)

        if sport_slug:
            queryset = queryset.filter(sport__slug=sport_slug)

        return queryset

    def get_permissions(self):
        if self.request.method == 'POST':
            return [IsAdminUser()]

        return []


class TeamDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Team.objects.select_related('sport')
    serializer_class = TeamSerializer

    def get_permissions(self):
        if self.request.method in ['PUT', 'PATCH', 'DELETE']:
            return [IsAdminUser()]

        return []
        