from django.db import models
from django.core.exceptions import ValidationError
from django.utils import timezone


class Match(models.Model):

    class Status(models.TextChoices):
        UPCOMING = 'UPCOMING', 'Upcoming'
        LIVE = 'LIVE', 'Live'
        COMPLETED = 'COMPLETED', 'Completed'
        POSTPONED = 'POSTPONED', 'Postponed'
        CANCELLED = 'CANCELLED', 'Cancelled'

    sport = models.ForeignKey(
        'sports.Sport',
        on_delete=models.PROTECT,
        related_name='matches',
    )

    competition = models.ForeignKey(
        'competitions.Competition',
        on_delete=models.PROTECT,
        related_name='matches',
        null=True,
        blank=True,
    )

    home_team = models.ForeignKey(
        'teams.Team',
        on_delete=models.PROTECT,
        related_name='home_matches',
    )

    away_team = models.ForeignKey(
        'teams.Team',
        on_delete=models.PROTECT,
        related_name='away_matches',
    )

    venue = models.CharField(
        max_length=200,
        blank=True,
    )

    start_time = models.DateTimeField()

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.UPCOMING,
    )

    home_score = models.PositiveSmallIntegerField(
        null=True,
        blank=True,
    )

    away_score = models.PositiveSmallIntegerField(
        null=True,
        blank=True,
    )

    is_featured = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['start_time']

    def clean(self):
        errors = {}

        if self.home_team_id and self.away_team_id:
            if self.home_team_id == self.away_team_id:
                errors['away_team'] = 'A team cannot play against itself.'

            if self.home_team.sport_id != self.sport_id:
                errors['home_team'] = 'Home team must belong to the selected sport.'

            if self.away_team.sport_id != self.sport_id:
                errors['away_team'] = 'Away team must belong to the selected sport.'

        if self.competition_id and self.competition.sport_id != self.sport_id:
            errors['competition'] = 'Competition must belong to the selected sport.'

        if self.status == self.Status.COMPLETED:
            if self.home_score is None or self.away_score is None:
                errors['status'] = 'Completed matches must have both scores.'

        if errors:
            raise ValidationError(errors)

    def __str__(self):
        return f'{self.home_team} vs {self.away_team}'