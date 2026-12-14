# Documento de mínimo privilegio: únicamente las cuatro operaciones usadas por el repositorio.
data "aws_iam_policy_document" "orders_dynamodb" {
  statement {
    sid    = "OrdersTableItemCrud"
    effect = "Allow"

    actions = [
      "dynamodb:GetItem",
      "dynamodb:PutItem",
      "dynamodb:UpdateItem",
      "dynamodb:DeleteItem"
    ]

    resources = [
      aws_dynamodb_table.orders.arn
    ]
  }
}

resource "aws_iam_policy" "orders_dynamodb" {
  name        = "${local.name_prefix}-orders-dynamodb"
  path        = "/service/"
  description = "Permite al servicio de órdenes ejecutar operaciones CRUD sobre los ítems de su tabla DynamoDB."
  policy      = data.aws_iam_policy_document.orders_dynamodb.json

  tags = merge(
    local.common_tags,
    {
      Name = "${local.name_prefix}-orders-dynamodb"
    }
  )
}