# CloudOps Dashboard

### AWS Cloud Infrastructure & DevOps Automation Platform

CloudOps Dashboard is a cloud operations and DevOps engineering project
designed to bring application infrastructure, deployment workflows,
container management, security and observability into one platform.

This project combines a React frontend, Node.js API and PostgreSQL
database with an AWS-based infrastructure and automation implementation.

## Project objectives

- Provision AWS infrastructure using Terraform.
- Establish reusable and secure infrastructure configurations.
- Build CI/CD workflows with Jenkins.
- Perform code quality analysis with SonarQube.
- Scan source code and container images with Trivy.
- Build and store container images using Docker and Amazon ECR.
- Deploy workloads to Amazon EKS.
- Implement GitOps delivery using Argo CD.
- Monitor infrastructure and applications using Prometheus and Grafana.

## Application technology

| Component | Technology |
|---|---|
| Frontend | React, Vite, JavaScript |
| Backend | Node.js, Express |
| Database | PostgreSQL |
| Authentication | JWT |
| Cloud integration | AWS SDK |
| Infrastructure as Code | Terraform |
| Containerisation | Docker |
| CI/CD | Jenkins |
| Code quality | SonarQube |
| Vulnerability scanning | Trivy |
| Container registry | Amazon ECR |
| Orchestration | Kubernetes, Amazon EKS |
| GitOps | Argo CD |
| Monitoring | Prometheus, Grafana |

## Application capabilities

| Module | Description | Status |
|---|---|---|
| Authentication | User registration and login | Existing functionality |
| Project workspace | Project configuration and details | Existing functionality |
| AWS infrastructure | EC2 instance visibility | Existing functionality |
| Deployment | Deployment management | Planned integration |
| CI/CD pipeline | Automated build and delivery | Planned integration |
| Container registry | Image management with ECR | Planned integration |
| Kubernetes | EKS workload visibility | Planned integration |
| GitOps | Argo CD integration | Planned integration |
| Security | Code and image scanning | Planned integration |
| Observability | Prometheus and Grafana | Planned integration |

Status will be updated as each component is implemented and validated.

## Repository structure

The repository will progressively include:

- `frontend/` — React application.
- `backend/` — Express API.
- `terraform/` — Infrastructure provisioning and state bootstrap.
- `jenkins/` — CI/CD pipeline definitions.
- `kubernetes/` — Kubernetes manifests.
- `argocd/` — GitOps application configuration.
- `monitoring/` — Prometheus and Grafana configuration.
- `docs/` — Architecture, setup, security and deployment documentation.

## Development approach

The project is being developed incrementally:

1. Review and customise the existing application.
2. Validate frontend, backend and database functionality.
3. Implement and test Docker configurations.
4. Build Terraform infrastructure and remote state configuration.
5. Implement CI/CD and security scanning.
6. Deploy application workloads to Amazon EKS.
7. Configure Argo CD GitOps delivery.
8. Implement Prometheus and Grafana monitoring.
9. Document and validate the complete solution.

## Security principles

- Do not commit AWS access keys, passwords or secrets.
- Use IAM roles and least-privilege permissions.
- Keep application secrets outside source code.
- Scan source code and container images.
- Use immutable image tags for deployments.
- Protect Terraform state and its access permissions.

## Project scope

This is a hands-on DevOps and cloud engineering portfolio project.
Features will only be described as implemented after they have been
configured and tested. It is not represented as a production-certified
cloud management service.

## Credits and attribution

The initial application structure and implementation were derived
from the public CloudOps Dashboard project by **Mahek Gupta**:

https://github.com/Mahek-319/cloudops-dashboard

This repository is an independently customised and extended DevOps
implementation. Original contributions are acknowledged, and subsequent
infrastructure, automation and application changes will be documented
as this project develops.

---

**CloudOps Dashboard**  
AWS Cloud Infrastructure & DevOps Automation Platform
