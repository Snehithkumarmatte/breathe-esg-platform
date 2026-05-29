import pandas as pd

from rest_framework import generics
from rest_framework.parsers import MultiPartParser, FormParser

from apps.emissions.services import calculate_emissions
from apps.normalization.models import NormalizedRecord

from .models import UploadedDataset
from .serializers import UploadedDatasetSerializer


class DatasetUploadAPIView(generics.ListCreateAPIView):

    queryset = UploadedDataset.objects.all()

    serializer_class = UploadedDatasetSerializer

    parser_classes = [MultiPartParser, FormParser]

    def perform_create(self, serializer):

        dataset = serializer.save()

        file_path = dataset.file.path

        try:

            # --------------------------------------------------
            # READ CSV OR XLSX
            # --------------------------------------------------

            if file_path.endswith(".csv"):

                df = pd.read_csv(file_path)

            elif file_path.endswith(".xlsx"):

                df = pd.read_excel(file_path)

            else:

                dataset.status = "failed"

                dataset.save()

                return

            # --------------------------------------------------
            # NORMALIZE ROWS
            # --------------------------------------------------

            for _, row in df.iterrows():

                NormalizedRecord.objects.create(
                    dataset=dataset,

                    category=row.get("category", ""),

                    activity_type=row.get("activity_type", ""),

                    quantity=float(row.get("quantity", 0)),

                    unit=row.get("unit", ""),

                    raw_data=row.to_dict()
                )

            # --------------------------------------------------
            # CALCULATE EMISSIONS
            # --------------------------------------------------

            calculate_emissions(dataset)

            # --------------------------------------------------
            # UPDATE STATUS
            # --------------------------------------------------

            dataset.status = "completed"

            dataset.save()

        except Exception as e:

            dataset.status = "failed"

            dataset.save()

            raise e