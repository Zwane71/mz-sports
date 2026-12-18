from django.urls import path

from .views import (
    CameraAssignmentListCreateView,
    CameraAssignmentDetailView,
    FootageUploadListCreateView,
    FootageUploadDetailView,
)

urlpatterns = [
    path(
        'assignments/',
        CameraAssignmentListCreateView.as_view(),
        name='camera-assignment-list-create',
    ),
    path(
        'assignments/<int:pk>/',
        CameraAssignmentDetailView.as_view(),
        name='camera-assignment-detail',
    ),
    path(
        'footage/',
        FootageUploadListCreateView.as_view(),
        name='footage-upload-list-create',
    ),
    path(
        'footage/<int:pk>/',
        FootageUploadDetailView.as_view(),
        name='footage-upload-detail',
    ),
]