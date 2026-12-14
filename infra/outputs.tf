# Salidas del entorno raiz. Los consumidores de infraestructura, como el
# pipeline de despliegue o la configuracion del servicio, deben tomar estos
# valores en lugar de reconstruir nombres o ARN por convencion.

output "orders_table_name" {
  description = "Nombre de la tabla DynamoDB creada por el modulo de pedidos para el entorno actual."
  value       = module.orders.orders_table_name
}

output "orders_table_arn" {
  description = "ARN completo de la tabla de pedidos, apto para referencias IAM y configuracion del runtime."
  value       = module.orders.orders_table_arn
}

output "orders_iam_policy_arn" {
  description = "ARN de la politica de minimo privilegio que concede al servicio las operaciones CRUD requeridas sobre la tabla."
  value       = module.orders.iam_policy_arn
}

output "orders_runtime_configuration" {
  description = "Conjunto consolidado de valores que la aplicacion necesita para localizar la tabla y recibir permisos."
  value = {
    table_name   = module.orders.orders_table_name
    table_arn    = module.orders.orders_table_arn
    iam_policy   = module.orders.iam_policy_arn
    aws_region   = var.aws_region
    environment  = local.environment_name
    project_name = var.project_name
  }
}