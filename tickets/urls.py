from django.urls import path
from .views import TicketCreateView, NextTicketView, TicketCheckView

urlpatterns = [
    path("tickets/create/", TicketCreateView.as_view()),
    path("tickets/check/", TicketCheckView.as_view()),
    path("tickets/next/", NextTicketView.as_view()),
]

