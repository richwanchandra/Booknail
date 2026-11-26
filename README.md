# Booknail - NailArt Reservation System

## Requirements
- PHP >= 8.2
- Composer
- MySQL 8.0+
- Node.js & NPM

## Installation

```bash
composer install
npm install && npm run build
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
```

## Environment Variables
```
FONNTE_TOKEN=your_fonnte_api_token
DP_PERCENTAGE=30
```

## Running Locally
```bash
php artisan serve
php artisan queue:work
```

## Scheduled Tasks
Add to crontab:
```
* * * * * cd /path/to/project && php artisan schedule:run >> /dev/null 2>&1
```
