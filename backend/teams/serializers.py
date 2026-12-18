from rest_framework import serializers

from .models import Team


class TeamSerializer(serializers.ModelSerializer):
    sport_name = serializers.CharField(
        source='sport.name',
        read_only=True,
    )

    class Meta:
        model = Team

        fields = [
            'id',
            'sport',
            'sport_name',
            'name',
            'slug',
            'logo',
            'location',
            'description',
            'is_active',
            'created_at',
            'updated_at',
        ]

        read_only_fields = [
            'id',
            'created_at',
            'updated_at',
        ]