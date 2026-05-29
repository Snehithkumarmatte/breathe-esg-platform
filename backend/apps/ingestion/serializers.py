from rest_framework import serializers

from .models import UploadedDataset

from apps.tenants.models import Tenant


class UploadedDatasetSerializer(serializers.ModelSerializer):

    tenant = serializers.PrimaryKeyRelatedField(
        queryset=Tenant.objects.all()
    )

    class Meta:
        model = UploadedDataset

        fields = [
            "id",
            "tenant",
            "file",
            "original_filename",
            "uploaded_at",
            "status",
        ]

        read_only_fields = [
            "uploaded_at",
        ]