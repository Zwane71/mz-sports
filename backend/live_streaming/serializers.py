from rest_framework import serializers

from .models import LiveStream


class LiveStreamSerializer(serializers.ModelSerializer):
    match_details = serializers.StringRelatedField(
        source='match',
        read_only=True,
    )

    created_by_name = serializers.CharField(
        source='created_by.username',
        read_only=True,
    )

    class Meta:
        model = LiveStream
        fields = [
            'id',
            'match',
            'match_details',
            'title',
            'description',
            'status',
            'scheduled_start',
            'started_at',
            'ended_at',
            'playback_url',
            'is_published',
            'created_by',
            'created_by_name',
            'created_at',
            'updated_at',
        ]

        read_only_fields = [
            'id',
            'created_by',
            'started_at',
            'ended_at',
            'created_at',
            'updated_at',
        ]