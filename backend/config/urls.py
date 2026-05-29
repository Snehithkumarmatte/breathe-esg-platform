from django.contrib import admin
from django.urls import path, include
from django.http import JsonResponse

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

from django.conf import settings
from django.conf.urls.static import static


def home(request):
    return JsonResponse({
        "message": "Breathe ESG Backend Running Successfully"
    })


urlpatterns = [
    path("", home),

    path("admin/", admin.site.urls),

    path("api/token/", TokenObtainPairView.as_view()),
    path("api/token/refresh/", TokenRefreshView.as_view()),

    path("api/tenants/", include("apps.tenants.urls")),
    path("api/ingestion/", include("apps.ingestion.urls")),
    path("api/reviews/", include("apps.reviews.urls")),
    path("api/audits/", include("apps.audits.urls")),
    path("api/emissions/", include("apps.emissions.urls")),
]

urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)