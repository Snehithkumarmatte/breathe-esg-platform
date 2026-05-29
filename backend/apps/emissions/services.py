from apps.normalization.models import NormalizedRecord
from .models import EmissionRecord
from .factors import EMISSION_FACTORS


def calculate_emissions(dataset):

    records = NormalizedRecord.objects.filter(
        dataset=dataset
    )

    for record in records:

        category = record.category

        factor_data = EMISSION_FACTORS.get(category)

        if not factor_data:
            continue

        emission_factor = factor_data["factor"]

        scope = factor_data["scope"]

        emissions = record.quantity * emission_factor

        EmissionRecord.objects.create(
            normalized_record=record,

            scope=scope,

            emission_factor=emission_factor,

            emissions_kg_co2e=emissions
        )