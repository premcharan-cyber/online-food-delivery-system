BTW It was still under development em project raa nayana
# FoodExpress — Online Food Ordering Website

A responsive student project with a Flask/Python backend and HTML/CSS/JavaScript frontend. It supports **local mode out of the box** and optional **Amazon DynamoDB mode**. EC2 is the deployment host and IAM supplies the instance permissions.

## Quick start on Windows (no AWS account required for local preview)

1. Extract the ZIP file.
2. Double-click `start-windows.bat`.
3. Wait for the packages to install and Flask to start.
4. Open **http://127.0.0.1:5000** in the same computer.
5. Keep the black terminal window open while using the website.

If Windows asks which app to use, right-click the `.bat` file and choose **Open**. You can also run these commands in PowerShell from this folder:

```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe app.py
```

The default `FOODEXPRESS_STORAGE=local` mode saves demo orders to `foodexpress.db` in this project folder. This is why the website can place orders without AWS credentials. The local address is only accessible on the computer running the app; it is not a public internet link.

## Connect Amazon DynamoDB

1. Install and configure AWS CLI for an AWS account you are authorized to use.
2. Create the DynamoDB table:

```powershell
aws configure
aws dynamodb create-table --table-name FoodExpressOrders --attribute-definitions AttributeName=order_id,AttributeType=S --key-schema AttributeName=order_id,KeyType=HASH --billing-mode PAY_PER_REQUEST --region ap-south-1
```

3. Set the app to DynamoDB mode in the same PowerShell window before starting it:

```powershell
$env:FOODEXPRESS_STORAGE="dynamodb"
$env:AWS_REGION="ap-south-1"
$env:ORDERS_TABLE="FoodExpressOrders"
.\.venv\Scripts\python.exe app.py
```

The AWS identity used locally needs `dynamodb:PutItem` permission on the table. For EC2, attach an instance profile/IAM role with the policy in `iam-policy.json` after replacing `YOUR_ACCOUNT_ID` with your own account ID. Do not put AWS access keys in source files or frontend code.

## Deploy on EC2 for a public website

A public website URL does **not** exist until you deploy this project to an EC2 instance (or another hosting service). The local URL `http://127.0.0.1:5000` is not public. For an EC2 deployment, configure an EC2 instance, attach the least-privilege IAM role, install Python and Nginx, run the app with Gunicorn behind Nginx, and configure HTTPS and a domain for a real public site. Never expose Flask's development server directly as a production service.

## Features

- Responsive food menu with six sample dishes
- Add to cart, remove items and quantity controls
- Client-side cart totals and server-side price calculation
- Customer name, phone number and delivery address form
- Order validation and confirmation reference
- Local SQLite storage for immediate demo use
- Optional DynamoDB storage for AWS integration
- `/health` endpoint for a basic server check

## Project limitations

This is a learning/demo ordering website. It does not process payments, authenticate customers, dispatch drivers, send SMS/email, or provide live delivery tracking. Use fictional/test customer data for demos. Add HTTPS, authentication, privacy controls, abuse protection, monitoring and backups before accepting real customer orders.
