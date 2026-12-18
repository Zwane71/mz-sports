from django.contrib import admin

from .models import Video


@admin.register(Video)
class VideoAdmin(admin.ModelAdmin):
    list_display = (
        'title',
        'match',
        'video_type',
        'status',
        'uploaded_by',
        'published_at',
    )

    list_filter = (
        'video_type',
        'status',
        'published_at',
    )

    search_fields = (
        'title',
        'description',
        'match__home_team__name',
        'match__away_team__name',
    )

    autocomplete_fields = (
        'match',
        'uploaded_by',
    )

    readonly_fields = (
        'created_at',
        'updated_at',
    )

    date_hierarchy = 'created_at'