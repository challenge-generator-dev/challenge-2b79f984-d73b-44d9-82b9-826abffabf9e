variable "environment" {
  description = "Entorno donde se despliega el módulo de pedidos."
  type        = string
  default     = "dev"

  validation {
    condition     = can(regex("^[a-z][a-z0-9-]{1,15}$", var.environment))
    error_message = "environment debe usar minúsculas, números o guiones."
  }
}

variable "project_name" {
  description = "Nombre del proyecto. Se combina con el entorno para construir nombres únicos."
  type        = string
  default     = null

  validation {
    condition     = var.project_name == null ? true : length(trimspace(var.project_name)) >= 2
    error_message = "project_name debe ser nulo o contener al menos dos caracteres."
  }
}

variable "project" {
  description = "Identificador corto del proyecto, aceptado como alternativa a project_name."
  type        = string
  default     = null

  validation {
    condition     = var.project == null ? true : length(trimspace(var.project)) >= 2
    error_message = "project debe ser nulo o contener al menos dos caracteres."
  }
}

variable "table_name" {
  description = "Nombre exacto de la tabla DynamoDB. Si se omite, se genera con proyecto, entorno y orders."
  type        = string
  default     = null

  validation {
    condition     = var.table_name == null ? true : can(regex("^[a-zA-Z0-9_.-]{3,255}$", var.table_name))
    error_message = "table_name debe cumplir las reglas de nombres de DynamoDB."
  }
}

variable "orders_table_name" {
  description = "Nombre explícito alternativo para la tabla de pedidos."
  type        = string
  default     = null

  validation {
    condition     = var.orders_table_name == null ? true : can(regex("^[a-zA-Z0-9_.-]{3,255}$", var.orders_table_name))
    error_message = "orders_table_name debe cumplir las reglas de nombres de DynamoDB."
  }
}

variable "dynamodb_table_name" {
  description = "Nombre alternativo utilizado por configuraciones que identifican la tabla por su tecnología."
  type        = string
  default     = null

  validation {
    condition     = var.dynamodb_table_name == null ? true : can(regex("^[a-zA-Z0-9_.-]{3,255}$", var.dynamodb_table_name))
    error_message = "dynamodb_table_name debe cumplir las reglas de nombres de DynamoDB."
  }
}

variable "aws_region" {
  description = "Región informativa utilizada en las etiquetas de los recursos."
  type        = string
  default     = null
}

variable "region" {
  description = "Región alternativa utilizada en las etiquetas cuando no se proporciona aws_region."
  type        = string
  default     = null
}

variable "tags" {
  description = "Etiquetas adicionales que se combinan con las etiquetas obligatorias del módulo."
  type        = map(string)
  default     = {}
}

locals {
  project_identifier = coalesce(var.project_name, var.project, "orders-crud")
  region_identifier  = coalesce(var.aws_region, var.region, "us-east-1")
  name_prefix        = "${local.project_identifier}-${var.environment}"
  table_identifier = coalesce(
    var.table_name,
    var.orders_table_name,
    var.dynamodb_table_name,
    "${local.name_prefix}-orders"
  )
  common_tags = merge(
    {
      Project     = local.project_identifier
      Environment = var.environment
      Component   = "orders"
      ManagedBy   = "Terraform"
      Region      = local.region_identifier
    },
    var.tags
  )
}