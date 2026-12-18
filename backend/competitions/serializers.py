from rest_framework import serializers

from .models import Competition


class CompetitionSerializer(serializers.ModelSerializer):
    sport_name = serializers.CharField(
        source='sport.name',
        read_only=True,
    )

    class Meta:
        model = Competition

        fields = [
            'id',
            'sport',
            'sport_name',
            'name',
            'slug',
            'season',
            'logo',
            'description',
            'start_date',
            'end_date',
            'is_active',
            'created_at',
            'updated_at',
        ]

        read_only_fields = [
            'id',
            'created_at',
            'updated_at',
        ]