
from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):

    class Role(models.TextChoices):
        FAN = 'FAN', 'Fan'
        CAMERAMAN = 'CAMERAMAN', 'Cameraman'
        ADMIN = 'ADMIN', 'Admin'

    email = models.EmailField(unique=True)

    role = models.CharField(
        max_length=20,
        choices=Role.choices,
        default=Role.FAN,
    )

    def __str__(self):
        return f'{self.username} ({self.role})'
