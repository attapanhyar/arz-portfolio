from django.core.management.base import BaseCommand
from datetime import date

from arz_law_api.models import PracticeArea, Case, TeamMember


class Command(BaseCommand):
    help = 'Seed the database with sample practice areas, cases, and team members.'

    def handle(self, *args, **options):
        self.stdout.write('Seeding data...')

        # Create practice areas matching Arz's expertise
        pa_const, _ = PracticeArea.objects.get_or_create(name='Constitutional Law')
        pa_criminal, _ = PracticeArea.objects.get_or_create(name='Criminal Law')
        pa_civil, _ = PracticeArea.objects.get_or_create(name='Civil Litigation')
        pa_specialized, _ = PracticeArea.objects.get_or_create(name='Specialized Practice')

        # Sample case: High Court constitutional petition
        Case.objects.get_or_create(
            title='Constitutional petition on fundamental rights protection',
            citation_number='Constitutional Petition No. [Year]',
            outcome=Case.Outcome.RELIEF_GRANTED,
            practice_area=pa_const,
            date=date(2024, 12, 10),
            court_or_forum='High Court of Sindh',
            summary='Petition challenging administrative action affecting fundamental rights.',
            searchable_notes='High Court relief granted; constitutional precedent established.'
        )

        # Sample case: Civil litigation appeal
        Case.objects.get_or_create(
            title='Complex commercial transaction appellate brief',
            citation_number='Appeal No. [Year]',
            outcome=Case.Outcome.WIN,
            practice_area=pa_civil,
            date=date(2024, 10, 15),
            court_or_forum='High Court Appellate Division',
            summary='Multi-party commercial dispute with contract interpretation issues.',
            searchable_notes='Strategic brief on contract performance and damages; appeal in progress.'
        )

        # Sample case: Criminal defense
        Case.objects.get_or_create(
            title='Criminal defense in multi-party matter',
            citation_number='Case FIR No. [Year]',
            outcome=Case.Outcome.OTHER,
            practice_area=pa_criminal,
            date=date(2024, 9, 20),
            court_or_forum='District Court, Ghotki',
            summary='Defense representation in complex criminal procedure matter.',
            searchable_notes='Defense strategy focused on procedural safeguards and evidence analysis.'
        )

        # Create team member profile
        TeamMember.objects.get_or_create(
            name='Arz Muhammad',
            role='Advocate High Court',
            bio='LLM-qualified counsel with 14+ years practicing in Sindh courts. Specialist in constitutional petitions, criminal appeals, and complex civil litigation. Integrates AI-enhanced legal research with traditional advocacy excellence.',
            order=1
        )

        self.stdout.write(self.style.SUCCESS('Seeding complete.'))
