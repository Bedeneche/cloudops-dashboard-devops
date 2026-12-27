# Runbook

Run commands from the repository root. Stop at the first error.

## 1. Prepare
- Add the lines in `gitignore-additions.txt` to `.gitignore`.
- `Copy-Item backend\schema.sql k8s\schema.sql`
- Put your public IP (/32) in `k8s/app.yaml` (loadBalancerSourceRanges).
- In `backend/server.js`, below `const app = express();`: `app.set('trust proxy', 1);`
- Scan before the first push: `docker run --rm -v "${PWD}:/repo" ghcr.io/gitleaks/gitleaks:v8.24.3 dir /repo`
  (it will flag your local .env files; make sure those are ignored by Git), then commit and push.

## 2. Infrastructure
    cd terraform\bootstrap
    terraform init
    terraform apply
    cd ..\main
    copy terraform.tfvars.example terraform.tfvars   # then edit it
    terraform init -backend-config="bucket=STATE_BUCKET"
    terraform apply

## 3. Tools server (run in your Ubuntu WSL, with Ansible installed)
    cp ansible/inventory.ini.example ansible/inventory.ini   # then edit it
    ansible-playbook -i ansible/inventory.ini ansible/playbook.yml

## 4. Configure the tools
- SonarQube (:9000): change the admin password, create a token, add a webhook
  `http://jenkins:8080/sonarqube-webhook/`.
- Nexus (:8081): set the admin password, create a **raw (hosted)** repo `cloudops-artifacts`.
- Jenkins (:8080): initial password:
  `sudo docker compose -f /opt/tools/compose.yaml exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword`
  - Credentials: `nexus` (username/password), `github-token` (username + token with repo write),
    and the Sonar token (secret text).
  - System: SonarQube server named `sonarqube`, URL `http://sonarqube:9000`.
  - Tools: SonarQube Scanner named `sonar-scanner`, install automatically.
  - New Pipeline job from SCM, script path `Jenkinsfile`, branch `main`.

## 5. Cluster
    aws eks update-kubeconfig --region us-east-1 --name cloudops
    kubectl create namespace cloudops
    kubectl -n cloudops create secret generic cloudops-secrets --from-literal=DB_NAME=cloudops --from-literal=DB_USER=cloudops_user --from-literal=DB_PASSWORD=CHOOSE --from-literal=JWT_SECRET=CHOOSE_LONG

## 6. First build, then Argo CD
Run the Jenkins job once (it pushes images and writes their tags into `k8s/`).

    helm repo add argo https://argoproj.github.io/argo-helm
    helm install argocd argo/argo-cd -n argocd --create-namespace
    kubectl apply -f argocd/application.yaml
    kubectl -n cloudops get svc frontend

A private GitHub repo must also be added to Argo CD with a token.

## 7. Monitoring
    helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
    helm install monitoring prometheus-community/kube-prometheus-stack -n monitoring --create-namespace
    kubectl apply -f monitoring/alerts.yaml
    kubectl -n monitoring port-forward svc/monitoring-grafana 3000:80

The Grafana admin password is in the `monitoring-grafana` secret.

## 8. Tear down (stops the charges)
    kubectl delete application cloudops -n argocd
    kubectl delete namespace cloudops      # removes the load balancer and volume claim
    # check the EC2 console: no leftover load balancer or volumes
    cd terraform\main
    terraform destroy
