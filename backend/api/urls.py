from django.urls import path
from . import views

urlpatterns = [
    path('notes/', views.get_notes),
    path('notes/create/', views.create_note),
    path('notes/update/<int:pk>/', views.update_note),
    path('notes/delete/<int:pk>/', views.delete_note),
]