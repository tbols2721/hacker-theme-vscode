# Build a label from the region
variable "region" {
  default = "us-east-1"
}

provider "aws" {
  region = var.region
}

resource "terraform_data" "report" {
  input = "report-${var.region}"
}
