# Docker Deployment Guide

Deploy the calculator application using Docker for easy setup and deployment.

## 🐳 Quick Start with Docker

### Prerequisites
- Docker installed ([Install Docker](https://docs.docker.com/get-docker/))
- Docker Compose installed ([Install Docker Compose](https://docs.docker.com/compose/install/))

### One-Command Deployment

```bash
docker-compose up -d
```

That's it! Your calculator will be running at: **http://localhost:8080**

---

## 📋 Detailed Instructions

### Step 1: Clone or Navigate to Project

```bash
cd calculator
```

### Step 2: Build and Start Containers

```bash
# Build images and start containers
docker-compose up -d

# View logs
docker-compose logs -f

# Check status
docker-compose ps
```

### Step 3: Access the Application

Open your browser and go to:
```
http://localhost:8080
```

Or run the connection test:
```
http://localhost:8080/test-connection.php
```

---

## 🔧 Docker Services

### Web Server (PHP + Apache)
- **Container:** `calculator_web`
- **Port:** 8080:80
- **Image:** Custom PHP 8.1 with Apache
- **Features:**
  - PHP 8.1
  - PDO MySQL extension
  - Apache mod_rewrite, headers, deflate, expires
  - Auto-restart on failure

### Database (MySQL)
- **Container:** `calculator_db`
- **Port:** 3306:3306
- **Image:** MySQL 8.0
- **Features:**
  - Persistent data volume
  - Health checks
  - Auto-initializes schema
  - Pre-configured user

---

## 🗄️ Database Configuration

### Default Credentials (Docker)

```
Host: db
Database: calculator_db
User: calculator_user
Password: calculator_pass
Root Password: calculator_root_pass
```

### Changing Credentials

Edit `docker-compose.yml`:

```yaml
environment:
  MYSQL_ROOT_PASSWORD: your_root_password
  MYSQL_DATABASE: your_database
  MYSQL_USER: your_user
  MYSQL_PASSWORD: your_password
```

Then restart:
```bash
docker-compose down
docker-compose up -d
```

---

## 📝 Useful Docker Commands

### View Running Containers
```bash
docker-compose ps
```

### View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f web
docker-compose logs -f db
```

### Restart Services
```bash
# Restart all
docker-compose restart

# Restart specific service
docker-compose restart web
```

### Stop Services
```bash
docker-compose stop
```

### Start Services
```bash
docker-compose start
```

### Remove Everything
```bash
# Stop and remove containers, networks
docker-compose down

# Also remove volumes (deletes database)
docker-compose down -v
```

### Access Container Shell
```bash
# Web server
docker exec -it calculator_web bash

# Database
docker exec -it calculator_db mysql -u root -p
```

### View Database
```bash
docker exec -it calculator_db mysql -u calculator_user -pcalculator_pass calculator_db

# Then run SQL
mysql> SELECT * FROM calculations;
mysql> EXIT;
```

---

## 🔍 Troubleshooting

### Containers won't start

**Check logs:**
```bash
docker-compose logs
```

**Check if ports are in use:**
```bash
# Check port 8080
lsof -i :8080

# Check port 3306
lsof -i :3306
```

**Change ports in docker-compose.yml:**
```yaml
ports:
  - "8081:80"  # Changed from 8080
```

### Can't connect to database

**Wait for database to be ready:**
```bash
# Check health status
docker-compose ps

# Wait for healthy status
while ! docker exec calculator_db mysqladmin ping -h localhost --silent; do
    echo "Waiting for database..."
    sleep 2
done
echo "Database is ready!"
```

### Permission issues

**Fix file permissions:**
```bash
sudo chown -R $USER:$USER .
chmod -R 755 .
```

### Want to reset everything

**Complete reset:**
```bash
# Stop and remove everything
docker-compose down -v

# Remove images
docker rmi calculator_web mysql:8.0

# Start fresh
docker-compose up -d
```

---

## 🚀 Production Deployment

### Environment Variables

Create `.env` file:
```bash
# Database
DB_HOST=db
DB_NAME=calculator_db
DB_USER=calculator_user
DB_PASS=strong_password_here

# MySQL Root
MYSQL_ROOT_PASSWORD=very_strong_root_password
```

Update `docker-compose.yml`:
```yaml
environment:
  - DB_HOST=${DB_HOST}
  - DB_NAME=${DB_NAME}
  - DB_USER=${DB_USER}
  - DB_PASS=${DB_PASS}
```

### Security Best Practices

1. **Use Strong Passwords**
   ```bash
   # Generate random password
   openssl rand -base64 32
   ```

2. **Don't Expose MySQL Port**
   Remove from docker-compose.yml:
   ```yaml
   # ports:
   #   - "3306:3306"
   ```

3. **Use HTTPS**
   - Add Nginx reverse proxy with SSL
   - Use Let's Encrypt certificates

4. **Regular Backups**
   ```bash
   # Backup database
   docker exec calculator_db mysqldump -u root -p calculator_db > backup.sql
   
   # Restore database
   docker exec -i calculator_db mysql -u root -p calculator_db < backup.sql
   ```

5. **Update Regularly**
   ```bash
   docker-compose pull
   docker-compose up -d
   ```

---

## 📊 Monitoring

### Resource Usage
```bash
# View container stats
docker stats calculator_web calculator_db
```

### Database Size
```bash
docker exec calculator_db mysql -u root -p -e "
  SELECT 
    table_schema 'Database',
    ROUND(SUM(data_length + index_length) / 1024 / 1024, 2) 'Size (MB)'
  FROM information_schema.tables
  WHERE table_schema = 'calculator_db'
  GROUP BY table_schema;
"
```

---

## 🔄 Updating the Application

### Update Code
```bash
# Pull latest changes
git pull

# Rebuild and restart
docker-compose up -d --build
```

### Database Migrations
```bash
# Run migration SQL
docker exec -i calculator_db mysql -u root -p calculator_db < migrations/001_add_column.sql
```

---

## 🌐 Deploy to Cloud

### AWS ECS
1. Build and push to ECR
2. Create ECS task definition
3. Deploy service

### Google Cloud Run
1. Build image: `gcloud builds submit`
2. Deploy: `gcloud run deploy`

### DigitalOcean
1. Use DigitalOcean App Platform
2. Connect GitHub repository
3. Configure database

### Heroku
1. Use Heroku container registry
2. Add ClearDB MySQL addon
3. Deploy with `heroku container:push web`

---

## 💡 Tips

1. **Development vs Production**
   ```bash
   # Development (with live reload)
   docker-compose -f docker-compose.yml -f docker-compose.dev.yml up
   ```

2. **Database Persistence**
   - Data is stored in Docker volume `db_data`
   - Survives container restarts
   - Only deleted with `docker-compose down -v`

3. **Performance Optimization**
   - Enable opcache in PHP
   - Use Redis for sessions
   - Enable query caching in MySQL

---

## 📚 Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [PHP Docker Images](https://hub.docker.com/_/php)
- [MySQL Docker Images](https://hub.docker.com/_/mysql)

---

**Need help?** Check logs with `docker-compose logs -f` 🐳
