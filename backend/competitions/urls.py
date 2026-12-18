from django.urls import path

from .views import (
    CompetitionListCreateView,
    CompetitionDetailView,
)

urlpatterns = [
    path('', CompetitionListCreateView.as_view(), name='competition-list-create'),
    path('<int:pk>/', CompetitionDetailView.as_view(), name='competition-detail'),
]