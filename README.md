
# MI Net Growth Management System

A full-stack web application designed to manage MI Net Growth Levels, incentive percentages, growth ranges, and supporting documents through a responsive and user-friendly dashboard.

## Project Overview

This system provides a centralized platform for managing growth levels with complete CRUD functionality. It integrates a React frontend with a Django REST API and an Oracle database.

## Key Features

- Create, view, update, and delete growth levels
- Automatically generated unique NET IDs
- Oracle database integration
- Growth range overlap validation
- Percentage validation
- Active and inactive status management
- File upload and attachment viewing
- Delete confirmation dialog
- Search by NET ID and level name
- Filter by status
- Table pagination
- Dashboard summary cards
- Success and error notifications
- Responsive desktop, tablet, and mobile interface

## Technology Stack

| Category | Technology |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Python, Django |
| REST API | Django REST Framework |
| Database | Oracle Database |
| Database Driver | Python-oracledb |
| API Client | Axios |
| API Testing | Postman |
| Database Management | Oracle SQL Developer |
| Development Environment | Visual Studio Code |
| Version Control | Git and GitHub |

## System Architecture

```text
React Frontend
      |
      | Axios / HTTP Requests
      v
Django REST Framework
      |
      | Django ORM
      v
Oracle Database
```

## Project Structure

```text
MI_Growth_System/
├── backend/
│   ├── backend/
│   │   ├── settings.py
│   │   └── urls.py
│   ├── growth/
│   │   ├── migrations/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   └── urls.py
│   ├── .env.example
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
├── .gitignore
└── README.md
```

## Database Design

Database table: `SIA_MI_NET_GROWTH_LEVELS`

| Field | Description |
|---|---|
| ID | Primary key |
| NET_ID | Automatically generated unique identifier |
| LEVEL | Growth level name |
| LOWER_RANGE | Minimum growth range |
| UPPER_RANGE | Maximum growth range |
| PERCENTAGE | Incentive percentage |
| CREATED_DATE | Record creation date |
| CREATED_USER | Record creator |
| UPDATED_DATE | Last updated date |
| UPDATED_USER | Record updater |
| STATUS | Active or Inactive |
| ATTACHMENT | Optional supporting file |
| COMMENTS | Optional comments |

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/mi-net-growth-levels/` | Retrieve all growth levels |
| POST | `/api/mi-net-growth-levels/` | Create a growth level |
| GET | `/api/mi-net-growth-levels/{id}/` | Retrieve a specific level |
| PUT | `/api/mi-net-growth-levels/{id}/` | Update a growth level |
| PATCH | `/api/mi-net-growth-levels/{id}/` | Partially update a level |
| DELETE | `/api/mi-net-growth-levels/{id}/` | Delete a growth level |

## Installation and Setup

### Prerequisites

- Python 3.13
- Node.js and npm
- Oracle Database with a configured database user
- Git

### 1. Backend Setup

Open a terminal in the project root directory.

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
cd backend
pip install -r requirements.txt
```

### 2. Environment Configuration

Create a local `.env` file using the provided template.

```powershell
Copy-Item .env.example .env
```

Generate a new Django secret key.

```powershell
python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

Update the `.env` file with your generated secret key and Oracle database credentials.

```env
SECRET_KEY=your_generated_secret_key
DEBUG=True
DB_NAME=localhost:1521/FREEPDB1
DB_USER=your_oracle_username
DB_PASSWORD=your_oracle_password
```

### 3. Database Migration

```powershell
python manage.py migrate
python manage.py check
```

### 4. Start Backend Server

```powershell
python manage.py runserver
```

Backend URL: http://127.0.0.1:8000/

### 5. Frontend Setup

Open a separate terminal in the project root directory.

```powershell
cd frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5173/

### 6. Frontend Production Build

```powershell
npm run build
```

## Validation Rules

- Growth level name is required.
- Upper range must be greater than lower range.
- Growth ranges must not overlap existing ranges.
- Percentage must be between 0 and 100.
- Status must be Active or Inactive.

## Testing and Verification

The system was manually tested using Postman, Oracle SQL Developer, and browser developer tools.

- CRUD functionality testing
- Database connection verification
- Database record verification
- File upload and attachment viewing
- Form validation testing
- Overlapping range validation
- Search and filter testing
- Pagination testing
- Responsive interface testing
- Frontend production build verification

## Security

- Database credentials are managed through environment variables.
- Sensitive configuration files are excluded from version control.
- Input validation is implemented in the application.
- Delete operations require user confirmation.

This project is configured for local development. Production deployment requires additional security configuration, authentication, and access controls.

## Project Status

Core application functionality implemented and manually tested. Frontend production build completed successfully.

## Future Improvements

- User authentication and authorization
- Role-based access control
- Audit logging
- Advanced reporting
- Export functionality
- Automated testing
- Production deployment

## Author

**Lasith Kapuge**

BSc Engineering (Hons) in Computer System Engineering  
NSBM Green University

## Acknowledgements

Developed as a practical full-stack development project to demonstrate frontend development, backend API development, database integration, and software testing skills.
