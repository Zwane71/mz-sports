
from django.contrib import admin

from .models import Video
from cameras.models import FootageUpload


@admin.register(Video)
class VideoAdmin(admin.ModelAdmin):

    list_display = (
        'title',
        'match',
        'video_type',
        'status',
        'uploaded_by',
        'source_footage',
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
        'source_footage',
    )

    readonly_fields = (
        'created_at',
        'updated_at',
        'published_at',
    )

    date_hierarchy = 'created_at'

    def formfield_for_foreignkey(self, db_field, request, **kwargs):
        if db_field.name == 'source_footage':
            kwargs['queryset'] = FootageUpload.objects.filter(
                review_status=FootageUpload.ReviewStatus.APPROVED
            )

        return super().formfield_for_foreignkey(
            db_field,
            request,
            **kwargs,
        )
