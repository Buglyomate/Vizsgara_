from rest_framework import serializers
from .models import Ticket

class TicketSerializer(serializers.ModelSerializer):
    service_display = serializers.CharField(
        source="get_service_display",
        read_only=True
    )
    status_display = serializers.CharField(
        source="get_status_display",
        read_only=True
    )

    class Meta:
        model = Ticket
        fields = [
            "id",
            "number",
            "service",
            "service_display",
            "status",
            "status_display",
        ]
