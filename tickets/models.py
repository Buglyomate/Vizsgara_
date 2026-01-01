from django.db import models
from django.contrib.auth.models import User

class Ticket(models.Model):
    SERVICE_CHOICES = [
        ('A', 'Általános ügyintézés'),
        ('B', 'Panaszkezelés'),
        ('C', 'Tájékoztatás')
    ]

    STATUS_CHOICES = [
        ("waiting", "Várakozik"),      
        ("in_progress", "Ügyintézés"), 
        ("done", "Kész")               
    ]

    user = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )
    service = models.CharField(max_length=1, choices=SERVICE_CHOICES)
    number = models.IntegerField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="waiting")
    date = models.DateField(auto_now_add=True)

    def __str__(self):
        return f"{self.service}-{self.number}"