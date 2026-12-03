
from django.db import transaction
from rest_framework import serializers
from .models import MINetGrowthLevel


class MINetGrowthLevelSerializer(serializers.ModelSerializer):

    class Meta:
        model = MINetGrowthLevel

        fields = [
            'id',
            'net_id',
            'level',
            'lower_range',
            'upper_range',
            'percentage',
            'created_date',
            'created_user',
            'updated_date',
            'updated_user',
            'status',
            'attachment',
            'comments',
        ]

        read_only_fields = [
            'id',
            'net_id',
            'created_date',
            'updated_date',
        ]

    # Percentage validation
    def validate_percentage(self, value):
        if value < 0 or value > 100:
            raise serializers.ValidationError(
                "Percentage must be between 0 and 100."
            )

        return value

    # Range validation
    def validate(self, attrs):

        instance = self.instance

        lower_range = attrs.get(
            'lower_range',
            instance.lower_range if instance else None
        )

        upper_range = attrs.get(
            'upper_range',
            instance.upper_range if instance else None
        )

        # Check lower and upper range
        if lower_range >= upper_range:
            raise serializers.ValidationError({
                'upper_range':
                    'Upper range must be greater than lower range.'
            })

        # Check overlapping ranges
        overlapping = MINetGrowthLevel.objects.filter(
            lower_range__lte=upper_range,
            upper_range__gte=lower_range
        )

        # Exclude current record when updating
        if instance:
            overlapping = overlapping.exclude(
                pk=instance.pk
            )

        if overlapping.exists():
            raise serializers.ValidationError({
                'lower_range':
                    'This range overlaps with an existing range.'
            })

        return attrs

    # Automatically generate NET_ID
    @transaction.atomic
    def create(self, validated_data):

        instance = MINetGrowthLevel.objects.create(
            **validated_data
        )

        instance.net_id = f"NET{instance.id:03d}"

        instance.save(update_fields=['net_id'])

        return instance
