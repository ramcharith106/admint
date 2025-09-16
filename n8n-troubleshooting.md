# n8n Troubleshooting Guide for ADMINT

This guide helps you troubleshoot common issues with the n8n integration for ADMINT.

## Common Issues and Solutions

### 1. n8n Not Starting

**Symptoms**: Docker container fails to start or crashes shortly after starting.

**Solutions**:
- Check Docker logs: `docker logs admint-n8n`
- Verify port 5678 is not in use by another application
- Ensure you have proper permissions for the volume mounts
- Try restarting Docker: `docker-compose down && docker-compose up -d`

### 2. Webhook Not Receiving Data

**Symptoms**: Webhooks are not receiving data from the frontend.

**Solutions**:
- Verify the webhook URLs in your `.env` file match the n8n webhook paths
- Check CORS settings in n8n
- Ensure n8n is accessible from your frontend (network connectivity)
- Test webhooks directly with curl:
  ```bash
  curl -X POST http://localhost:5678/webhook/admint-campaign-generation \
    -H "Content-Type: application/json" \
    -d '{"action":"generate_campaign","data":{"businessName":"Test"}}'
  ```

### 3. API Credentials Issues

**Symptoms**: Workflows fail at API request nodes.

**Solutions**:
- Verify API keys are correct and not expired
- Check API rate limits
- Ensure proper permissions are set for each API
- Test API endpoints directly with curl or Postman
- Check n8n execution logs for specific error messages

### 4. Workflow Execution Errors

**Symptoms**: Workflows start but fail during execution.

**Solutions**:
- Check execution logs in n8n UI
- Verify JSON data structure matches what the workflow expects
- Test individual nodes by running them manually
- Add "Debug" nodes to inspect data at different points in the workflow

### 5. Image Generation Failures

**Symptoms**: Flux AI node fails to generate images.

**Solutions**:
- Verify Flux AI API key is valid
- Check if you've exceeded your Flux AI quota
- Ensure prompt is properly formatted
- Try a simpler prompt for testing

### 6. Social Media Posting Failures

**Symptoms**: Instagram/Facebook/WhatsApp posting fails.

**Solutions**:
- Verify access tokens are valid and not expired
- Check if tokens have the required permissions
- Ensure content meets platform guidelines
- Verify business account status
- Check rate limits for each platform

## Checking n8n Logs

```bash
# View logs
docker logs admint-n8n

# Follow logs in real-time
docker logs -f admint-n8n

# View last 100 lines
docker logs --tail 100 admint-n8n
```

## Restarting n8n

```bash
# Restart container
docker restart admint-n8n

# Full stop and start
docker-compose down
docker-compose up -d
```

## Accessing n8n Database

n8n stores its data in SQLite by default. To backup or inspect:

```bash
# Enter the container
docker exec -it admint-n8n /bin/sh

# Navigate to database location
cd /home/node/.n8n

# List files
ls -la

# Backup database
cp database.sqlite /tmp/
docker cp admint-n8n:/tmp/database.sqlite ./n8n-backup.sqlite
```

## Updating n8n

```bash
# Pull latest image
docker pull n8nio/n8n

# Restart with new image
docker-compose down
docker-compose up -d
```

## Resetting n8n

If you need to start fresh:

```bash
# Stop containers
docker-compose down

# Remove volume data (CAUTION: This deletes all workflows and credentials)
rm -rf n8n-data/*

# Start fresh
docker-compose up -d
```

## Getting Help

If you're still experiencing issues:

1. Check the [n8n documentation](https://docs.n8n.io/)
2. Visit the [n8n community forum](https://community.n8n.io/)
3. Contact ADMINT support at support@admint.in