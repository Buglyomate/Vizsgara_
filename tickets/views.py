from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Ticket
from .serializers import TicketSerializer
from datetime import date


class TicketCreateView(APIView):
    def post(self, request):
        service = request.data.get("service")
        if not service:
            return Response({"detail": "Hiányzó szolgáltatás"}, status=400)

        today = date.today()
        last = Ticket.objects.filter(service=service, date=today).order_by("-number").first()
        number = last.number + 1 if last else 1

        ticket = Ticket.objects.create(
            service=service,
            number=number,
            status="waiting"
        )

        return Response(TicketSerializer(ticket).data, status=201)


class TicketCheckView(APIView):
    def get(self, request):
        service = request.query_params.get("service")
        if not service:
            return Response({"detail": "Hiányzó szolgáltatás"}, status=400)

        exists = Ticket.objects.filter(
            service=service,
            status="waiting"
        ).exists()

        return Response({"hasTicket": exists})


class NextTicketView(APIView):
    def post(self, request):
        service = request.data.get("service")
        if not service:
            return Response({"detail": "Hiányzó szolgáltatás"}, status=400)

        today = date.today()

        current = Ticket.objects.filter(
            service=service,
            status="in_progress",
            date=today
        ).first()

        if current:
            current.status = "done"
            current.save()

        next_ticket = Ticket.objects.filter(
            service=service,
            status="waiting",
            date=today
        ).order_by("number").first()

        if not next_ticket:
            return Response({"detail": "Nincs több várakozó ügyfél"}, status=404)

        next_ticket.status = "in_progress"
        next_ticket.save()

        return Response(TicketSerializer(next_ticket).data)
