# Infraestructura de ordenes en AWS

Este directorio define la infraestructura minima del CRUD de ordenes: una tabla DynamoDB bajo demanda y una politica IAM de minimo privilegio que el servicio necesita para operar sobre ella. No contiene codigo de la API ni secretos.

## Estructura

- versions.tf fija Terraform 1.9.x y el AWS Provider 5.100.0.
- providers.tf configura el proveedor en us-east-1.
- variables.tf declara las entradas del modulo raiz.
- main.tf invoca el modulo reutilizable modules/orders.
- outputs.tf expone los valores que consumen otros componentes.
- modules/orders/dynamodb.tf define la tabla con id como clave de particion y modo PAY_PER_REQUEST.
- modules/orders/iam.tf define la politica limitada a las operaciones usadas por el repositorio.
- modules/orders/variables.tf y outputs.tf contienen el contrato del modulo.
- environments/dev/terraform.tfvars asigna los valores del ambiente de desarrollo.

## Requisitos

- Terraform 1.9 o superior dentro del rango declarado en versions.tf.
- Credenciales de AWS disponibles mediante la cadena estandar del proveedor: perfil local, variables de entorno o rol asignado. Nunca se escriben access keys, account IDs ni secretos en los archivos tfvars.
- Permisos para crear y destruir la tabla DynamoDB y la politica IAM del laboratorio.

## Configuracion

El archivo environments/dev/terraform.tfvars define region informativa, proyecto, entorno y nombre fisico de la tabla. La region efectiva de los recursos es la de providers.tf; si se cambia de region hay que actualizar ambos puntos para que las etiquetas sigan siendo coherentes. El nombre de tabla incluye proyecto y entorno para evitar colisiones en una cuenta compartida.

## Uso

Desde la raiz del repositorio:

    terraform init
    terraform fmt -check
    terraform validate
    terraform plan -var-file="environments/dev/terraform.tfvars"
    terraform apply -var-file="environments/dev/terraform.tfvars"

Para retirar los recursos del laboratorio:

    terraform destroy -var-file="environments/dev/terraform.tfvars"

Revisa siempre el plan antes de aplicar. Un cambio de nombre de tabla puede reemplazar el recurso y eliminar los datos existentes en el ambiente.

## Salidas e integracion

Los outputs principales son el nombre y ARN de la tabla, y el ARN o nombre de la politica IAM. El servicio de ordenes recibe el nombre de la tabla por configuracion de entorno, y su rol de ejecucion debe tener asociada la politica generada. No se entregan credenciales estaticas a la aplicacion.

## Estado y operacion

El estado local es aceptable solo para el laboratorio. No versiones .terraform, terraform.tfstate ni sus copias de respaldo. Para trabajo en equipo, migra el estado a un backend remoto cifrado, con bloqueo y control de acceso; conserva el mismo modulo y cambia unicamente la configuracion de backend. Antes de promover a otro ambiente, crea su propio tfvars y revisa etiquetas, nombres y politica resultante.