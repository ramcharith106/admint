# n8n Production Deployment Guide for ADMINT

This guide covers how to deploy n8n in a production environment for ADMINT.

## Prerequisites

- A VPS or cloud server (minimum 2GB RAM, 1 CPU)
- Domain name with DNS configured
- Docker and Docker Compose installed
- Basic knowledge of Linux server administration

## Step 1: Server Setup

### Security Basics

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install essential packages
sudo apt install -y ufw curl git

# Configure firewall
sudo ufw allow ssh
sudo ufw allow http
sudo ufw allow https
sudo ufw enable
```

## Step 2: Install Docker and Docker Compose

```bash
# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Add your user to docker group
sudo usermod -aG docker $USER

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.3/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Verify installation
docker --version
docker-compose --version
```

## Step 3: Set Up SSL with Let's Encrypt

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d n8n.yourdomain.com
```

## Step 4: Create Production Docker Compose File

Create a file named `docker-compose.prod.yml`:

```yaml
version: '3.8'

services:
  n8n:
    image: n8nio/n8n
    container_name: admint-n8n-prod
    restart: always
    ports:
      - "5678:5678"
    environment:
      - N8N_BASIC_AUTH_ACTIVE=true
      - N8N_BASIC_AUTH_USER=admin
      - N8N_BASIC_AUTH_PASSWORD=your_very_secure_password
      - N8N_HOST=n8n.yourdomain.com
      - N8N_PORT=5678
      - N8N_PROTOCOL=https
      - WEBHOOK_URL=https://n8n.yourdomain.com/
      - GENERIC_TIMEZONE=Asia/Kolkata
      - N8N_ENCRYPTION_KEY=your-very-long-random-encryption-key
      - N8N_LOG_LEVEL=info
      - NODE_ENV=production
      - N8N_DIAGNOSTICS_ENABLED=false
      - N8N_HIRING_BANNER_ENABLED=false
      - N8N_PERSONALIZATION_ENABLED=false
      - N8N_TEMPLATES_ENABLED=false
      - N8N_TEMPLATES_HOST=https://api.n8n.io/
      - N8N_CORS_ORIGIN=https://yourdomain.com
      - EXECUTIONS_PROCESS=main
      - EXECUTIONS_MODE=regular
      - DB_TYPE=postgresdb
      - DB_POSTGRESDB_HOST=postgres
      - DB_POSTGRESDB_PORT=5432
      - DB_POSTGRESDB_DATABASE=n8n
      - DB_POSTGRESDB_USER=n8n
      - DB_POSTGRESDB_PASSWORD=your_secure_db_password
    volumes:
      - n8n_data:/home/node/.n8n
    networks:
      - n8n-network
    depends_on:
      - postgres

  postgres:
    image: postgres:14-alpine
    container_name: admint-postgres
    restart: always
    environment:
      - POSTGRES_USER=n8n
      - POSTGRES_PASSWORD=your_secure_db_password
      - POSTGRES_DB=n8n
      - POSTGRES_NON_ROOT_USER=n8n_non_root
      - POSTGRES_NON_ROOT_PASSWORD=your_secure_non_root_password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    networks:
      - n8n-network

  nginx:
    image: nginx:alpine
    container_name: admint-nginx
    restart: always
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/conf.d:/etc/nginx/conf.d
      - ./nginx/ssl:/etc/nginx/ssl
      - ./nginx/logs:/var/log/nginx
    networks:
      - n8n-network
    depends_on:
      - n8n

volumes:
  n8n_data:
  postgres_data:

networks:
  n8n-network:
    driver: bridge
```

## Step 5: Configure Nginx as Reverse Proxy

Create the Nginx configuration directory:

```bash
mkdir -p nginx/conf.d
```

Create `nginx/conf.d/n8n.conf`:

```nginx
server {
    listen 80;
    server_name n8n.yourdomain.com;
    
    # Redirect HTTP to HTTPS
    location / {
        return 301 https://$host$request_uri;
    }
}

server {
    listen 443 ssl;
    server_name n8n.yourdomain.com;
    
    # SSL Configuration
    ssl_certificate /etc/nginx/ssl/fullchain.pem;
    ssl_certificate_key /etc/nginx/ssl/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_prefer_server_ciphers on;
    ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512:ECDHE-RSA-AES256-GCM-SHA384:DHE-RSA-AES256-GCM-SHA384;
    ssl_session_timeout 1d;
    ssl_session_cache shared:SSL:10m;
    
    # Security Headers
    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-XSS-Protection "1; mode=block";
    add_header X-Content-Type-Options "nosniff";
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains; preload";
    
    # Proxy to n8n
    location / {
        proxy_pass http://n8n:5678;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_buffering off;
        proxy_read_timeout 120s;
    }
    
    # Webhook endpoints - increase timeout for long-running operations
    location /webhook/ {
        proxy_pass http://n8n:5678;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 300s;
        client_max_body_size 10M;
    }
    
    # Logs
    access_log /var/log/nginx/n8n_access.log;
    error_log /var/log/nginx/n8n_error.log;
}
```

## Step 6: Copy SSL Certificates

