
from rest_framework import viewsets
from rest_framework.parsers import (
    JSONParser,
    MultiPartParser,
    FormParser
)

from .models import MINetGrowthLevel
from .serializers import MINetGrowthLevelSerializer


class MINetGrowthLevelViewSet(viewsets.ModelViewSet):

    queryset = MINetGrowthLevel.objects.all().order_by('id')

    serializer_class = MINetGrowthLevelSerializer

    parser_classes = [
        JSONParser,
        MultiPartParser,
        FormParser
    ]
