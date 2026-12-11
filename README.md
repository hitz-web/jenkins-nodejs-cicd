# Node.js CI/CD Pipeline using Jenkins and Docker

## Project Overview

This project demonstrates a Continuous Integration and Continuous Deployment (CI/CD) pipeline for a Node.js application using **Jenkins, Docker, and GitHub**.

The Jenkins pipeline automatically builds a Docker image, runs application tests, and deploys the application inside a Docker container.

## Technologies Used

- **Node.js** – Backend application
- **Jenkins** – CI/CD automation
- **Docker** – Containerization
- **Git & GitHub** – Version control and source code management
- **JavaScript** – Application development

## Project Architecture

```text
Developer
    |
    v
GitHub Repository
    |
    v
Jenkins Pipeline
    |
    v
Build Docker Image
    |
    v
Run Application Tests
    |
    v
Deploy Docker Container
    |
    v
Node.js Application
    |
    v
http://localhost:3001
```

## Pipeline Stages

The Jenkins pipeline contains three main stages:

### 1. Build

- Builds the Docker image using the project Dockerfile.
- Creates an image named `jenkins-nodejs-cicd`.

### 2. Test

- Runs the Node.js test suite inside a Docker container.
- Verifies application functionality.
- Confirms that all tests pass before deployment.

### 3. Deploy

- Removes the previous application container if it exists.
- Starts a new container using the latest Docker image.
- Exposes the application on port `3001`.

## Project Structure

```text
jenkins-nodejs-cicd/
│
├── app.js
├── app.test.js
├── package.json
├── Dockerfile
├── Dockerfile.jenkins
├── Jenkinsfile
└── .dockerignore
```

## Prerequisites

Install the following tools before running the project:

- Node.js
- Docker Desktop
- Jenkins
- Git
- GitHub account

## Run the Project Locally

### Step 1: Clone the Repository

```bash
git clone https://github.com/hitz-web/jenkins-nodejs-cicd.git
```

### Step 2: Navigate to the Project

```bash
cd jenkins-nodejs-cicd
```

### Step 3: Build the Docker Image

```bash
docker build -t jenkins-nodejs-cicd .
```

### Step 4: Run the Application

```bash
docker run -d -p 3001:3000 --name jenkins-demo jenkins-nodejs-cicd
```

### Step 5: Access the Application

Open:

http://localhost:3001

## Health Check

The application provides a health-check endpoint to verify that it is running correctly.

**Endpoint:**

```text
http://localhost:3001/health
```

**Expected Response:**

```json
{
  "status": "OK",
  "message": "Application is healthy"
}
```

## Run Tests

To run the tests locally:

```bash
npm install
npm test
```

The Jenkins pipeline also executes the tests automatically during its Test stage.

## Jenkins Configuration

1. Open Jenkins at `http://localhost:8080`.
2. Create a Pipeline job.
3. Select **Pipeline script from SCM**.
4. Select Git as the source control system.
5. Enter the repository URL:

   `https://github.com/hitz-web/jenkins-nodejs-cicd.git`

6. Set the branch to `*/main`.
7. Set the Script Path to `Jenkinsfile`.
8. Save the configuration.
9. Click **Build Now** to execute the pipeline.

## Successful Pipeline Execution

The project was successfully executed in the local Jenkins environment.

**Build Results:**

- Docker image build: Successful
- Application tests: 2 passed
- Failed tests: 0
- Docker container deployment: Successful
- Jenkins pipeline status: SUCCESS

## Learning Outcomes

Through this project, I gained practical experience with:

- Creating Jenkins declarative pipelines.
- Integrating GitHub with Jenkins.
- Building Docker images.
- Running automated Node.js tests.
- Deploying applications using Docker containers.
- Understanding the CI/CD workflow.

## Repository

GitHub: https://github.com/hitz-web/jenkins-nodejs-cicd

---

**Project:** Simple Jenkins CI/CD Pipeline for a Node.js Application

**Author:** Hitesh Sonawane

**Status:** Successfully Executed