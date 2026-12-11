
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
              git branch: 'main', url: 'https://github.com/hitz-web/jenkins-nodejs-cicd.git'
        }

        stage('Build') {
            steps {
                sh 'docker build -t jenkins-nodejs-cicd .'
            }
        }

        stage('Test') {
            steps {
                sh 'docker run --rm jenkins-nodejs-cicd npm test'
            }
        }

        stage('Deploy') {
            steps {
                sh 'docker rm -f jenkins-demo || true'
                sh 'docker run -d -p 3001:3000 --name jenkins-demo jenkins-nodejs-cicd'
            }
        }
    }

    post {
        success {
            echo 'CI/CD Pipeline completed successfully!'
        }
        failure {
            echo 'CI/CD Pipeline failed. Check the console output.'
        }
    }
}
