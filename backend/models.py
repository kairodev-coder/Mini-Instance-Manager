from datetime import datetime, timezone
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


class Instance(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120), nullable=False)
    cpu = db.Column(db.String(50), nullable=False, default='1 vCPU')
    memory = db.Column(db.String(50), nullable=False, default='1 GB')
    status = db.Column(db.String(20), nullable=False, default='stopped')
    created_at = db.Column(db.DateTime, nullable=False, default=lambda: datetime.now(timezone.utc))
    updated_at = db.Column(db.DateTime, nullable=False, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    def __repr__(self):
        return f'<Instance {self.name}>'

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'cpu': self.cpu,
            'memory': self.memory,
            'status': self.status,
            'created_at': self.created_at.strftime('%Y-%m-%dT%H:%M:%SZ'),
            'updated_at': self.updated_at.strftime('%Y-%m-%dT%H:%M:%SZ'),
        }
