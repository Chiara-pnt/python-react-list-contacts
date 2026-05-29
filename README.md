# python-react-list-contacts

# python-react-list-contacts

A simple full-stack contact list app using Flask (Python) for the backend and React for the frontend.

## Features

- Add, update, delete, and list contacts
- RESTful API with Flask
- Responsive React frontend

## Getting Started

### Backend

1. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
2. Run the backend server:
   ```bash
   python backend/main.py
   ```

### Frontend

1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```
2. Start the frontend:
   ```bash
   npm start
   ```

## API Endpoints

- `GET /contacts` - List all contacts
- `POST /create_contact` - Add a new contact
- `PATCH /update_contact/<id>` - Update a contact
- `DELETE /delete_contact/<id>` - Delete a contact

## License

MIT
