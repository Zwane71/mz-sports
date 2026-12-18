from rest_framework import generics
from rest_framework.permissions import IsAdminUser

from .models import Sport
from .serializers import SportSerializer


class SportListCreateView(generics.ListCreateAPIView):
    serializer_class = SportSerializer

    def get_queryset(self):
        if self.request.user.is_staff:
            return Sport.objects.all()

        return Sport.objects.filter(is_active=True)

    def get_permissions(self):
        if self.request.method == 'POST':
            return [IsAdminUser()]

        return []


class SportDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Sport.objects.all()
    serializer_class = SportSerializer

    def get_permissions(self):
        if self.request.method in ['PUT', 'PATCH', 'DELETE']:
            return [IsAdminUser()]

        return []