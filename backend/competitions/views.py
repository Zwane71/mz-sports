from rest_framework import generics
from rest_framework.permissions import IsAdminUser

from .models import Competition
from .serializers import CompetitionSerializer


class CompetitionListCreateView(generics.ListCreateAPIView):
    serializer_class = CompetitionSerializer

    def get_queryset(self):
        queryset = Competition.objects.select_related('sport')

        sport_slug = self.request.query_params.get('sport')
        season = self.request.query_params.get('season')

        if not self.request.user.is_staff:
            queryset = queryset.filter(is_active=True)

        if sport_slug:
            queryset = queryset.filter(sport__slug=sport_slug)

        if season:
            queryset = queryset.filter(season=season)

        return queryset

    def get_permissions(self):
        if self.request.method == 'POST':
            return [IsAdminUser()]

        return []


class CompetitionDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Competition.objects.select_related('sport')
    serializer_class = CompetitionSerializer

    def get_permissions(self):
        if self.request.method in ['PUT', 'PATCH', 'DELETE']:
            return [IsAdminUser()]

        return []