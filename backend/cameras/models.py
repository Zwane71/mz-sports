from django.conf import settings
from django.db import models


class CameraAssignment(models.Model):

    class Status(models.TextChoices):
        ASSIGNED = 'ASSIGNED', 'Assigned'
        IN_PROGRESS = 'IN_PROGRESS', 'In Progress'
        COMPLETED = 'COMPLETED', 'Completed'
        CANCELLED = 'CANCELLED', 'Cancelled'

    class CameraAngle(models.TextChoices):
        MAIN = 'MAIN', 'Main Camera'
        LEFT = 'LEFT', 'Left Angle'
        RIGHT = 'RIGHT', 'Right Angle'
        BEHIND_GOAL = 'BEHIND_GOAL', 'Behind Goal'
        OTHER = 'OTHER', 'Other Angle'

    match = models.ForeignKey(
        'matches.Match',
        on_delete=models.CASCADE,
        related_name='camera_assignments',
    )

    cameraman = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name='camera_assignments',
    )

    camera_angle = models.CharField(
        max_length=20,
        choices=CameraAngle.choices,
        default=CameraAngle.MAIN,
    )

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.ASSIGNED,
    )

    notes = models.TextField(blank=True)

    assigned_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name='created_camera_assignments',
    )

    assigned_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-assigned_at']
        constraints = [
            models.UniqueConstraint(
                fields=['match', 'cameraman', 'camera_angle'],
                name='unique_camera_assignment_per_angle',
            ),
        ]

    def __str__(self):
        return (
            f'{self.cameraman.username} - '
            f'{self.match} - {self.camera_angle}'
        )

class FootageUpload(models.Model):

    class ReviewStatus(models.TextChoices):
        PENDING = 'PENDING', 'Pending Review'
        APPROVED = 'APPROVED', 'Approved'
        REJECTED = 'REJECTED', 'Rejected'

    assignment = models.ForeignKey(
        CameraAssignment,
        on_delete=models.CASCADE,
        related_name='footage_uploads',
    )

    uploaded_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name='footage_uploads',
    )

    title = models.CharField(max_length=200)

    video_file = models.FileField(
        upload_to='camera_footage/',
    )

    duration = models.PositiveIntegerField(
        null=True,
        blank=True,
        help_text='Footage duration in seconds.',
    )

    notes = models.TextField(blank=True)

    review_status = models.CharField(
        max_length=20,
        choices=ReviewStatus.choices,
        default=ReviewStatus.PENDING,
    )

    review_notes = models.TextField(blank=True)

    reviewed_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='reviewed_footage',
    )

    reviewed_at = models.DateTimeField(
        null=True,
        blank=True,
    )

    uploaded_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-uploaded_at']

    def __str__(self):
        return self.title