from django.db import models


class PracticeArea(models.Model):
    name = models.CharField(max_length=120, unique=True)

    def __str__(self):
        return self.name


class Case(models.Model):
    class Outcome(models.TextChoices):
        WIN = "win", "Win"
        SETTLEMENT = "settlement", "Settlement"
        DISMISSED = "dismissed", "Dismissed"
        RELIEF_GRANTED = "relief_granted", "Relief Granted"
        PARTIAL_SUCCESS = "partial_success", "Partial Success"
        OTHER = "other", "Other"

    title = models.CharField(max_length=255)
    citation_number = models.CharField(max_length=120, blank=True, default="")
    outcome = models.CharField(max_length=30, choices=Outcome.choices)
    practice_area = models.ForeignKey(
        PracticeArea,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="cases",
    )
    date = models.DateField()
    court_or_forum = models.CharField(max_length=180, blank=True, default="")
    summary = models.TextField(blank=True, default="")
    searchable_notes = models.TextField(blank=True, default="")
    featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-date", "title"]
        indexes = [
            models.Index(fields=["outcome"]),
            models.Index(fields=["date"]),
            models.Index(fields=["citation_number"]),
        ]

    def __str__(self):
        return self.title


class ConsultationRequest(models.Model):
    name = models.CharField(max_length=180)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    matter_summary = models.TextField()
    practice_area = models.CharField(max_length=120, blank=True, default="")
    created_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name} - {self.created_at.strftime('%Y-%m-%d')}"
