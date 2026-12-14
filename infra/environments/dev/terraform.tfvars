# Valores del entorno de desarrollo para el modulo raiz de infraestructura de ordenes.
# Este archivo no crea recursos: unicamente asigna las variables declaradas en variables.tf.
# Las credenciales de AWS no se definen aqui; se resuelven con la cadena del proveedor
# (perfil local, variables de entorno o rol de ejecucion) antes de ejecutar el plan.

# Region informativa usada en las etiquetas. Debe coincidir con la region configurada
# en providers.tf, que es la que realmente determina donde se crean los recursos.
aws_region = "us-east-1"
region     = "us-east-1"

# Identificadores logicos del proyecto y del ambiente. Se combinan en el modulo
# para construir prefijos y etiquetas consistentes sin repetir nombres por recurso.
environment  = "dev"
project_name = "orders-crud"
project      = "orders-crud"

# Nombre fisico de la tabla para desarrollo. Incluye proyecto y entorno para evitar
# colisiones cuando varias personas despliegan en la misma cuenta de laboratorio.
# Debe cumplir el patron de DynamoDB: letras, numeros, guion, guion bajo o punto.
table_name        = "orders-crud-dev-orders"
orders_table_name = "orders-crud-dev-orders"

# Uso esperado desde la raiz del repositorio:
# terraform plan -var-file="environments/dev/terraform.tfvars"
# terraform apply -var-file="environments/dev/terraform.tfvars"