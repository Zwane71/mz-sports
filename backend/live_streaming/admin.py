from django.contrib import admin

from .models import LiveStream


@admin.register(LiveStream)
class LiveStreamAdmin(admin.ModelAdmin):

    list_display = (
        'title',
        'match',
        'status',
        'scheduled_start',
        'is_published',
        'created_by',
    )

    list_filter = (
        'status',
        'is_published',
        'scheduled_start',
    )

    search_fields = (
        'title',
        'description',
        'match__home_team__name',
        'match__away_team__name',
    )

    autocomplete_fields = (
        'match',
        'created_by',
    )

    readonly_fields = (
        'created_at',
        'updated_at',
    )

    date_hierarchy = 'scheduled_start'