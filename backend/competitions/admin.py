from django.contrib import admin

from .models import Competition


@admin.register(Competition)
class CompetitionAdmin(admin.ModelAdmin):

    list_display = (
        'name',
        'sport',
        'season',
        'start_date',
        'end_date',
        'is_active',
    )

    list_filter = (
        'sport',
        'season',
        'is_active',
    )

    search_fields = (
        'name',
        'description',
    )

    prepopulated_fields = {
        'slug': ('name',),
    }

    autocomplete_fields = (
        'sport',
    )

    date_hierarchy = 'start_date'