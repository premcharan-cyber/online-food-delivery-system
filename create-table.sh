#!/usr/bin/env bash
set -euo pipefail
aws dynamodb create-table \
  --table-name FoodExpressOrders \
  --attribute-definitions AttributeName=order_id,AttributeType=S \
  --key-schema AttributeName=order_id,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST \
  --region ap-south-1
