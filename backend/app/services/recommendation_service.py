from app.schemas.request_schema import PredictRequest
from app.schemas.response_schema import FactorImpact


class RecommendationService:
    def generate(
        self,
        payload: PredictRequest,
        risk_category: str,
        top_factors: list[FactorImpact],
    ) -> list[str]:
        recs: list[str] = []

        if payload.mental_fatigue_score >= 7:
            recs.append(
                "Planifiez des pauses cognitives de 10 minutes toutes les 90 minutes "
                "et limitez les réunions consécutives."
            )
        if payload.resource_allocation >= 7:
            recs.append(
                "Discutez avec votre manager d'une réallocation de charge "
                "ou d'une priorisation explicite des tâches."
            )
        if payload.wfh_setup == "No":
            recs.append(
                "Explorez un aménagement hybride ou des journées focus sans interruption "
                "pour réduire la fatigue de contexte."
            )
        if payload.wfh_days_per_week is not None and payload.wfh_days_per_week >= 4:
            recs.append(
                "En télétravail fréquent, délimitez un espace dédié et une heure de fin "
                "de journée pour préserver la déconnexion."
            )
        if payload.overtime_hours_per_week is not None and payload.overtime_hours_per_week >= 5:
            recs.append(
                f"Avec {payload.overtime_hours_per_week:.0f} h supplémentaires/semaine, "
                "planifiez au moins une demi-journée sans réunion pour récupérer."
            )
        if payload.tenure_years >= 5 and risk_category != "Low Risk":
            recs.append(
                "Envisagez une rotation de projet ou un mentorat pour renouveler "
                "la motivation et éviter l'épuisement professionnel."
            )

        factor_names = {f.feature for f in top_factors}
        if "Mental Fatigue Score" in factor_names:
            recs.append(
                "Pratiquez une routine de sommeil régulière (7–8h) et une activité "
                "physique modérée 3×/semaine."
            )
        if "Resource Allocation" in factor_names:
            recs.append(
                "Utilisez la matrice Eisenhower pour distinguer urgent vs important "
                "et déléguer le non-essentiel."
            )

        if risk_category == "High Risk":
            recs.append(
                "Envisagez un échange confidentiel avec les RH ou un professionnel "
                "de santé — la prévention précoce est essentielle."
            )
        elif risk_category == "Medium Risk":
            recs.append(
                "Suivez votre niveau d'énergie sur 2 semaines (journal 1–5) "
                "pour détecter une dégradation avant qu'elle ne s'aggrave."
            )
        else:
            recs.append(
                "Maintenez vos habitudes actuelles et réévaluez votre risque "
                "après un changement majeur (projet, poste, organisation)."
            )

        return list(dict.fromkeys(recs))[:6]