```bash
# Create SSL directory
mkdir -p nginx/ssl

# Copy Let's Encrypt certificates
sudo cp /etc/letsencrypt/live/n8n.yourdomain.com/fullchain.pem nginx/ssl/
sudo cp /etc/letsencrypt/live/n8n.yourdomain.com/privkey.pem nginx/ssl/

# Set proper permissions
sudo chmod 644 nginx/ssl/*.pem
```

## Step 7: Start the Production Stack

```bash
# Start the stack
docker-compose -f docker-compose.prod.yml up -d

# Check if everything is running
docker ps
```

## Step 8: Import Workflows

1. Access n8n at `https://n8n.yourdomain.com`
2. Log in with the credentials set in docker-compose.prod.yml
3. Go to **Settings** → **Credentials** and add all required API credentials
4. Import the workflow files from the n8n-workflows directory

## Step 9: Update ADMINT Frontend Configuration

Update your ADMINT frontend `.env` file:

```env
# Production n8n Webhook Configuration
VITE_N8N_WEBHOOK_URL=https://n8n.yourdomain.com/webhook/admint-campaign-generation
VITE_N8N_INSTAGRAM_WEBHOOK_URL=https://n8n.yourdomain.com/webhook/admint-instagram-posting
VITE_ENVIRONMENT=production
```

## Step 10: Set Up Monitoring and Backups

### Monitoring with Uptime Robot

1. Create an account at [Uptime Robot](https://uptimerobot.com/)
2. Add a new monitor for `https://n8n.yourdomain.com/healthz`
3. Set up alerts for downtime

### Automated Backups

Create a backup script `backup-n8n.sh`:

```bash
#!/bin/bash

# Set variables
BACKUP_DIR="/path/to/backups"
DATE=$(date +%Y-%m-%d)
CONTAINER_NAME="admint-n8n-prod"
DB_CONTAINER="admint-postgres"
DB_USER="n8n"
DB_NAME="n8n"

# Create backup directory
mkdir -p $BACKUP_DIR

# Backup PostgreSQL database
docker exec $DB_CONTAINER pg_dump -U $DB_USER $DB_NAME > $BACKUP_DIR/n8n_db_$DATE.sql

# Backup n8n data directory
docker run --rm --volumes-from $CONTAINER_NAME -v $BACKUP_DIR:/backup alpine tar czf /backup/n8n_data_$DATE.tar.gz /home/node/.n8n

# Backup workflow files
docker exec $CONTAINER_NAME sh -c "cd /home/node/.n8n && tar czf - workflows" > $BACKUP_DIR/n8n_workflows_$DATE.tar.gz

# Remove backups older than 30 days
find $BACKUP_DIR -name "n8n_*" -type f -mtime +30 -delete

echo "Backup completed: $(date)"
```

Make it executable and add to crontab:

```bash
chmod +x backup-n8n.sh
crontab -e

# Add this line to run daily at 2 AM
0 2 * * * /path/to/backup-n8n.sh >> /path/to/backup.log 2>&1
```

## Step 11: Security Hardening

### Fail2Ban for Protection

```bash
# Install Fail2Ban
sudo apt install -y fail2ban

# Create n8n jail configuration
sudo nano /etc/fail2ban/jail.d/n8n.conf
```

Add the following content:

```
[n8n]
enabled = true
port = http,https
filter = n8n
logpath = /path/to/nginx/logs/n8n_access.log
maxretry = 5
bantime = 3600
```

Create filter:

```bash
sudo nano /etc/fail2ban/filter.d/n8n.conf
```

Add:

```
[Definition]
failregex = ^<HOST> .* "POST /rest/auth/login" 401
            ^<HOST> .* "GET /rest/.*" 401
ignoreregex =
```

Restart Fail2Ban:

```bash
sudo systemctl restart fail2ban
```

## Step 12: Automatic Updates

Create a script for safe updates:

```bash
#!/bin/bash

# Pull latest images
docker pull n8nio/n8n
docker pull postgres:14-alpine
docker pull nginx:alpine

# Backup before update
./backup-n8n.sh

# Restart services
docker-compose -f docker-compose.prod.yml down
docker-compose -f docker-compose.prod.yml up -d

echo "Update completed: $(date)"
```

## Step 13: Verify Production Setup

1. Test webhooks from your production ADMINT frontend
2. Verify workflow executions in n8n
3. Check logs for any errors
4. Test the entire flow from campaign creation to social media posting

## Troubleshooting Production Issues

### Check Logs

```bash
# n8n logs
docker logs admint-n8n-prod

# Nginx logs
tail -f nginx/logs/n8n_error.log
tail -f nginx/logs/n8n_access.log

# PostgreSQL logs
docker logs admint-postgres
```

### Restart Services

```bash
# Restart individual service
docker restart admint-n8n-prod

# Restart entire stack
docker-compose -f docker-compose.prod.yml restart
```

### Check Database Connection

```bash
# Connect to PostgreSQL
docker exec -it admint-postgres psql -U n8n -d n8n

# Check n8n tables
\dt

# Exit
\q
```

## Additional Resources

- [n8n Documentation](https://docs.n8n.io/)
- [Docker Documentation](https://docs.docker.com/)
- [Nginx Documentation](https://nginx.org/en/docs/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)