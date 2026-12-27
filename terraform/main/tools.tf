data "aws_ssm_parameter" "ubuntu" {
  name = "/aws/service/canonical/ubuntu/server/24.04/stable/current/amd64/hvm/ebs-gp3/ami-id"
}

resource "aws_security_group" "tools" {
  name   = "${var.name}-tools"
  vpc_id = module.vpc.vpc_id

  dynamic "ingress" {
    for_each = [22, 8080, 8081, 9000]
    content {
      from_port   = ingress.value
      to_port     = ingress.value
      protocol    = "tcp"
      cidr_blocks = [var.my_ip_cidr]
    }
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_iam_role" "tools" {
  name = "${var.name}-tools"
  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Action    = "sts:AssumeRole"
      Principal = { Service = "ec2.amazonaws.com" }
    }]
  })
}

resource "aws_iam_role_policy_attachment" "tools_ecr" {
  role       = aws_iam_role.tools.name
  policy_arn = "arn:aws:iam::aws:policy/AmazonEC2ContainerRegistryPowerUser"
}

resource "aws_iam_instance_profile" "tools" {
  name = "${var.name}-tools"
  role = aws_iam_role.tools.name
}

resource "aws_instance" "tools" {
  ami                         = data.aws_ssm_parameter.ubuntu.insecure_value
  instance_type               = "t3.xlarge"
  subnet_id                   = module.vpc.public_subnets[0]
  associate_public_ip_address = true
  vpc_security_group_ids      = [aws_security_group.tools.id, aws_security_group.github_hooks.id]
  iam_instance_profile        = aws_iam_instance_profile.tools.name
  key_name                    = var.key_name

  metadata_options {
    http_tokens                 = "required"
    http_put_response_hop_limit = 2 # lets containers use the instance role
  }

  root_block_device {
    volume_size = 60
    volume_type = "gp3"
    encrypted   = true
  }

  tags = { Name = "${var.name}-tools" }

  lifecycle {
    ignore_changes = [ami]
  }
}
