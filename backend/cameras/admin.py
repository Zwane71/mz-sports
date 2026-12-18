from django.contrib import admin

from .models import CameraAssignment, FootageUpload



@admin.register(CameraAssignment)
class CameraAssignmentAdmin(admin.ModelAdmin):

    list_display = (
        'match',
        'cameraman',
        'camera_angle',
        'status',
        'assigned_by',
        'assigned_at',
    )

    list_filter = (
        'status',
        'camera_angle',
        'assigned_at',
    )

    search_fields = (
        'cameraman__username',
        'match__home_team__name',
        'match__away_team__name',
    )

    autocomplete_fields = (
        'match',
        'cameraman',
        'assigned_by',
    )

    readonly_fields = (
        'assigned_at',
        'updated_at',
    )


@admin.register(FootageUpload)
class FootageUploadAdmin(admin.ModelAdmin):

    list_display = (
        'title',
        'assignment',
        'uploaded_by',
        'review_status',
        'reviewed_by',
        'uploaded_at',
    )

    list_filter = (
        'review_status',
        'uploaded_at',
    )

    search_fields = (
        'title',
        'uploaded_by__username',
        'assignment__match__home_team__name',
        'assignment__match__away_team__name',
    )

    autocomplete_fields = (
        'assignment',
        'uploaded_by',
        'reviewed_by',
    )

    readonly_fields = (
        'uploaded_at',
        'updated_at',
    )