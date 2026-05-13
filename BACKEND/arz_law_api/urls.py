from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import CaseViewSet, PracticeAreaViewSet, TeamMemberViewSet, ConsultationRequestViewSet

router = DefaultRouter()
router.register(r'practice-areas', PracticeAreaViewSet)
router.register(r'cases', CaseViewSet)
router.register(r'team-members', TeamMemberViewSet)
router.register(r'consultations', ConsultationRequestViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
