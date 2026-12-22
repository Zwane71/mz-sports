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
    def save_model(self, request, obj, form, change):
        from django.utils import timezone

        if change:
            previous = FootageUpload.objects.get(pk=obj.pk)

            if previous.review_status != obj.review_status:

                if obj.review_status in ['APPROVED', 'REJECTED']:
                    obj.reviewed_by = request.user
                    obj.reviewed_at = timezone.now()

                else:
                    obj.reviewed_by = None
                    obj.reviewed_at = None

        elif obj.review_status in ['APPROVED', 'REJECTED']:
            obj.reviewed_by = request.user
            obj.reviewed_at = timezone.now()

        super().save_model(request, obj, form, change)