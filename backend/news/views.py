from rest_framework import generics
from rest_framework.permissions import IsAdminUser

from .models import NewsArticle
from .serializers import NewsArticleSerializer


class NewsListCreateView(generics.ListCreateAPIView):
    serializer_class = NewsArticleSerializer

    def get_queryset(self):
        queryset = NewsArticle.objects.select_related(
            'author',
            'sport',
        )

        if not self.request.user.is_staff:
            queryset = queryset.filter(
                status=NewsArticle.Status.PUBLISHED
            )

        sport = self.request.query_params.get('sport')

        if sport:
            queryset = queryset.filter(sport__slug=sport)

        return queryset

    def get_permissions(self):
        if self.request.method == 'POST':
            return [IsAdminUser()]

        return []

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)


class NewsDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = NewsArticleSerializer
    lookup_field = 'slug'

    def get_queryset(self):
        queryset = NewsArticle.objects.select_related(
            'author',
            'sport',
        )

        if not self.request.user.is_staff:
            queryset = queryset.filter(
                status=NewsArticle.Status.PUBLISHED
            )

        return queryset

    def get_permissions(self):
        if self.request.method in ['PUT', 'PATCH', 'DELETE']:
            return [IsAdminUser()]

        return []