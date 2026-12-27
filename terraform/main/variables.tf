variable "region" {
  type    = string
  default = "us-east-1"
}

variable "name" {
  type    = string
  default = "cloudops"
}

variable "kubernetes_version" {
  type    = string
  default = "1.36"
}

variable "my_ip_cidr" {
  type        = string
  description = "Your public IP with /32"
}

variable "key_name" {
  type        = string
  description = "Existing EC2 key pair name in the region"
}
