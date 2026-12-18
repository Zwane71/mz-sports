from django.contrib import admin

from .models import NewsArticle


@admin.register(NewsArticle)
class NewsArticleAdmin(admin.ModelAdmin):

    list_display = (
        'title',
        'author',
        'sport',
        'status',
        'published_at',
        'created_at',
    )

    list_filter = (
        'status',
        'sport',
        'published_at',
    )

    search_fields = (
        'title',
        'summary',
        'content',
    )

    prepopulated_fields = {
        'slug': ('title',),
    }

    autocomplete_fields = (
        'author',
        'sport',
    )

    readonly_fields = (
        'published_at',
        'created_at',
        'updated_at',
    )

    date_hierarchy = 'published_at'