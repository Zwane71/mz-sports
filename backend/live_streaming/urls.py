from django.urls import path

from .views import (
    LiveStreamListCreateView,
    LiveStreamDetailView,
)

urlpatterns = [
    path(
        '',
        LiveStreamListCreateView.as_view(),
        name='live-stream-list-create',
    ),
    path(
        '<int:pk>/',
        LiveStreamDetailView.as_view(),
        name='live-stream-detail',
    ),
]