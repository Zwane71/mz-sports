from django.conf import settings
from django.db import models
from django.utils import timezone


class Video(models.Model):

    class VideoType(models.TextChoices):
        HIGHLIGHT = 'HIGHLIGHT', 'Highlight'
        FULL_MATCH = 'FULL_MATCH', 'Full Match'
        CLIP = 'CLIP', 'Short Clip'

    class Status(models.TextChoices):
        DRAFT = 'DRAFT', 'Draft'
        PROCESSING = 'PROCESSING', 'Processing'
        PUBLISHED = 'PUBLISHED', 'Published'
        ARCHIVED = 'ARCHIVED', 'Archived'

    match = models.ForeignKey(
        'matches.Match',
        on_delete=models.PROTECT,
        related_name='videos',
    )

    uploaded_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name='uploaded_videos',
    )
    source_footage = models.ForeignKey(
        'cameras.FootageUpload',
        on_delete=models.PROTECT,
        related_name='published_videos',
        null=True,
        blank=True,
    )

    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)

    video_type = models.CharField(
        max_length=20,
        choices=VideoType.choices,
        default=VideoType.HIGHLIGHT,
    )

    video_file = models.FileField(
        upload_to='videos/',
        blank=True,
        null=True,
    )

    thumbnail = models.ImageField(
        upload_to='videos/thumbnails/',
        blank=True,
        null=True,
    )

    external_video_url = models.URLField(blank=True)

    duration = models.PositiveIntegerField(
        null=True,
        blank=True,
        help_text='Video duration in seconds.',
    )

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.DRAFT,
    )

    published_at = models.DateTimeField(
        null=True,
        blank=True,
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)


    class Meta:
        ordering = ['-published_at', '-created_at']

    def save(self, *args, **kwargs):
        if self.status == self.Status.PUBLISHED and not self.published_at:
            from django.utils import timezone
            self.published_at = timezone.now()

        super().save(*args, **kwargs)

    def __str__(self):
        return self.title
