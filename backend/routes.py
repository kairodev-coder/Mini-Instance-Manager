from flask import Blueprint, jsonify, request, abort
from models import db, Instance


instances_bp = Blueprint('instances', __name__)


def instance_to_dict(instance):
    return instance.to_dict()


def get_instance_or_404(instance_id):
    instance = Instance.query.get(instance_id)
    if not instance:
        abort(404, description=f'Instance with id {instance_id} not found')
    return instance


@instances_bp.route('/instances', methods=['GET'])
def get_instances():
    instances = Instance.query.order_by(Instance.created_at.desc()).all()
    return jsonify([instance_to_dict(i) for i in instances])


@instances_bp.route('/instances/<int:instance_id>', methods=['GET'])
def get_instance(instance_id):
    instance = get_instance_or_404(instance_id)
    return jsonify(instance_to_dict(instance))


@instances_bp.route('/instances', methods=['POST'])
def create_instance():
    data = request.get_json(silent=True)
    if not data or not data.get('name'):
        return jsonify({'error': 'Name is required'}), 400

    instance = Instance(
        name=data['name'],
        cpu=data.get('cpu', '1 vCPU'),
        memory=data.get('memory', '1 GB'),
        status=data.get('status', 'stopped'),
    )
    db.session.add(instance)
    db.session.commit()
    return jsonify(instance_to_dict(instance)), 201


@instances_bp.route('/instances/<int:instance_id>', methods=['PATCH'])
def update_instance(instance_id):
    instance = get_instance_or_404(instance_id)
    data = request.get_json(silent=True)
    if not data:
        return jsonify({'error': 'Invalid JSON payload'}), 400

    if 'name' in data:
        instance.name = data['name']
    if 'cpu' in data:
        instance.cpu = data['cpu']
    if 'memory' in data:
        instance.memory = data['memory']
    db.session.commit()
    return jsonify(instance_to_dict(instance))


@instances_bp.route('/instances/<int:instance_id>', methods=['DELETE'])
def delete_instance(instance_id):
    instance = get_instance_or_404(instance_id)
    db.session.delete(instance)
    db.session.commit()
    return '', 204


@instances_bp.route('/instances/<int:instance_id>/start', methods=['POST'])
def start_instance(instance_id):
    instance = get_instance_or_404(instance_id)
    instance.status = 'running'
    db.session.commit()
    return jsonify(instance_to_dict(instance))


@instances_bp.route('/instances/<int:instance_id>/stop', methods=['POST'])
def stop_instance(instance_id):
    instance = get_instance_or_404(instance_id)
    instance.status = 'stopped'
    db.session.commit()
    return jsonify(instance_to_dict(instance))


@instances_bp.route('/instances/<int:instance_id>/restart', methods=['POST'])
def restart_instance(instance_id):
    instance = get_instance_or_404(instance_id)
    instance.status = 'stopped'
    instance.status = 'running'
    db.session.commit()
    return jsonify(instance_to_dict(instance))
