from django.db import models
from apps.normalization.models import NormalizedRecord


class EmissionRecord(models.Model):
    SCOPE_CHOICES = [
        ("scope_1", "Scope 1"),
        ("scope_2", "Scope 2"),
        ("scope_3", "Scope 3"),
    ]

    normalized_record = models.ForeignKey(
        NormalizedRecord,
        on_delete=models.CASCADE,
        related_name="emissions"
    )

    scope = models.CharField(
        max_length=50,
        choices=SCOPE_CHOICES
    )

    emission_factor = models.FloatField()

    emissions_kg_co2e = models.FloatField()

    calculated_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.scope} - {self.emissions_kg_co2e}"