from rest_framework import serializers

from .models import NewsArticle


class NewsArticleSerializer(serializers.ModelSerializer):
    author_name = serializers.SerializerMethodField()
    sport_name = serializers.CharField(
        source='sport.name',
        read_only=True,
    )

    class Meta:
        model = NewsArticle

        fields = [
            'id',
            'author',
            'author_name',
            'sport',
            'sport_name',
            'title',
            'slug',
            'summary',
            'content',
            'featured_image',
            'status',
            'published_at',
            'created_at',
            'updated_at',
        ]

        read_only_fields = [
            'id',
            'author',
            'author_name',
            'published_at',
            'created_at',
            'updated_at',
        ]

    def get_author_name(self, obj):
        return obj.author.get_full_name() or obj.author.username