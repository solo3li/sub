import uuid
from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    subdomain = models.CharField(max_length=63, unique=True)

    def __str__(self):
        return f"{self.username} ({self.subdomain})"
