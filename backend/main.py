import re
from flask import request, jsonify
from config import app, db
from models import Contact
from werkzeug.utils import secure_filename
import os

def camel_to_snake(name):
    s1 = re.sub('(.)([A-Z][a-z]+)', r'\1_\2', name)
    return re.sub('([a-z0-9])([A-Z])', r'\1_\2', s1).lower()

def convert_keys_to_snake_case(data):
    if isinstance(data, dict):
        return {camel_to_snake(key): convert_keys_to_snake_case(value) for key, value in data.items()}
    elif isinstance(data, list):
        return [convert_keys_to_snake_case(item) for item in data]
    else:
        return data

def snake_to_camel(name):
    components = name.split('_')
    return components[0] + ''.join(x.title() for x in components[1:])

def convert_keys_to_camel_case(data):
    if isinstance(data, dict):
        return {snake_to_camel(key): convert_keys_to_camel_case(value) for key, value in data.items()}
    elif isinstance(data, list):
        return [convert_keys_to_camel_case(item) for item in data]
    else:
        return data

@app.route('/contacts', methods=['GET'])
def get_contacts():
    contacts = Contact.query.all()
    json_contacts = list(map(lambda x: x.to_json(), contacts))
    json_contacts = convert_keys_to_camel_case(json_contacts)
    return jsonify({'contacts': json_contacts})

UPLOAD_FOLDER = 'uploads'
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

import os
from flask import request, jsonify
from werkzeug.utils import secure_filename

UPLOAD_FOLDER = 'uploads'
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

@app.route('/create_contact', methods=['POST'])
def create_contact():
    if request.content_type.startswith('multipart/form-data'):
        data = request.form.to_dict()
        image = request.files.get('image')
        image_url = None
        if image:
            filename = secure_filename(image.filename)
            image.save(os.path.join(UPLOAD_FOLDER, filename))
            image_url = f"/uploads/{filename}"
    else:
        data = request.get_json()
        image_url = data.get('image_url')

    data = convert_keys_to_snake_case(data)
    first_name = data.get('first_name')
    last_name = data.get('last_name')
    email = data.get('email')
    message = data.get('message')

    if not first_name or not last_name or not email:
        return jsonify({'message': 'You must include a first name, last name and email'}), 400

    new_contact = Contact(
        first_name=first_name,
        last_name=last_name,
        email=email,
        message=message,
        image_url=image_url
    )
    try:
        db.session.add(new_contact)
        db.session.commit()
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': 'An error occurred while creating the contact: ' + str(e)}), 400
    return jsonify({'message': 'Contact created successfully'}), 201

# Serve uploaded images
from flask import send_from_directory

@app.route('/uploads/<filename>')
def uploaded_file(filename):
    return send_from_directory(UPLOAD_FOLDER, filename)
    data = request.get_json()
    if not data:
        return jsonify({'message': 'No input data provided'}), 400

    data = convert_keys_to_snake_case(data)
    first_name = data.get('first_name')
    last_name = data.get('last_name')
    email = data.get('email')
    message = data.get('message')

    if not first_name or not last_name or not email:
        return jsonify({'message': 'You must include a first name, last name and email'}), 400

    new_contact = Contact(
        first_name=first_name,
        last_name=last_name,
        email=email,
        message=message
    )
    try:
        db.session.add(new_contact)
        db.session.commit()
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': 'An error occurred while creating the contact: ' + str(e)}), 400
    return jsonify({'message': 'Contact created successfully'}), 201

@app.route('/update_contact/<int:user_id>', methods=['PATCH'])
def update_contact(user_id):
    contact = Contact.query.get(user_id)
    if not contact:
        return jsonify({'message': 'Contact not found'}), 404

    if request.content_type and request.content_type.startswith('multipart/form-data'):
        data = request.form.to_dict()
        image = request.files.get('image')
        if image:
            filename = secure_filename(image.filename)
            image.save(os.path.join(UPLOAD_FOLDER, filename))
            contact.image_url = f"/uploads/{filename}"
    else:
        data = request.get_json() or {}
        
    data = convert_keys_to_snake_case(data)
    first_name = data.get('first_name', contact.first_name)
    last_name = data.get('last_name', contact.last_name)
    email = data.get('email', contact.email)
    message = data.get('message', contact.message)

    contact.first_name = first_name
    contact.last_name = last_name
    contact.email = email
    contact.message = message

    try:
        db.session.commit()
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': 'An error occurred while updating the contact: ' + str(e)}), 400

    return jsonify({'message': 'Contact updated successfully'}), 200

@app.route('/delete_contact/<int:user_id>', methods=['DELETE'])
def delete_contact(user_id):
    contact = Contact.query.get(user_id)
    if not contact:
        return jsonify({'message': 'Contact not found'}), 404

    try:
        db.session.delete(contact)
        db.session.commit()
    except Exception as e:
        db.session.rollback()
        return jsonify({'message': 'An error occurred while deleting the contact: ' + str(e)}), 400

    return jsonify({'message': 'Contact deleted successfully'}), 200

# spins up the db and runs the app
if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True)