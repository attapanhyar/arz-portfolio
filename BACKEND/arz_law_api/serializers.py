from rest_framework import serializers

from .models import Case, PracticeArea, TeamMember, ConsultationRequest


class PracticeAreaSerializer(serializers.ModelSerializer):
    class Meta:
        model = PracticeArea
        fields = ['id', 'name']


class CaseSerializer(serializers.ModelSerializer):
    practice_area_name = serializers.CharField(source='practice_area.name', read_only=True)

    class Meta:
        model = Case
        fields = [
            'id',
            'title',
            'citation_number',
            'outcome',
            'practice_area',
            'practice_area_name',
            'date',
            'court_or_forum',
            'summary',
            'searchable_notes',
            'featured',
            'created_at',
            'updated_at',
        ]


class TeamMemberSerializer(serializers.ModelSerializer):
    class Meta:
        model = TeamMember
        fields = ['id', 'name', 'role', 'bio', 'linkedin_url', 'order']


class ConsultationRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = ConsultationRequest
        fields = ['id', 'name', 'email', 'phone', 'matter_summary', 'practice_area', 'created_at']
