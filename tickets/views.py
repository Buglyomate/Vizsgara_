from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Ticket
from .serializers import TicketSerializer
from datetime import date
from django.contrib.auth import authenticate, login
from rest_framework.authtoken.models import Token
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework import generics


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

        exists = Ticket.objects.filter(service=service, status="waiting").exists()
        return Response({"hasTicket": exists})


class NextTicketView(APIView):
    def post(self, request):
        service = request.data.get("service")
        if not service:
            return Response({"detail": "Hiányzó szolgáltatás"}, status=400)

        today = date.today()
        current = Ticket.objects.filter(service=service, status="in_progress", date=today).first()
        if current:
            current.status = "done"
            current.save()

        next_ticket = Ticket.objects.filter(service=service, status="waiting", date=today).order_by("number").first()
        if not next_ticket:
            return Response({"detail": "Nincs több várakozó ügyfél"}, status=404)

        next_ticket.status = "in_progress"
        next_ticket.save()

        return Response(TicketSerializer(next_ticket).data)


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

        return Response({
            "token": token.key,
            "username": user.username
        })

class TicketListView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        tickets = Ticket.objects.all().order_by("date", "number")
        serializer = TicketSerializer(tickets, many=True)
        return Response(serializer.data)
    
class TicketDeleteView(APIView):
    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):
        ticket = Ticket.objects.get(pk=pk)
        ticket.delete()
        return Response({"deleted": True})




class TicketListView(generics.ListAPIView):
    serializer_class = TicketSerializer

    def get_queryset(self):
        service = self.request.query_params.get("service")
        today = date.today()
        qs = Ticket.objects.filter(date=today)
        if service:
            qs = qs.filter(service=service)
        return qs.order_by("number")

class TicketUpdateView(APIView):
    def post(self, request, pk):
        try:
            ticket = Ticket.objects.get(pk=pk)
        except Ticket.DoesNotExist:
            return Response({"detail": "Nem található jegy"}, status=404)

        status_new = request.data.get("status")
        if status_new not in ["waiting", "in_progress", "done"]:
            return Response({"detail": "Érvénytelen státusz"}, status=400)

        ticket.status = status_new
        ticket.save()
        return Response(TicketSerializer(ticket).data)

class TicketDeleteView(APIView):
    def delete(self, request, pk):
        try:
            ticket = Ticket.objects.get(pk=pk)
        except Ticket.DoesNotExist:
            return Response({"detail": "Nem található jegy"}, status=404)
        ticket.delete()
        return Response({"detail": "Törölve"})

class TicketUpdateView(APIView):
    def post(self, request, ticket_id):
        new_status = request.data.get("status")
        if new_status not in ["waiting", "in_progress", "done"]:
            return Response({"detail": "Érvénytelen státusz"}, status=400)

        try:
            ticket = Ticket.objects.get(id=ticket_id)
        except Ticket.DoesNotExist:
            return Response({"detail": "Nincs ilyen jegy"}, status=404)

        ticket.status = new_status
        ticket.save()

        return Response(TicketSerializer(ticket).data)
    
class TicketUpdateStatusView(APIView):
    def post(self, request, pk):
        try:
            ticket = Ticket.objects.get(pk=pk)
        except Ticket.DoesNotExist:
            return Response({"detail": "Ticket nem található"}, status=404)
        
        status_value = request.data.get("status")
        if status_value not in ["waiting", "in_progress", "done"]:
            return Response({"detail": "Érvénytelen státusz"}, status=400)
        
        ticket.status = status_value
        ticket.save()
        return Response(TicketSerializer(ticket).data)
    
class UpdateTicketStatusView(APIView):
    def post(self, request, ticket_id):
        status = request.data.get("status")
        if status not in ["waiting", "in_progress", "done"]:
            return Response({"detail": "Érvénytelen státusz"}, status=400)

        try:
            ticket = Ticket.objects.get(id=ticket_id)
            ticket.status = status
            ticket.save()
            serializer = TicketSerializer(ticket)
            return Response(serializer.data)
        except Ticket.DoesNotExist:
            return Response({"detail": "Ticket nem található"}, status=404)
