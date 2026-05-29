from django.db import models
from apps.tenants.models import Tenant


class UploadedDataset(models.Model):
    STATUS_CHOICES = [
        ("uploaded", "Uploaded"),
        ("processing", "Processing"),
        ("completed", "Completed"),
        ("failed", "Failed"),
    ]

    tenant = models.ForeignKey(
        Tenant,
        on_delete=models.CASCADE,
        related_name="datasets"
    )

    file = models.FileField(upload_to="uploads/")

    original_filename = models.CharField(max_length=500)

    uploaded_at = models.DateTimeField(auto_now_add=True)

    status = models.CharField(
        max_length=50,
        choices=STATUS_CHOICES,
        default="uploaded"
    )

    def __str__(self):
        return self.original_filename