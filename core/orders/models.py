from django.db import models

# Create your models here.
class Order(models.Model):
    STATUS_CHOICES = (
        ('created', 'Created'),
        ('accepted', 'Accepted'),
        ('preparing', 'Preparing'),
        ('picked_up', 'Picked Up'),
        ('out_for_delivery', 'Out for Delivery'),
        ('delivered', 'Delivered'),
    )
    user = models.ForeignKey('users.User', related_name='orders', on_delete=models.CASCADE)
    restaurant = models.ForeignKey('restaurants.Restaurant', related_name='orders', on_delete=models.CASCADE)
    menu_items = models.ManyToManyField('restaurants.MenuItem')
    total_price = models.DecimalField(max_digits=6, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Order {self.id} by {self.user.username}"
    