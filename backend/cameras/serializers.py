from rest_framework import serializers

from accounts.models import User
from .models import CameraAssignment, FootageUpload

class CameraAssignmentSerializer(serializers.ModelSerializer):
    match_details = serializers.StringRelatedField(
        source='match',
        read_only=True,
    )

    cameraman_name = serializers.CharField(
        source='cameraman.username',
        read_only=True,
    )

    assigned_by_name = serializers.CharField(
        source='assigned_by.username',
        read_only=True,
    )

    class Meta:
        model = CameraAssignment
        fields = [
            'id',
            'match',
            'match_details',
            'cameraman',
            'cameraman_name',
            'camera_angle',
            'status',
            'notes',
            'assigned_by',
            'assigned_by_name',
            'assigned_at',
            'updated_at',
        ]

        read_only_fields = [
            'id',
            'assigned_by',
            'assigned_at',
            'updated_at',
        ]

    def validate_cameraman(self, value):
        if value.role != User.Role.CAMERAMAN:
            raise serializers.ValidationError(
                'Only registered cameramen can receive assignments.'
            )

        return value




class FootageUploadSerializer(serializers.ModelSerializer):
    match_details = serializers.CharField(
        source='assignment.match',
        read_only=True,
    )

    cameraman_name = serializers.CharField(
        source='uploaded_by.username',
        read_only=True,
    )

    camera_angle = serializers.CharField(
        source='assignment.camera_angle',
        read_only=True,
    )

    class Meta:
        model = FootageUpload
        fields = [
            'id',
            'assignment',
            'match_details',
            'uploaded_by',
            'cameraman_name',
            'camera_angle',
            'title',
            'video_file',
            'duration',
            'notes',
            'review_status',
            'review_notes',
            'reviewed_by',
            'reviewed_at',
            'uploaded_at',
            'updated_at',
        ]

        read_only_fields = [
            'id',
            'uploaded_by',
            'review_status',
            'review_notes',
            'reviewed_by',
            'reviewed_at',
            'uploaded_at',
            'updated_at',
        ]

    def validate_assignment(self, value):
        request = self.context.get('request')

        if request and not request.user.is_staff:
            if value.cameraman_id != request.user.id:
                raise serializers.ValidationError(
                    'You can only upload footage for your own assignments.'
                )

        return value