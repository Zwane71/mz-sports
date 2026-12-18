from django.contrib import admin

from .models import Match


@admin.register(Match)
class MatchAdmin(admin.ModelAdmin):

    list_display = (
        'home_team',
        'away_team',
        'sport',
        'competition',
        'start_time',
        'status',
        'is_featured',
    )

    list_filter = (
        'sport',
        'competition',
        'status',
        'is_featured',
    )

    search_fields = (
        'home_team__name',
        'away_team__name',
        'venue',
    )

    autocomplete_fields = (
        'sport',
        'competition',
        'home_team',
        'away_team',
    )

    date_hierarchy = 'start_time'