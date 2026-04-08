from rest_framework.response import Response
from rest_framework.decorators import api_view
from .models import Restaurant
from .serializers import RestaurantSerializer

# Create your views here.

@api_view(['GET'])
def get_restaurants(request):
    data = Restaurant.objects.all()
    serializer = RestaurantSerializer(data, many=True)
    return Response(serializer.data)    
