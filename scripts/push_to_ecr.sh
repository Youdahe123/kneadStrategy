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

set -euo pipefail

if [ "$#" -ne 1 ]; then
  echo "Error: Missing image tag argument."
  echo "Usage: ./push-to-ecr.sh <image-tag>"
  exit 1
fi

IMAGE_TAG=$1
AWS_ACCOUNT_ID="SET THIS TO YOUR AWS ID "
AWS_REGION="us-east-1"
ECR_REPO="knead/backend"
LOCAL_IMAGE_NAME="engine"
ECR_IMAGE_URI="$AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/$ECR_REPO:$IMAGE_TAG"

echo "Authenticating Docker to AWS ECR..."

# Disable Docker credential helpers
export DOCKER_CONFIG=$(mktemp -d)


aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin $AWS_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com

echo "Building Docker image locally with tag: $LOCAL_IMAGE_NAME:latest ..."
docker build --no-cache -t "$LOCAL_IMAGE_NAME:latest" .

echo "Tagging local image as $ECR_IMAGE_URI ..."
docker tag "$LOCAL_IMAGE_NAME:latest" "$ECR_IMAGE_URI"

echo "Pushing image $ECR_IMAGE_URI to ECR..."
docker push "$ECR_IMAGE_URI"

echo "Success! Image pushed: $ECR_IMAGE_URI"
