data "http" "github_meta" {
  url = "https://api.github.com/meta"
}

resource "aws_security_group" "github_hooks" {
  name   = "${var.name}-github-hooks"
  vpc_id = module.vpc.vpc_id

  ingress {
    from_port   = 8080
    to_port     = 8080
    protocol    = "tcp"
    cidr_blocks = [for c in jsondecode(data.http.github_meta.response_body).hooks : c if !strcontains(c, ":")]
  }
}
