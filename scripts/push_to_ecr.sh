#!/bin/bash

: '
push-to-ecr.sh - Script to build, tag, and push the knead-backend Docker image to AWS ECR.

Usage:
  ./push-to-ecr.sh <image-tag>

Arguments:
  <image-tag>   Tag for the Docker image to push (e.g. dev-001, staging-123)

Example:
  ./push-to-ecr.sh dev-001

Prerequisites:
  - Docker installed and running locally
  - AWS CLI installed and configured (aws configure)
  - ECR repository created (knead/backend)
  - IAM permissions to access ECR

This script:
  1. Authenticates Docker to AWS ECR
  2. Builds the Docker image locally
  3. Tags the image with the provided tag
  4. Pushes the image to your ECR repository

Note:
  Replace <aws_account_id> with your 12-digit AWS account ID before running.
'

if [ "$#" -ne 1 ]; then
  echo "Error: Missing image tag argument."
  echo "Usage: ./push-to-ecr.sh <image-tag>"
  exit 1
fi

IMAGE_TAG=$1
AWS_ACCOUNT_ID="<aws_account_id>"
AWS_REGION="us-east-1"
ECR_REPO="knead/backend"
IMAGE_NAME="knead-backend"

echo "Logging in to AWS ECR..."
aws ecr get-login-password --region $AWS_REGION | docker login --username AWS --password-stdin $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com
if [ $? -ne 0 ]; then
  echo "Failed to login to ECR."
  exit 1
fi

echo "Building Docker image '$IMAGE_NAME'..."
docker build -t $IMAGE_NAME .
if [ $? -ne 0 ]; then
  echo "Docker build failed."
  exit 1
fi

echo "Tagging image as $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/$ECR_REPO:$IMAGE_TAG"
docker tag $IMAGE_NAME:latest $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/$ECR_REPO:$IMAGE_TAG

echo "Pushing image to ECR..."
docker push $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/$ECR_REPO:$IMAGE_TAG
if [ $? -ne 0 ]; then
  echo "Docker push failed."
  exit 1
fi

echo "Successfully pushed $IMAGE_NAME:$IMAGE_TAG to ECR."
