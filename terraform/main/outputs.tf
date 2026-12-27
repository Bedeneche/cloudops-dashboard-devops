output "tools_public_ip" {
  value = aws_instance.tools.public_ip
}

output "cluster_name" {
  value = module.eks.cluster_name
}

output "ecr_urls" {
  value = { for k, r in aws_ecr_repository.app : k => r.repository_url }
}
