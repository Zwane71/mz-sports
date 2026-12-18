from django.urls import path

from .views import (
    NewsListCreateView,
    NewsDetailView,
)

urlpatterns = [
    path('', NewsListCreateView.as_view(), name='news-list-create'),
    path('<slug:slug>/', NewsDetailView.as_view(), name='news-detail'),
]