# CloudOps Dashboard

**AWS Cloud Infrastructure and DevOps Automation Platform**

My final project for Tech365 DevOps training: a three-tier web application taken from a local build to an automated deployment on Amazon EKS.

**Author:** Bede Chinecherem Chukwude
**Credit:** the application is adapted from the CloudOps Dashboard project by Mahek Gupta.

## What it does

Users register, create a project and view the EC2 instances in a chosen AWS region. The backend reads them through a read-only IAM role, so no access keys are stored in the code.

## Pipeline

```mermaid
flowchart LR
  A[git push] --> B[GitHub webhook]
  B --> C[Jenkins]
  C --> D[Gitleaks]
  D --> E[Lint and build]
  E --> F[SonarQube gate]
  F --> G[Nexus]
  G --> H[Docker build]
  H --> I[Trivy]
  I --> J[Amazon ECR]
  J --> K[Manifest commit]
  K --> L[Argo CD]
  L --> M[Amazon EKS]
  M --> N[Prometheus and Grafana]
```

## Tools

| Area | Tools |
|---|---|
| Application | React, Node.js, Express, PostgreSQL |
| Containers | Docker, Docker Compose |
| Infrastructure | Terraform (S3 remote state), AWS VPC, EKS, ECR, EC2 |
| Configuration | Ansible |
| CI | Jenkins, GitHub webhooks |
| Quality and security | SonarQube, Trivy, Gitleaks |
| Artifacts | Nexus Repository, Amazon ECR |
| CD | Argo CD (GitOps) |
| Monitoring | Prometheus, Grafana |

## Repository layout

```
backend/     frontend/    compose.yaml    Jenkinsfile
terraform/   ansible/     tools/          k8s/
argocd/      monitoring/  docs/
```

## Screenshots

### The application
Live EC2 data, read through the backend's IAM role.

![CloudOps infrastructure page listing three running EC2 instances](docs/screenshots/13-app-ec2.png)

### Continuous integration
The GitHub webhook starts a build on every push.

![GitHub webhook with a successful delivery](docs/screenshots/01-github-webhook.png)

![Jenkins pipeline with all stages passing](docs/screenshots/02-jenkins-pipeline-green.png)

### Security gate in action
In build #2, Trivy blocked the backend image because of a critical vulnerability in the npm copy bundled with the base image. Removing npm from the runtime image fixed it.

![Jenkins build history showing Trivy stopping build 2](docs/screenshots/03-jenkins-trivy-gate.png)

### Code quality
The quality gate passed. SonarQube still reports 1 security issue and 3 reliability issues to fix, and there is no test coverage yet.

![SonarQube quality gate passed](docs/screenshots/14-sonarqube-passed.png)

### Artifacts and images
![Nexus artifacts](docs/screenshots/04-nexus-artifacts.png)

![Backend images in Amazon ECR](docs/screenshots/05-ecr-backend.png)

![Frontend images in Amazon ECR](docs/screenshots/06-ecr-frontend.png)

### AWS infrastructure
![Active EKS cluster](docs/screenshots/07-eks-cluster.png)

![Running EC2 instances](docs/screenshots/08-ec2-instances.png)

### Deployment
![Argo CD application, synced and healthy](docs/screenshots/09-argocd-tree.png)

![Running pods and services](docs/screenshots/10-kubectl-pods.png)

### Monitoring
![Grafana dashboard for the cloudops namespace](docs/screenshots/11-grafana-dashboard.png)

![Prometheus alert rule groups, including cloudops](docs/screenshots/12-grafana-alert-rules.png)

## Run locally

Create a `.env` file in the project root with `DB_NAME`, `DB_USER`, `DB_PASSWORD` and `JWT_SECRET`, then:

```bash
docker compose up -d --build
```

Open http://localhost:8080. The EC2 page needs AWS credentials, which the local setup does not provide.

## Deploy to AWS

Follow [docs/RUNBOOK.md](docs/RUNBOOK.md). The resources cost money while they run, so tear them down afterwards.

## Challenges solved

- Docker Desktop engine returning errors on Windows.
- A missing `location` block that broke the Nginx configuration.
- A Terraform `depends_on` that caused an "Invalid count argument" error.
- A SonarQube project key that clashed only by letter case.
- A vulnerable package in the base image, caught by Trivy.
- A GitHub token without write access, which blocked the GitOps commit.

## Limitations and next steps

- No automated tests yet, and the open SonarQube issues need fixing.
- The demo uses HTTP, limited to approved IP addresses. HTTPS with a domain is next.
- PostgreSQL runs as a single pod, without backups.
- SonarQube uses its embedded evaluation database.
- Monitoring covers the cluster and pods; the API does not yet expose its own metrics.
