FROM jenkins/jenkins:lts-jdk21

USER root
RUN apt-get update && apt-get install -y curl unzip git && rm -rf /var/lib/apt/lists/*

COPY --from=docker:28-cli /usr/local/bin/docker /usr/local/bin/docker
COPY --from=docker:28-cli /usr/local/libexec/docker/cli-plugins /usr/local/libexec/docker/cli-plugins
# Pinned on purpose: some Trivy images were malicious in March 2026. Never use :latest
COPY --from=aquasec/trivy:0.76.2 /usr/local/bin/trivy /usr/local/bin/trivy
COPY --from=ghcr.io/gitleaks/gitleaks:v8.24.3 /usr/bin/gitleaks /usr/local/bin/gitleaks
COPY --from=node:22-bookworm-slim /usr/local/bin/node /usr/local/bin/node
COPY --from=node:22-bookworm-slim /usr/local/lib/node_modules /usr/local/lib/node_modules
RUN ln -s /usr/local/lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm \
 && ln -s /usr/local/lib/node_modules/npm/bin/npx-cli.js /usr/local/bin/npx

RUN curl -fsSL https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip -o /tmp/aws.zip \
 && unzip -q /tmp/aws.zip -d /tmp && /tmp/aws/install && rm -rf /tmp/aws*

USER jenkins
RUN jenkins-plugin-cli --plugins workflow-aggregator git credentials-binding sonar pipeline-stage-view timestamper
