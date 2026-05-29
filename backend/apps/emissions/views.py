from django.db.models import Sum

from rest_framework.views import APIView
from rest_framework.response import Response

from .models import EmissionRecord

from apps.tenants.models import Tenant
from apps.ingestion.models import UploadedDataset


class ESGSummaryAPIView(APIView):

    def get(self, request):

        total_companies = Tenant.objects.count()

        total_datasets = UploadedDataset.objects.count()

        total_emissions = (
            EmissionRecord.objects.aggregate(
                total=Sum("emissions_kg_co2e")
            )["total"] or 0
        )

        scope_1 = (
            EmissionRecord.objects.filter(
                scope="scope_1"
            ).aggregate(
                total=Sum("emissions_kg_co2e")
            )["total"] or 0
        )

        scope_2 = (
            EmissionRecord.objects.filter(
                scope="scope_2"
            ).aggregate(
                total=Sum("emissions_kg_co2e")
            )["total"] or 0
        )

        scope_3 = (
            EmissionRecord.objects.filter(
                scope="scope_3"
            ).aggregate(
                total=Sum("emissions_kg_co2e")
            )["total"] or 0
        )

        return Response({

            "total_companies": total_companies,

            "total_datasets": total_datasets,

            "total_emissions_kg_co2e": total_emissions,

            "scope_1_emissions": scope_1,

            "scope_2_emissions": scope_2,

            "scope_3_emissions": scope_3,
        })
class EmissionsByCategoryAPIView(APIView):

    def get(self, request):

        data = (
            EmissionRecord.objects
            .values(
                "normalized_record__category"
            )
            .annotate(
                total_emissions=Sum("emissions_kg_co2e")
            )
            .order_by("-total_emissions")
        )

        return Response(data)


class EmissionsByScopeAPIView(APIView):

    def get(self, request):

        data = (
            EmissionRecord.objects
            .values("scope")
            .annotate(
                total_emissions=Sum("emissions_kg_co2e")
            )
            .order_by("-total_emissions")
        )

        return Response(data)


class EmissionsByTenantAPIView(APIView):

    def get(self, request):

        data = (
            EmissionRecord.objects
            .values(
                "normalized_record__dataset__tenant__name"
            )
            .annotate(
                total_emissions=Sum("emissions_kg_co2e")
            )
            .order_by("-total_emissions")
        )

        return Response(data)
class ESGKPIAPIView(APIView):

    def get(self, request):

        total_emissions = (
            EmissionRecord.objects.aggregate(
                total=Sum("emissions_kg_co2e")
            )["total"] or 0
        )

        total_records = EmissionRecord.objects.count()

        avg_emissions = (
            total_emissions / total_records
            if total_records > 0 else 0
        )

        highest_category = (
            EmissionRecord.objects
            .values(
                "normalized_record__category"
            )
            .annotate(
                total=Sum("emissions_kg_co2e")
            )
            .order_by("-total")  # highest first
            .first()
        )

        return Response({

            "total_emissions_kg_co2e": total_emissions,

            "total_emission_records": total_records,

            "average_emissions_per_record": avg_emissions,

            "highest_emitting_category": (
                highest_category[
                    "normalized_record__category"
                ]
                if highest_category
                else None
            ),

            "highest_category_emissions": (
                highest_category["total"]
                if highest_category
                else 0
            ),
        })
