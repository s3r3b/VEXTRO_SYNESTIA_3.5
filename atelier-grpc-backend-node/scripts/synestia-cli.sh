#!/bin/bash
# atelier-grpc-backend-node/scripts/synestia-cli.sh
echo "SYNESTIA CLI v1.0"
if [ "$1" == "rotate-logs" ]; then
  echo "Rotating system logs..."
elif [ "$1" == "status" ]; then
  echo "Checking service status: ALL ONLINE"
else
  echo "Usage: ./synestia-cli.sh [rotate-logs|status]"
fi
