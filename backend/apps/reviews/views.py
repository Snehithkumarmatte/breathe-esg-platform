from rest_framework import viewsets

from .models import Review
from .serializers import ReviewSerializer

from apps.audits.models import AuditLog


class ReviewViewSet(viewsets.ModelViewSet):

    queryset = Review.objects.all()

    serializer_class = ReviewSerializer

    def perform_create(self, serializer):

        review = serializer.save()

        AuditLog.objects.create(
            user=self.request.user
            if self.request.user.is_authenticated
            else None,

            action="REVIEW_CREATED",

            entity_type="Review",

            entity_id=review.id,

            metadata={
                "status": review.status,
                "dataset": review.dataset.id,
            }
        )