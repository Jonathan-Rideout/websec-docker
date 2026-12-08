We used this guide to set up the skeleton of the project
https://medium.com/@tomas.ew88/recently-i-was-setting-up-docker-to-work-with-a-vite-project-and-also-an-express-server-ab65456e64d5

We also used https://github.com/kevquirk/simple.css as a basic template to which we adjusted to fit what we wanted


# Setup

1. `docker-compose build`
2. `docker-compose up`
3. Go to `localhost:3000`, where you'll be prompted with a login screen. Log in with credentials `Jonathan` and `1234`, `Admin` and `admin`, or `Wen` and `wen` to access the dashboard with private info.

# Security Problem

When logging into the dashboard, the user ID is in the URL, e.g., `localhost:3000/dashboard/<uid>`. The user IDs are also all sequential (1, 2, 3). This is based on the hotmail issue with microsoft in 1999 where they had a script that had an unsecured endpoint that did not require a password to access information.

# Attack

Accessing another's user's private info is as simple as replacing the user ID in the URL with a different one. Discovering everyone's user ID can be done trivially by scanning through all possible IDs. Accessing `localhost:3000/dashboard/2` will show you the admin's private info even if you didn't log in at all.

# Defense

We removed the user ID from the dashboard URL. This info is now stored in a signed cookie using the `cookie-parser` package to prevent trivial spoofing. The `cookie-parser` package uses a secret to sign cookies to enable the server to differentiate between cookies it sent and cookies the client made up.

# Findings

The defense was very effective. It locked all the sensitive data behind endpoints that require an authenticated cookie to access, which can only be obtained by logging in with the correct credentials.

# Styles

We based our project in simple.css from https://github.com/kevquirk/simple.css
