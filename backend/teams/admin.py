from django.contrib import admin

# Register your models here.
from django.contrib import admin

from .models import Team


@admin.register(Team)
class TeamAdmin(admin.ModelAdmin):

    list_display = (
        'name',
        'sport',
        'location',
        'is_active',
        'created_at',
    )

    list_filter = (
        'sport',
        'is_active',
    )

    search_fields = (
        'name',
        'location',
    )

    prepopulated_fields = {
        'slug': ('name',),
    }

    autocomplete_fields = (
        'sport',
    )