pipeline {
    agent any

    tools {
        nodejs "NodeJS"  // Add NodeJS tool in Jenkins (Manage Jenkins → Global Tool Configuration)
    }

    stages {
        stage('Checkout Code') {
            steps {
                echo 'Cloning Node.js repository...'
                git branch: 'main', url: 'https://github.com/Vaishnavisousuddi/02-nodejs-ci-pipeline.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing dependencies...'
                sh 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                echo 'Running Mocha tests...'
                sh 'npm test'
            }
        }

        stage('Build App') {
            steps {
                echo 'Running build command (if defined)...'
                sh 'npm run build || echo "No build step defined"'
            }
        }

        stage('Archive Artifacts') {
            steps {
                echo 'Archiving project files...'
                archiveArtifacts artifacts: '**/*.js', fingerprint: true
            }
        }
    }

    post {
        success {
            echo '✅ Node.js pipeline completed successfully!'
        }
        failure {
            echo '❌ Build failed. Check logs.'
        }
    }
}
