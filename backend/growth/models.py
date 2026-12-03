from django.db import models


class MINetGrowthLevel(models.Model):

    STATUS_CHOICES = [
        ('Active', 'Active'),
        ('Inactive', 'Inactive'),
    ]

    id = models.AutoField(primary_key=True)

    net_id = models.CharField(
        max_length=20,
        unique=True
    )

    level = models.CharField(max_length=100)

    lower_range = models.DecimalField(
        max_digits=15,
        decimal_places=2
    )

    upper_range = models.DecimalField(
        max_digits=15,
        decimal_places=2
    )

    percentage = models.DecimalField(
        max_digits=5,
        decimal_places=2
    )

    created_date = models.DateTimeField(
        auto_now_add=True
    )

    created_user = models.CharField(max_length=100)

    updated_date = models.DateTimeField(
        auto_now=True
    )

    updated_user = models.CharField(
        max_length=100,
        null=True,
        blank=True
    )

    status = models.CharField(
        max_length=10,
        choices=STATUS_CHOICES,
        default='Active'
    )

    attachment = models.FileField(
        upload_to='attachments/',
        max_length=255,
        null=True,
        blank=True
    )

    comments = models.CharField(
        max_length=500,
        null=True,
        blank=True
    )

    class Meta:
        db_table = 'SIA_MI_NET_GROWTH_LEVELS'

    def __str__(self):
        return f"{self.net_id} - {self.level}"