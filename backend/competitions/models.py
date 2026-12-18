from django.db import models


class Competition(models.Model):

    sport = models.ForeignKey(
        'sports.Sport',
        on_delete=models.PROTECT,
        related_name='competitions',
    )

    name = models.CharField(max_length=150)

    slug = models.SlugField(max_length=170)

    season = models.CharField(
        max_length=50,
        blank=True,
    )

    logo = models.ImageField(
        upload_to='competitions/logos/',
        blank=True,
        null=True,
    )

    description = models.TextField(blank=True)

    start_date = models.DateField(
        null=True,
        blank=True,
    )

    end_date = models.DateField(
        null=True,
        blank=True,
    )

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-start_date', 'name']

        constraints = [
            models.UniqueConstraint(
                fields=['sport', 'slug', 'season'],
                name='unique_competition_per_sport_season',
            ),
        ]

    def __str__(self):
        return f'{self.name} ({self.season})' if self.season else self.name