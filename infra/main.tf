# El entorno raiz solo compone el modulo reutilizable: la definicion de la
# tabla y de la politica IAM permanece encapsulada en modules/orders.
locals {
  environment_name = lower(trimspace(var.environment))

  resource_tags = {
    Project     = var.project_name
    Environment = local.environment_name
    Component   = "orders"
    ManagedBy   = "Terraform"
    Region      = var.aws_region
  }
}

module "orders" {
  source = "./modules/orders"

  aws_region   = var.aws_region
  environment  = local.environment_name
  project_name = var.project_name
  table_name   = var.table_name

  tags = local.resource_tags
}

check "orders_environment_configuration" {
  assert {
    condition     = length(trimspace(var.project_name)) >= 2
    error_message = "project_name debe contener al menos dos caracteres para identificar los recursos."
  }

  assert {
    condition     = can(regex("^[a-z][a-z0-9-]{1,15}$", local.environment_name))
    error_message = "environment debe iniciar con una letra y usar solo minusculas, numeros o guiones."
  }

  assert {
    condition     = length(trimspace(var.aws_region)) > 0
    error_message = "aws_region no puede estar vacia; el proveedor y las etiquetas requieren una region."
  }
}