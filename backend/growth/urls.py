
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import MINetGrowthLevelViewSet


router = DefaultRouter()

router.register(
    r'mi-net-growth-levels',
    MINetGrowthLevelViewSet,
    basename='mi-net-growth-levels'
)

urlpatterns = [
    path('', include(router.urls)),
]
