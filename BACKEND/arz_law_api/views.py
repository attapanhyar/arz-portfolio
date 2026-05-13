from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Case, PracticeArea, TeamMember, ConsultationRequest
from .serializers import CaseSerializer, PracticeAreaSerializer, TeamMemberSerializer, ConsultationRequestSerializer


class PracticeAreaViewSet(viewsets.ModelViewSet):
    queryset = PracticeArea.objects.all()
    serializer_class = PracticeAreaSerializer


class CaseViewSet(viewsets.ModelViewSet):
    queryset = Case.objects.select_related('practice_area').all()
    serializer_class = CaseSerializer

    def get_queryset(self):
        queryset = super().get_queryset()
        outcome = self.request.query_params.get('outcome')
        practice_area = self.request.query_params.get('practice_area')
        year = self.request.query_params.get('year')
        if outcome:
            queryset = queryset.filter(outcome=outcome)
        if practice_area:
            queryset = queryset.filter(practice_area_id=practice_area)
        if year:
            queryset = queryset.filter(date__year=year)
        return queryset


class TeamMemberViewSet(viewsets.ModelViewSet):
    queryset = TeamMember.objects.all()
    serializer_class = TeamMemberSerializer


class ConsultationRequestViewSet(viewsets.ModelViewSet):
    queryset = ConsultationRequest.objects.all()
    serializer_class = ConsultationRequestSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
