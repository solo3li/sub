# Quickstart: UUID-Based Subdomains

## Running the Project
1.  **Backend**:
    - Ensure you are in the `backend/` directory.
    - Run migrations to apply UUID changes: `python manage.py migrate`
    - Start the server: `python manage.py runserver 8000`
2.  **Frontend**:
    - Ensure you are in the `frontend/` directory.
    - Start the development server: `npm run dev` (Default port 3000)

## Verification
1.  **Open Browser**: Navigate to `http://www.lvh.me:3000/register`.
2.  **Register**: Enter details and click 'Sign Up'.
3.  **UUID Redirect**: You should be redirected to `http://[uuid].lvh.me:3000/`.
4.  **Auth Persistence**: Verify the Navbar shows your truncated UUID (e.g., `550e8400...`).
5.  **Task Management**: Add a task to confirm persistence on the new subdomain.

## Troubleshooting
- **Redirection Fails**: Ensure `SESSION_COOKIE_DOMAIN` is set to `.lvh.me` in `backend/core/settings.py`.
- **404 Errors**: Verify `django-hosts` regex in `backend/core/hosts.py` supports hyphens: `[a-f0-9-]+`.
