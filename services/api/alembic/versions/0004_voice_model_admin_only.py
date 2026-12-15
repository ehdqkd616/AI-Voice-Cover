"""voice_models.admin_only: 관리자 계정에만 보이고 쓸 수 있는 모델 (본인 목소리 등)

Revision ID: 0004
Revises: 0003
Create Date: 2026-12-15

"""
import sqlalchemy as sa
from alembic import op

revision = "0004"
down_revision = "0003"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("voice_models", sa.Column("admin_only", sa.Boolean(), nullable=False, server_default=sa.false()))


def downgrade() -> None:
    op.drop_column("voice_models", "admin_only")
