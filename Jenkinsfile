pipeline {
    agent any

    parameters {
        string(
            name: 'TAG',
            defaultValue: '@login',
            description: 'Enter Playwright tag (e.g. @smoke, @regression, @myinfo)'
        )
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Install Browsers') {
            steps {
                bat 'npx playwright install'
            }
        }

        stage('Run Tests') {
            steps {
                bat "npx playwright test --grep \"${params.TAG}\""
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'playwright-report/**/*', allowEmptyArchive: true
        }
    }
}