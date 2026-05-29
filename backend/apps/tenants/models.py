from django.db import models


class Tenant(models.Model):
    name = models.CharField(max_length=255)

    industry = models.CharField(max_length=255)

    country = models.CharField(max_length=100)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name