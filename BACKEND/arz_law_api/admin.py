from django.contrib import admin

from .models import Case, PracticeArea, ConsultationRequest


@admin.register(PracticeArea)
class PracticeAreaAdmin(admin.ModelAdmin):
    search_fields = ('name',)


@admin.register(Case)
class CaseAdmin(admin.ModelAdmin):
    list_display = ('title', 'citation_number', 'outcome', 'practice_area', 'date', 'featured')
    list_filter = ('outcome', 'practice_area', 'featured', 'date')
    search_fields = ('title', 'citation_number', 'summary', 'searchable_notes')


@admin.register(ConsultationRequest)
class ConsultationRequestAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'practice_area', 'created_at', 'is_read')
    list_filter = ('is_read', 'created_at', 'practice_area')
    search_fields = ('name', 'email', 'matter_summary')
