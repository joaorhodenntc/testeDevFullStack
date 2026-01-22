FROM php:8.4-fpm

RUN apt-get update \
    && apt-get install -y git unzip libzip-dev sqlite3 libsqlite3-dev curl \
    && docker-php-ext-install pdo pdo_sqlite zip \
    && apt-get clean && rm -rf /var/lib/apt/lists/*

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/backend

RUN useradd -G www-data,root -u 1000 -d /home/www-data www-data || true

EXPOSE 8000

CMD ["bash", "-lc", "composer install --no-interaction --prefer-dist || true && php artisan key:generate || true && touch database/database.sqlite && php artisan migrate --seed --force || true && php artisan serve --host=0.0.0.0 --port=8000"]
