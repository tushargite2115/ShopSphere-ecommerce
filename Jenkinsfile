pipeline {
    agent any
    options { timestamps(); disableConcurrentBuilds() }

    stages {
        stage('Checkout') {
            steps { checkout scm }
        }
        stage('Backend Tests') {
            steps {
                dir('backend') {
                    sh 'mvn -B test'
                }
            }
        }
        stage('Frontend Build') {
            steps {
                dir('frontend') {
                    sh 'npm install'
                    sh 'npm run build'
                }
            }
        }
        stage('Docker Build') {
            steps {
                sh 'docker build -t shopsphere-backend:${BUILD_NUMBER} ./backend'
                sh 'docker build -t shopsphere-frontend:${BUILD_NUMBER} ./frontend'
            }
        }
    }

    post {
        success { echo 'ShopSphere CI pipeline completed successfully.' }
        failure { echo 'ShopSphere CI pipeline failed. Configure email-ext or SMTP credentials in Jenkins for email alerts.' }
        always { cleanWs() }
    }
}
