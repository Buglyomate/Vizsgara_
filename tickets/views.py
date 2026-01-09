from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.authtoken.models import Token
from django.contrib.auth import authenticate

from .models import Ticket
from .serializers import TicketSerializer
from datetime import date


class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        username = request.data.get("username")
        password = request.data.get("password")

        user = authenticate(username=username, password=password)
        if user is None:
            return Response(
                {"detail": "Hibás felhasználónév vagy jelszó"},
                status=status.HTTP_401_UNAUTHORIZED
            )

        token, created = Token.objects.get_or_create(user=user)
        return Response({"token": token.key, "username": user.username})


class TicketCreateView(APIView):
    permission_classes = [IsAuthenticated]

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


class TicketListView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        today = date.today()
        tickets = Ticket.objects.filter(date=today).order_by("number")
        serializer = TicketSerializer(tickets, many=True)
        return Response(serializer.data)


class TicketUpdateView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, ticket_id):
        new_status = request.data.get("status")
        if new_status not in ["waiting", "in_progress", "done"]:
            return Response({"detail": "Érvénytelen státusz"}, status=400)
        try:
            ticket = Ticket.objects.get(id=ticket_id)
        except Ticket.DoesNotExist:
            return Response({"detail": "Ticket nem található"}, status=404)

        ticket.status = new_status
        ticket.save()
        return Response(TicketSerializer(ticket).data)


class TicketDeleteView(APIView):
    permission_classes = [IsAuthenticated]

    def delete(self, request, ticket_id):
        try:
            ticket = Ticket.objects.get(id=ticket_id)
        except Ticket.DoesNotExist:
            return Response({"detail": "Ticket nem található"}, status=404)
        ticket.delete()
        return Response({"deleted": True})


class NextTicketView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        service = request.data.get("service")
        if not service:
            return Response({"detail": "Hiányzó szolgáltatás"}, status=400)

        today = date.today()
        # Jelenlegi ügyfél lezárása
        current = Ticket.objects.filter(service=service, status="in_progress", date=today).first()
        if current:
            current.status = "done"
            current.save()

        # Következő várakozó ügyfél kiválasztása
        next_ticket = Ticket.objects.filter(service=service, status="waiting", date=today).order_by("number").first()
        if not next_ticket:
            return Response({"detail": "Nincs több várakozó ügyfél"}, status=404)

        next_ticket.status = "in_progress"
        next_ticket.save()
        return Response(TicketSerializer(next_ticket).data)


class TicketCheckView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        service = request.query_params.get("service")
        if not service:
            return Response({"detail": "Hiányzó szolgáltatás"}, status=400)

        today = date.today()
        exists = Ticket.objects.filter(service=service, status="waiting", date=today).exists()
        return Response({"hasTicket": exists})
