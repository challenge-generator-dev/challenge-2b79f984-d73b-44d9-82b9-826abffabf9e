variable "aws_region" {
  description = "Región de AWS donde se despliegan los recursos de órdenes."
  type        = string
  default     = "us-east-1"

  validation {
    condition     = can(regex("^[a-z]{2}(-[a-z]+)+-[0-9]$", var.aws_region))
    error_message = "aws_region debe tener un formato válido, por ejemplo us-east-1."
  }
}

variable "region" {
  description = "Región utilizada por la configuración del entorno cuando se referencia con este nombre."
  type        = string
  default     = "us-east-1"

  validation {
    condition     = can(regex("^[a-z]{2}(-[a-z]+)+-[0-9]$", var.region))
    error_message = "region debe tener un formato válido, por ejemplo us-east-1."
  }
}

variable "environment" {
  description = "Entorno de despliegue. Se utiliza en nombres y etiquetas para aislar recursos."
  type        = string
  default     = "dev"

  validation {
    condition     = can(regex("^[a-z][a-z0-9-]{1,15}$", var.environment))
    error_message = "environment debe usar minúsculas, números o guiones, con una longitud de 2 a 16 caracteres."
  }
}

variable "project_name" {
  description = "Nombre del proyecto utilizado como prefijo en los recursos de pedidos."
  type        = string
  default     = "orders-crud"

  validation {
    condition     = length(trimspace(var.project_name)) >= 2
    error_message = "project_name debe contener al menos dos caracteres."
  }
}

variable "project" {
  description = "Identificador del proyecto para configuraciones que utilizan el nombre corto de entrada."
  type        = string
  default     = "orders-crud"

  validation {
    condition     = length(trimspace(var.project)) >= 2
    error_message = "project debe contener al menos dos caracteres."
  }
}

variable "table_name" {
  description = "Nombre de la tabla de órdenes. Puede ser un nombre completo o el sufijo usado por el módulo."
  type        = string
  default     = "orders"

  validation {
    condition     = can(regex("^[a-zA-Z0-9_.-]{3,255}$", var.table_name))
    error_message = "table_name solo admite letras, números, punto, guion y guion bajo, con una longitud de 3 a 255 caracteres."
  }
}

variable "orders_table_name" {
  description = "Nombre explícito de la tabla de pedidos para la configuración del entorno."
  type        = string
  default     = "orders"

  validation {
    condition     = can(regex("^[a-zA-Z0-9_.-]{3,255}$", var.orders_table_name))
    error_message = "orders_table_name solo admite letras, números, punto, guion y guion bajo."
  }
}