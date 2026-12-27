pipeline {
  agent any
  options { disableConcurrentBuilds(); timestamps() }
  environment {
    AWS_REGION = 'us-east-1'
  }
  stages {
    stage('Secret scan') {
      steps { sh 'gitleaks git . --redact --verbose' }
    }
    stage('Install, lint, build') {
      steps {
        sh 'cd backend && npm ci && node --check server.js'
        sh 'cd frontend && npm ci && npm run lint && npm run build'
      }
    }
    stage('SonarQube') {
      steps {
        withSonarQubeEnv('sonarqube') {
          sh "${tool 'sonar-scanner'}/bin/sonar-scanner"
        }
        timeout(time: 10, unit: 'MINUTES') {
          waitForQualityGate abortPipeline: true
        }
      }
    }
    stage('Artifact to Nexus') {
      steps {
        script { env.TAG = "${env.BUILD_NUMBER}-${env.GIT_COMMIT.take(7)}" }
        sh 'tar -czf cloudops-$TAG.tar.gz --exclude=node_modules --exclude=.env backend frontend/dist'
        withCredentials([usernamePassword(credentialsId: 'nexus', usernameVariable: 'U', passwordVariable: 'P')]) {
          sh 'curl -fsS -u "$U:$P" --upload-file cloudops-$TAG.tar.gz http://nexus:8081/repository/cloudops-artifacts/cloudops-$TAG.tar.gz'
        }
      }
    }
    stage('Build images') {
      steps {
        script {
          def account = sh(script: 'aws sts get-caller-identity --query Account --output text', returnStdout: true).trim()
          env.REGISTRY = "${account}.dkr.ecr.${env.AWS_REGION}.amazonaws.com"
        }
        sh 'docker build -t $REGISTRY/cloudops-backend:$TAG backend'
        sh 'docker build -t $REGISTRY/cloudops-frontend:$TAG frontend'
      }
    }
    stage('Trivy scan') {
      steps {
        sh 'trivy image --exit-code 1 --severity CRITICAL --ignore-unfixed $REGISTRY/cloudops-backend:$TAG'
        sh 'trivy image --exit-code 1 --severity CRITICAL --ignore-unfixed $REGISTRY/cloudops-frontend:$TAG'
      }
    }
    stage('Push to ECR') {
      steps {
        sh 'aws ecr get-login-password --region $AWS_REGION | docker login --username AWS --password-stdin $REGISTRY'
        sh 'docker push $REGISTRY/cloudops-backend:$TAG'
        sh 'docker push $REGISTRY/cloudops-frontend:$TAG'
      }
    }
    stage('Update GitOps manifests') {
      steps {
        sh '''
          sed -i "s|newName: .*cloudops-backend|newName: $REGISTRY/cloudops-backend|" k8s/kustomization.yaml
          sed -i "s|newName: .*cloudops-frontend|newName: $REGISTRY/cloudops-frontend|" k8s/kustomization.yaml
          sed -i "s|newTag: .*|newTag: \\"$TAG\\"|" k8s/kustomization.yaml
          git config user.name jenkins
          git config user.email jenkins@cloudops.local
          git commit -am "deploy: $TAG"
        '''
        withCredentials([usernamePassword(credentialsId: 'github-token', usernameVariable: 'U', passwordVariable: 'T')]) {
          sh 'git push https://$U:$T@github.com/Bedeneche/cloudops-dashboard-devops.git HEAD:main'
        }
      }
    }
  }
}
