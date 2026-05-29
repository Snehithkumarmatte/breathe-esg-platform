from django.urls import path

from .views import (
    ESGSummaryAPIView,
    EmissionsByCategoryAPIView,
    EmissionsByScopeAPIView,
    EmissionsByTenantAPIView,
    ESGKPIAPIView,
)


urlpatterns = [

    path(
        "summary/",
        ESGSummaryAPIView.as_view(),
        name="esg-summary"
    ),

    path(
        "by-category/",
        EmissionsByCategoryAPIView.as_view(),
        name="emissions-by-category"
    ),

    path(
        "by-scope/",
        EmissionsByScopeAPIView.as_view(),
        name="emissions-by-scope"
    ),

    path(
        "by-tenant/",
        EmissionsByTenantAPIView.as_view(),
        name="emissions-by-tenant"
    ),

    path(
        "kpis/",
        ESGKPIAPIView.as_view(),
        name="esg-kpis"
    ),
]