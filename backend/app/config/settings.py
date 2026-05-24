from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

ROOT = Path(__file__).resolve().parents[3]


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=str(ROOT / ".env"),
        env_file_encoding="utf-8",
        extra="ignore",
    )

    app_name: str = "BurnoutCheck"
    app_env: str = "development"
    debug: bool = False

    api_host: str = "0.0.0.0"
    api_port: int = 8000

    frontend_url: str = "http://localhost:5173"

    model_path: Path = ROOT / "models" / "burnout_model.pkl"
    scaler_path: Path = ROOT / "models" / "scaler.pkl"
    encoder_path: Path = ROOT / "models" / "encoder.pkl"
    features_path: Path = ROOT / "models" / "features.pkl"

    def model_paths(self) -> dict[str, Path]:
        """Resolve artifact paths relative to project root."""
        mapping = {
            "model_path": self.model_path,
            "scaler_path": self.scaler_path,
            "encoder_path": self.encoder_path,
            "features_path": self.features_path,
        }
        resolved = {}
        for key, path in mapping.items():
            p = Path(path)
            resolved[key] = p if p.is_absolute() else ROOT / p
        return resolved

    secret_key: str = "dev-secret-key"
    algorithm: str = "HS256"

    allowed_origins: str = "http://localhost:5173,http://127.0.0.1:5173"

    database_url: str = "sqlite:///./burnoutcheck.db"

    log_level: str = "INFO"

    @property
    def origins_list(self) -> list[str]:
        return [o.strip() for o in self.allowed_origins.split(",") if o.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
