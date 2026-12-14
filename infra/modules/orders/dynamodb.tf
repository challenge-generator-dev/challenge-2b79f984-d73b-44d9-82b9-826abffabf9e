# La clave de partición id y el modo bajo demanda soportan el CRUD sin capacidad provisionada.
resource "aws_dynamodb_table" "orders" {
  name         = local.table_identifier
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "id"
  table_class  = "STANDARD"

  deletion_protection_enabled = contains(["prod", "production"], var.environment)

  attribute {
    name = "id"
    type = "S"
  }

  point_in_time_recovery {
    enabled = true
  }

  server_side_encryption {
    enabled = true
  }

  timeouts {
    create = "10m"
    update = "10m"
    delete = "10m"
  }

  tags = merge(
    local.common_tags,
    {
      Name = local.table_identifier
    }
  )
}