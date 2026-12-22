
from rest_framework import serializers

from .models import Video
from cameras.models import FootageUpload


class VideoSerializer(serializers.ModelSerializer):

    match_details = serializers.StringRelatedField(
        source='match',
        read_only=True,
    )

    uploaded_by_name = serializers.CharField(
        source='uploaded_by.username',
        read_only=True,
    )

    source_footage_details = serializers.StringRelatedField(
        source='source_footage',
        read_only=True,
    )

    video_url = serializers.SerializerMethodField()
    thumbnail_url = serializers.SerializerMethodField()

    class Meta:
        model = Video

        fields = [
            'id',
            'match',
            'match_details',
            'uploaded_by',
            'uploaded_by_name',
            'source_footage',
            'source_footage_details',
            'title',
            'description',
            'video_type',
            'video_url',
            'thumbnail_url',
            'external_video_url',
            'duration',
            'status',
            'published_at',
            'created_at',
            'updated_at',
        ]

        read_only_fields = [
            'id',
            'uploaded_by',
            'published_at',
            'created_at',
            'updated_at',
        ]

    def validate(self, attrs):
        source_footage = attrs.get('source_footage')

        if source_footage:
            if source_footage.review_status != 'APPROVED':
                raise serializers.ValidationError({
                    'source_footage': (
                        'Only approved footage can be used for publishing.'
                    )
                })

            match = attrs.get(
                'match',
                self.instance.match if self.instance else None,
            )

            if match and source_footage.assignment.match_id != match.id:
                raise serializers.ValidationError({
                    'source_footage': (
                        'The footage must belong to the selected match.'
                    )
                })

        return attrs

    def get_video_url(self, obj):
        request = self.context.get('request')

        if obj.video_file:
            url = obj.video_file.url
            return request.build_absolute_uri(url) if request else url

        if obj.source_footage and obj.source_footage.video_file:
            url = obj.source_footage.video_file.url
            return request.build_absolute_uri(url) if request else url

        return obj.external_video_url or None

    def get_thumbnail_url(self, obj):
        if not obj.thumbnail:
            return None

        request = self.context.get('request')
        url = obj.thumbnail.url

        return request.build_absolute_uri(url) if request else url
