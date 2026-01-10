from django.urls import path
from .views import (
    TicketCreateView,
    TicketCheckView,
    NextTicketView,
    LoginView,
    TicketListView,
    TicketDeleteView,
    TicketUpdateView,
    TicketUpdateStatusView,
    UpdateTicketStatusView
)


urlpatterns = [
    path("tickets/create/", TicketCreateView.as_view()),
    path("tickets/check/", TicketCheckView.as_view()),
    path("tickets/next/", NextTicketView.as_view()),

    path("login/", LoginView.as_view()),

    path("tickets/", TicketListView.as_view()),
    path("tickets/<int:pk>/", TicketDeleteView.as_view()),
    path('tickets/', TicketListView.as_view(), name='ticket-list'),
    path('tickets/<int:pk>/update/', TicketUpdateView.as_view(), name='ticket-update'),
    path('tickets/<int:pk>/delete/', TicketDeleteView.as_view(), name='ticket-delete'),
    path("tickets/<int:ticket_id>/update/", TicketUpdateView.as_view()),
    path('tickets/<int:pk>/update/', TicketUpdateStatusView.as_view()),
    # urls.py
path('tickets/<int:ticket_id>/status/', UpdateTicketStatusView.as_view(), name='ticket-update-status'),


]
