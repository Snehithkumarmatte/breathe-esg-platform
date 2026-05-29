from django.db import models
from apps.ingestion.models import UploadedDataset


class NormalizedRecord(models.Model):
    dataset = models.ForeignKey(
        UploadedDataset,
        on_delete=models.CASCADE,
        related_name="normalized_records"
    )

    category = models.CharField(max_length=255)

    activity_type = models.CharField(max_length=255)

    quantity = models.FloatField()

    unit = models.CharField(max_length=50)

    raw_data = models.JSONField()

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.category} - {self.activity_type}"