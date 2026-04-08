from django.urls import path
from . import views

urlpatterns = [
    path('restaurants', views.get_restaurants, name='get_restaurants'),
]
