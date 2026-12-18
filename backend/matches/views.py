from rest_framework import generics
from rest_framework.permissions import IsAdminUser

from .models import Match
from .serializers import MatchSerializer


class MatchListCreateView(generics.ListCreateAPIView):
    serializer_class = MatchSerializer

    def get_queryset(self):
        queryset = Match.objects.select_related(
            'sport',
            'competition',
            'home_team',
            'away_team',
        )

        sport = self.request.query_params.get('sport')
        status = self.request.query_params.get('status')
        competition = self.request.query_params.get('competition')
        featured = self.request.query_params.get('featured')

        if sport:
            queryset = queryset.filter(sport__slug=sport)

        if status:
            queryset = queryset.filter(status=status.upper())

        if competition:
            queryset = queryset.filter(competition_id=competition)

        if featured == 'true':
            queryset = queryset.filter(is_featured=True)

        return queryset

    def get_permissions(self):
        if self.request.method == 'POST':
            return [IsAdminUser()]

        return []


class MatchDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Match.objects.select_related(
        'sport',
        'competition',
        'home_team',
        'away_team',
    )

    serializer_class = MatchSerializer

    def get_permissions(self):
        if self.request.method in ['PUT', 'PATCH', 'DELETE']:
            return [IsAdminUser()]

        return []