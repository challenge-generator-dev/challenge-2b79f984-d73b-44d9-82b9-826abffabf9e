output "table_name" {
  description = "Nombre de la tabla DynamoDB que almacena las órdenes."
  value       = aws_dynamodb_table.orders.name
}

output "table_arn" {
  description = "ARN de la tabla DynamoDB de órdenes."
  value       = aws_dynamodb_table.orders.arn
}

output "table_id" {
  description = "Identificador asignado por AWS a la tabla de órdenes."
  value       = aws_dynamodb_table.orders.id
}

output "orders_table_name" {
  description = "Nombre de la tabla de pedidos para consumo desde el módulo raíz."
  value       = aws_dynamodb_table.orders.name
}

output "orders_table_arn" {
  description = "ARN de la tabla de pedidos para consumo desde el módulo raíz."
  value       = aws_dynamodb_table.orders.arn
}

output "dynamodb_table_name" {
  description = "Nombre de la tabla DynamoDB expuesto con una denominación explícita."
  value       = aws_dynamodb_table.orders.name
}

output "dynamodb_table_arn" {
  description = "ARN de la tabla DynamoDB expuesto con una denominación explícita."
  value       = aws_dynamodb_table.orders.arn
}

output "policy_arn" {
  description = "ARN de la política IAM de acceso a la tabla de órdenes."
  value       = aws_iam_policy.orders_dynamodb.arn
}

output "policy_name" {
  description = "Nombre de la política IAM de acceso a la tabla de órdenes."
  value       = aws_iam_policy.orders_dynamodb.name
}

output "policy_id" {
  description = "Identificador de la política IAM de acceso a la tabla."
  value       = aws_iam_policy.orders_dynamodb.id
}

output "iam_policy_arn" {
  description = "ARN de la política IAM que debe asociarse al rol de ejecución del servicio."
  value       = aws_iam_policy.orders_dynamodb.arn
}

output "iam_policy_name" {
  description = "Nombre de la política IAM que debe asociarse al rol de ejecución."
  value       = aws_iam_policy.orders_dynamodb.name
}

output "dynamodb_policy_arn" {
  description = "ARN de la política de mínimo privilegio para DynamoDB."
  value       = aws_iam_policy.orders_dynamodb.arn
}

output "dynamodb_policy_document" {
  description = "Documento JSON de la política para revisión o integración con otros módulos."
  value       = data.aws_iam_policy_document.orders_dynamodb.json
}