from rest_framework import generics
from rest_framework.exceptions import PermissionDenied
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.permissions import IsAdminUser, IsAuthenticated

from .models import CameraAssignment, FootageUpload
from .serializers import (
    CameraAssignmentSerializer,
    FootageUploadSerializer,
)


class CameraAssignmentListCreateView(generics.ListCreateAPIView):
    serializer_class = CameraAssignmentSerializer

    def get_queryset(self):
        queryset = CameraAssignment.objects.select_related(
            'match',
            'match__home_team',
            'match__away_team',
            'cameraman',
            'assigned_by',
        )

        if not self.request.user.is_staff:
            queryset = queryset.filter(cameraman=self.request.user)

        match_id = self.request.query_params.get('match')

        if match_id:
            queryset = queryset.filter(match_id=match_id)

        return queryset

    def get_permissions(self):
        if self.request.method == 'POST':
            return [IsAdminUser()]
        return [IsAuthenticated()]

    def perform_create(self, serializer):
        serializer.save(assigned_by=self.request.user)


class CameraAssignmentDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = CameraAssignmentSerializer

    def get_queryset(self):
        queryset = CameraAssignment.objects.select_related(
            'match',
            'match__home_team',
            'match__away_team',
            'cameraman',
            'assigned_by',
        )

        if not self.request.user.is_staff:
            queryset = queryset.filter(cameraman=self.request.user)

        return queryset

    def get_permissions(self):
        if self.request.method in ['PUT', 'PATCH', 'DELETE']:
            return [IsAdminUser()]
        return [IsAuthenticated()]


class FootageUploadListCreateView(generics.ListCreateAPIView):
    serializer_class = FootageUploadSerializer
    parser_classes = [MultiPartParser, FormParser]
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        queryset = FootageUpload.objects.select_related(
            'assignment',
            'assignment__match',
            'uploaded_by',
            'reviewed_by',
        )

        if not self.request.user.is_staff:
            queryset = queryset.filter(uploaded_by=self.request.user)

        assignment_id = self.request.query_params.get('assignment')

        if assignment_id:
            queryset = queryset.filter(assignment_id=assignment_id)

        return queryset

    def perform_create(self, serializer):
        assignment = serializer.validated_data['assignment']
        user = self.request.user

        if not user.is_staff:
            if user.role != 'CAMERAMAN':
                raise PermissionDenied(
                    'Only cameramen can upload match footage.'
                )

            if assignment.cameraman_id != user.id:
                raise PermissionDenied(
                    'You can only upload footage for your own assignments.'
                )

        serializer.save(uploaded_by=user)


class FootageUploadDetailView(generics.RetrieveAPIView):
    serializer_class = FootageUploadSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        queryset = FootageUpload.objects.select_related(
            'assignment',
            'assignment__match',
            'uploaded_by',
            'reviewed_by',
        )

        if not self.request.user.is_staff:
            queryset = queryset.filter(uploaded_by=self.request.user)

        return queryset
