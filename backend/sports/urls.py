from django.urls import path

from .views import (
    SportListCreateView,
    SportDetailView,
)

urlpatterns = [
    path('', SportListCreateView.as_view(), name='sport-list-create'),
    path('<int:pk>/', SportDetailView.as_view(), name='sport-detail'),
]