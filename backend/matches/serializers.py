from rest_framework import serializers

from .models import Match


class MatchSerializer(serializers.ModelSerializer):
    sport_name = serializers.CharField(
        source='sport.name',
        read_only=True,
    )

    competition_name = serializers.CharField(
        source='competition.name',
        read_only=True,
    )

    home_team_name = serializers.CharField(
        source='home_team.name',
        read_only=True,
    )

    away_team_name = serializers.CharField(
        source='away_team.name',
        read_only=True,
    )

    class Meta:
        model = Match

        fields = [
            'id',
            'sport',
            'sport_name',
            'competition',
            'competition_name',
            'home_team',
            'home_team_name',
            'away_team',
            'away_team_name',
            'venue',
            'start_time',
            'status',
            'home_score',
            'away_score',
            'is_featured',
            'created_at',
            'updated_at',
        ]

        read_only_fields = [
            'id',
            'created_at',
            'updated_at',
        ]

    def validate(self, attrs):
        instance = self.instance

        sport = attrs.get(
            'sport',
            instance.sport if instance else None,
        )

        home_team = attrs.get(
            'home_team',
            instance.home_team if instance else None,
        )

        away_team = attrs.get(
            'away_team',
            instance.away_team if instance else None,
        )

        competition = attrs.get(
            'competition',
            instance.competition if instance else None,
        )

        if home_team and away_team:
            if home_team.pk == away_team.pk:
                raise serializers.ValidationError(
                    'A team cannot play against itself.'
                )

        if sport and home_team and home_team.sport_id != sport.pk:
            raise serializers.ValidationError(
                {'home_team': 'Home team must belong to the selected sport.'}
            )

        if sport and away_team and away_team.sport_id != sport.pk:
            raise serializers.ValidationError(
                {'away_team': 'Away team must belong to the selected sport.'}
            )

        if sport and competition and competition.sport_id != sport.pk:
            raise serializers.ValidationError(
                {'competition': 'Competition must belong to the selected sport.'}
            )

        status = attrs.get(
            'status',
            instance.status if instance else Match.Status.UPCOMING,
        )

        home_score = attrs.get(
            'home_score',
            instance.home_score if instance else None,
        )

        away_score = attrs.get(
            'away_score',
            instance.away_score if instance else None,
        )

        if status == Match.Status.COMPLETED:
            if home_score is None or away_score is None:
                raise serializers.ValidationError(
                    'Completed matches must have both scores.'
                )

        return attrs